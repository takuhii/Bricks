/**
 * Main component structure exporter.
 * Serializes a Figma component/component set into a structured JSON document
 * describing its node tree, styles, layout, and design token bindings.
 *
 * Adapted from bricks-ui-hub with Bricks-specific improvements.
 */

/// <reference types="@figma/plugin-typings" />

import { extractStyleProperties } from './style-extractor';
import { extractLayoutProperties } from './layout-extractor';
import { toKebabCase, iconPathToComponentName } from './utils';
import type { ExportOptions, ExportedStructure, NodeStructure, VariantStructure } from './types';

/**
 * Export a standalone COMPONENT node.
 */
export async function exportComponentStructure(
  component: ComponentNode,
  options: ExportOptions = {}
): Promise<ExportedStructure> {
  const structure: ExportedStructure = {
    name: component.name,
    type: component.type,
    id: component.id,
    properties: {},
    variants: [],
  };

  // Extract property definitions
  if ('componentPropertyDefinitions' in component && component.componentPropertyDefinitions) {
    extractPropertyDefinitions(component.componentPropertyDefinitions, structure.properties);
  }

  // Check if this component is part of a set
  const componentSet = component.parent;
  if (componentSet && componentSet.type === 'COMPONENT_SET') {
    const allVariants = componentSet.children.filter(
      (c) => c.type === 'COMPONENT'
    ) as ComponentNode[];

    // Extract exposed instance definitions from all variants
    for (const v of allVariants) {
      await extractExposedInstanceDefinitions(v, structure.properties);
    }

    for (const variant of allVariants) {
      structure.variants.push(await extractVariantStructure(variant, options));
    }
  } else {
    await extractExposedInstanceDefinitions(component, structure.properties);
    structure.variants.push(await extractVariantStructure(component, options));
  }

  return structure;
}

/**
 * Export a COMPONENT_SET node (component with variants).
 */
export async function exportComponentSetStructure(
  componentSet: ComponentSetNode,
  options: ExportOptions = {}
): Promise<ExportedStructure> {
  const structure: ExportedStructure = {
    name: componentSet.name,
    type: componentSet.type,
    id: componentSet.id,
    properties: {},
    variants: [],
  };

  if ('componentPropertyDefinitions' in componentSet && componentSet.componentPropertyDefinitions) {
    extractPropertyDefinitions(componentSet.componentPropertyDefinitions, structure.properties);
  }

  const allVariants = componentSet.children.filter(
    (c) => c.type === 'COMPONENT'
  ) as ComponentNode[];

  for (const variant of allVariants) {
    await extractExposedInstanceDefinitions(variant, structure.properties);
  }

  for (const variant of allVariants) {
    structure.variants.push(await extractVariantStructure(variant, options));
  }

  return structure;
}

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

function extractPropertyDefinitions(
  propDefs: Record<string, ComponentPropertyDefinition>,
  target: Record<string, any>
) {
  for (const [key, value] of Object.entries(propDefs)) {
    target[key] = {
      type: value.type,
      defaultValue: value.defaultValue,
      ...(value.type === 'VARIANT' && value.variantOptions
        ? { values: value.variantOptions }
        : {}),
    };
  }
}

async function collectExposedInstances(
  node: SceneNode,
  results: Array<{ instance: InstanceNode; name: string }>
): Promise<void> {
  if (!('children' in node)) return;
  for (const child of (node as ChildrenMixin).children) {
    if (child.type === 'INSTANCE' && (child as InstanceNode).isExposedInstance) {
      results.push({ instance: child as InstanceNode, name: child.name });
    } else {
      await collectExposedInstances(child as SceneNode, results);
    }
  }
}

async function extractExposedInstanceDefinitions(
  variantNode: ComponentNode,
  target: Record<string, any>
): Promise<void> {
  const exposed: Array<{ instance: InstanceNode; name: string }> = [];
  await collectExposedInstances(variantNode, exposed);

  for (const { instance, name } of exposed) {
    const entry: any = { type: 'EXPOSED_INSTANCE', properties: {} };

    try {
      const main = await instance.getMainComponentAsync();
      if (main) {
        entry.componentName =
          main.parent?.type === 'COMPONENT_SET' ? main.parent.name : main.name;

        for (const [key, def] of Object.entries(main.componentPropertyDefinitions)) {
          const propName = key.split('#')[0].trim();
          entry.properties[propName] = {
            type: def.type,
            defaultValue: def.defaultValue,
            ...(def.type === 'VARIANT' && def.variantOptions
              ? { values: def.variantOptions }
              : {}),
          };
        }
      }
    } catch {
      // Skip unresolvable
    }

    for (const [key, prop] of Object.entries(instance.componentProperties)) {
      const propName = key.split('#')[0].trim();
      if (!entry.properties[propName]) entry.properties[propName] = { type: (prop as any).type };
      (entry.properties[propName] as any).value = (prop as any).value;
    }

    target[name] = entry;
  }
}

async function extractVariantStructure(
  variantNode: ComponentNode,
  options: ExportOptions = {}
): Promise<VariantStructure> {
  const variantInfo: VariantStructure = {
    name: variantNode.name,
    id: variantNode.id,
    properties: {},
    root: null as any,
  };

  if ('variantProperties' in variantNode && variantNode.variantProperties) {
    variantInfo.properties = { ...variantNode.variantProperties };
  }

  variantInfo.root = await extractNodeStructure(variantNode, options);
  return variantInfo;
}

async function extractStylesWithLayout(node: SceneNode): Promise<any> {
  const styles = await extractStyleProperties(node);

  if ('layoutMode' in node) {
    let parentLayoutMode: 'NONE' | 'HORIZONTAL' | 'VERTICAL' = 'NONE';
    if (node.parent && 'layoutMode' in node.parent) {
      const plm = (node.parent as FrameNode).layoutMode;
      if (plm === 'HORIZONTAL' || plm === 'VERTICAL') parentLayoutMode = plm;
    }
    const layout = extractLayoutProperties(node as FrameNode, parentLayoutMode);
    if (Object.keys(layout).length > 0) {
      (styles as any).layout = layout;
    }
  }

  return styles;
}

/**
 * Recursively extracts the structure of a node tree.
 * Handles INSTANCE nodes (skip/inline/standard), SLOT nodes, and regular frames.
 */
async function extractNodeStructure(
  node: SceneNode,
  options: ExportOptions = {}
): Promise<NodeStructure> {
  const nodeInfo: NodeStructure = {
    type: node.type,
    name: node.name,
    id: node.id,
  };

  // Conditional visibility
  if ('componentPropertyReferences' in node) {
    const visibleRef = (node as any).componentPropertyReferences?.visible;
    if (visibleRef) {
      nodeInfo.conditionalVisibility = visibleRef.split('#')[0].trim();
    }
  }

  // SLOT nodes (Figma 2025)
  if ((node.type as string) === 'SLOT') {
    nodeInfo.isSlot = true;
    const slotStyles = await extractStylesWithLayout(node);
    if (Object.keys(slotStyles).length > 0) nodeInfo.styles = slotStyles;

    if ('children' in node) {
      const rawChildren = (node as ChildrenMixin).children;
      if (rawChildren.length === 1 && rawChildren[0].type === 'FRAME') {
        const inner = await extractNodeStructure(rawChildren[0], options);
        nodeInfo.children = Array.isArray(inner?.children) ? inner.children.filter(Boolean) : [];
      } else {
        nodeInfo.children = (
          await Promise.all(
            rawChildren.map((child: SceneNode) => extractNodeStructure(child, options))
          )
        ).filter((c): c is NodeStructure => c !== null);
      }
    }
    return nodeInfo;
  }

  // INSTANCE nodes
  if (node.type === 'INSTANCE') {
    const instance = node as InstanceNode;
    let resolvedFigmaName: string | null = null;
    let mainComponent: ComponentNode | null = null;

    try {
      mainComponent = await instance.getMainComponentAsync();
      if (mainComponent) {
        resolvedFigmaName =
          mainComponent.parent?.type === 'COMPONENT_SET'
            ? mainComponent.parent.name
            : mainComponent.name;
      }
    } catch {
      // Skip unresolvable
    }

    // Skip: omit entirely
    if (resolvedFigmaName && options.skipComponents?.has(toKebabCase(resolvedFigmaName))) {
      return null as any;
    }

    // Inline: expand in place
    if (resolvedFigmaName && options.inlineComponents?.has(toKebabCase(resolvedFigmaName))) {
      nodeInfo.inlined = true;
      const comment = options.componentComments?.[toKebabCase(resolvedFigmaName)];
      if (comment) nodeInfo.comment = comment;
      const styles = await extractStylesWithLayout(node);
      if (Object.keys(styles).length > 0) nodeInfo.styles = styles;
      if ('children' in node) {
        nodeInfo.children = (
          await Promise.all(
            (node as ChildrenMixin).children.map((child: SceneNode) =>
              extractNodeStructure(child, options)
            )
          )
        ).filter((c): c is NodeStructure => c !== null);
      }
      return nodeInfo;
    }

    // Standard instance
    nodeInfo.isComponentInstance = true;
    nodeInfo.componentId = mainComponent?.id ?? undefined;

    if (mainComponent) {
      if (mainComponent.parent?.type === 'COMPONENT_SET') {
        nodeInfo.componentName = mainComponent.parent.name;
        nodeInfo.variantName = mainComponent.name;
      } else {
        nodeInfo.componentName = mainComponent.name;
      }
    }

    // Style overrides
    const styleProps = await extractStyleProperties(instance);
    if (Object.keys(styleProps).length > 0) {
      nodeInfo.overrides = { styles: styleProps };
    }

    // Icon detection
    if (
      nodeInfo.name?.toLowerCase().includes('icon') ||
      nodeInfo.componentName?.toLowerCase().includes('icon')
    ) {
      const iconName = await findIconName(instance);
      if (iconName) {
        nodeInfo.iconName = iconPathToComponentName(iconName);
      }
    }

    // Comment
    if (resolvedFigmaName) {
      const comment = options.componentComments?.[toKebabCase(resolvedFigmaName)];
      if (comment) nodeInfo.comment = comment;
    }

    return nodeInfo;
  }

  // Regular nodes
  const styles = await extractStylesWithLayout(node);
  if (Object.keys(styles).length > 0) nodeInfo.styles = styles;

  if ('children' in node) {
    nodeInfo.children = (
      await Promise.all(
        node.children.map((child) => extractNodeStructure(child, options))
      )
    ).filter((c): c is NodeStructure => c !== null);
  }

  return nodeInfo;
}

/**
 * Find the icon name from an instance's INSTANCE_SWAP properties.
 */
async function findIconName(instance: InstanceNode): Promise<string | null> {
  const props = instance.componentProperties;

  // Strategy 1: direct "icon" INSTANCE_SWAP property
  for (const [key, prop] of Object.entries(props)) {
    const propName = key.split('#')[0].trim().toLowerCase();
    if ((prop as any).type === 'INSTANCE_SWAP' && propName === 'icon') {
      try {
        const iconNode = await figma.getNodeByIdAsync((prop as any).value as string);
        if (iconNode) return iconNode.name;
      } catch {
        // Skip
      }
    }
  }

  // Strategy 2: search nested children
  return findIconNameInChildren(instance);
}

async function findIconNameInChildren(node: SceneNode): Promise<string | null> {
  if (!('children' in node)) return null;
  for (const child of (node as any).children) {
    if (child.type === 'INSTANCE') {
      const props = (child as InstanceNode).componentProperties;
      for (const [key, prop] of Object.entries(props)) {
        const propName = key.split('#')[0].trim().toLowerCase();
        if ((prop as any).type === 'INSTANCE_SWAP' && propName === 'icon') {
          try {
            const iconNode = await figma.getNodeByIdAsync((prop as any).value as string);
            if (iconNode) return iconNode.name;
          } catch {
            // Skip
          }
        }
      }
    }
    if ('children' in child) {
      const found = await findIconNameInChildren(child as SceneNode);
      if (found) return found;
    }
  }
  return null;
}
