/**
 * Navigation helpers for scrolling to component nodes in Figma.
 * Handles same-file and external library components gracefully.
 */

/// <reference types="@figma/plugin-typings" />

/**
 * Scroll the Figma viewport to a component node.
 *
 * Strategy:
 * 1. Try componentId (nodeId) — works for same-file components
 * 2. If null (external library) — try instanceId, walk up to canvas-level ancestor
 * 3. Switch page if necessary
 * 4. Notify user if neither resolves
 */
export async function scrollToNode(nodeId: string, instanceId: string): Promise<void> {
  // Try the component definition node first
  let targetNode = await figma.getNodeByIdAsync(nodeId);

  if (!targetNode && instanceId) {
    // Fallback: use the instance node and walk up to find a scrollable ancestor
    targetNode = await figma.getNodeByIdAsync(instanceId);
    if (targetNode) {
      // Walk up to find a canvas-level node
      let current: BaseNode | null = targetNode;
      while (current && current.parent && current.parent.type !== 'PAGE') {
        current = current.parent;
      }
      if (current && current.parent?.type === 'PAGE') {
        targetNode = current;
      }
    }
  }

  if (!targetNode) {
    figma.notify('Component is from an external library — cannot scroll to it.', {
      timeout: 3000,
    });
    return;
  }

  // Switch page if necessary
  const page = findPageForNode(targetNode);
  if (page && page !== figma.currentPage) {
    await figma.setCurrentPageAsync(page);
  }

  // Scroll and zoom to the node
  if ('x' in targetNode) {
    figma.viewport.scrollAndZoomIntoView([targetNode as SceneNode]);
  }
}

/**
 * Find the page that contains a given node.
 */
function findPageForNode(node: BaseNode): PageNode | null {
  let current: BaseNode | null = node;
  while (current) {
    if (current.type === 'PAGE') return current as PageNode;
    current = current.parent;
  }
  return null;
}
