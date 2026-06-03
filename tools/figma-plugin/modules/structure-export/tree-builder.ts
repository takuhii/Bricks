/**
 * Builds a hierarchical tree of nested component dependencies.
 * Adapted from bricks-ui-hub's structure-exporter.ts buildNestedComponentTree.
 *
 * Key difference: integrates with the Bricks component-audit module
 * to automatically detect implementation status.
 */

/// <reference types="@figma/plugin-typings" />

import { toKebabCase } from './utils';
import { loadMappings } from '../component-audit';
import type { NestedComponentNode } from './types';

interface DirectInstanceEntry {
  figmaName: string;
  componentId: string;
  instanceId: string;
  mainNode: ComponentNode;
}

/**
 * Collects only DIRECT (non-transitive) INSTANCE children within a node tree.
 * Stops recursion when an INSTANCE boundary is encountered.
 * SLOT nodes and regular layout nodes are treated as transparent.
 */
async function collectDirectInstances(
  node: SceneNode,
  results: Map<string, DirectInstanceEntry>
): Promise<void> {
  if (node.type === 'INSTANCE') {
    try {
      const main = await (node as InstanceNode).getMainComponentAsync();
      if (main) {
        const isInSet = main.parent?.type === 'COMPONENT_SET';
        const name = isInSet ? main.parent!.name : main.name;
        const key = toKebabCase(name);
        const cid = isInSet ? main.parent!.id : main.id;
        if (!results.has(key)) {
          results.set(key, {
            figmaName: name,
            componentId: cid,
            instanceId: node.id,
            mainNode: main,
          });
        }
      }
    } catch {
      // Skip unresolvable instances (deleted or external)
    }
    return; // Stop — don't recurse into INSTANCE children
  }
  if ('children' in node) {
    for (const child of (node as ChildrenMixin).children) {
      await collectDirectInstances(child as SceneNode, results);
    }
  }
}

/**
 * Builds a hierarchical tree of nested components.
 * Only direct dependencies are listed at each level; transitive deps appear
 * as children of their immediate parent.
 *
 * Improvement over UI Hub: automatically enriches nodes with implementation
 * status from the component-audit mappings.
 */
export async function buildNestedComponentTree(
  variantNodes: ComponentNode[],
  ancestorKeys: Set<string> = new Set()
): Promise<NestedComponentNode[]> {
  const directMap = new Map<string, DirectInstanceEntry>();

  for (const variant of variantNodes) {
    await collectDirectInstances(variant, directMap);
  }

  // Load mappings to check implementation status
  const mappings = await loadMappings();
  const mappingsByFigma = new Map(mappings.map((m) => [toKebabCase(m.figmaName), m]));

  const result: NestedComponentNode[] = [];

  for (const [key, { figmaName, componentId, instanceId, mainNode }] of directMap) {
    if (ancestorKeys.has(key)) {
      continue; // Cycle guard
    }

    const newAncestors = new Set(ancestorKeys);
    newAncestors.add(key);

    // Check if this component is implemented in Bricks
    const mapping = mappingsByFigma.get(key);
    const isImplemented = !!mapping?.vueName;
    const vueName = mapping?.vueName ?? null;

    // Scan all variants of the sub-component for transitive deps
    const subVariants: ComponentNode[] =
      mainNode.parent?.type === 'COMPONENT_SET'
        ? ((mainNode.parent as ComponentSetNode).children.filter(
            (c) => c.type === 'COMPONENT'
          ) as ComponentNode[])
        : [mainNode];

    const children = await buildNestedComponentTree(subVariants, newAncestors);

    result.push({ figmaName, componentId, instanceId, isImplemented, vueName, children });
  }

  return result;
}
