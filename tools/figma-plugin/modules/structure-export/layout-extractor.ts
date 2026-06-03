/**
 * Extracts layout properties from Figma auto-layout nodes.
 * Adapted from bricks-ui-hub with Bricks token mapping.
 */

/// <reference types="@figma/plugin-typings" />

import { PRIMARY_AXIS_TO_JUSTIFY, COUNTER_AXIS_TO_ALIGN, toSpacingToken } from './utils';
import type { ExtractedLayout } from './types';

/**
 * Extract layout properties from a Figma auto-layout node.
 * Returns CSS-friendly layout data with Bricks token references.
 */
export function extractLayoutProperties(
  node: FrameNode | ComponentNode | InstanceNode,
  parentLayoutMode: 'NONE' | 'HORIZONTAL' | 'VERTICAL' = 'NONE'
): ExtractedLayout {
  const layout: ExtractedLayout = {};

  // Auto-layout properties
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    layout.flexDirection = node.layoutMode === 'HORIZONTAL' ? 'row' : 'column';

    if ('primaryAxisAlignItems' in node) {
      layout.justifyContent = PRIMARY_AXIS_TO_JUSTIFY[node.primaryAxisAlignItems] ?? 'flex-start';
    }

    if ('counterAxisAlignItems' in node) {
      layout.alignItems = COUNTER_AXIS_TO_ALIGN[node.counterAxisAlignItems] ?? 'flex-start';
    }

    if ('itemSpacing' in node && node.itemSpacing !== 0) {
      layout.gap = node.itemSpacing;
    }

    // Padding (adjusted for inside stroke)
    let strokeInset = 0;
    if (
      'strokes' in node &&
      Array.isArray(node.strokes) &&
      node.strokes.length > 0 &&
      'strokeAlign' in node &&
      node.strokeAlign === 'INSIDE' &&
      'strokeWeight' in node &&
      node.strokeWeight !== figma.mixed
    ) {
      strokeInset = node.strokeWeight as number;
    }

    const rawPadding = {
      top: node.paddingTop ?? 0,
      right: node.paddingRight ?? 0,
      bottom: node.paddingBottom ?? 0,
      left: node.paddingLeft ?? 0,
    };

    const hasAnyPadding = rawPadding.top > 0 || rawPadding.right > 0 || rawPadding.bottom > 0 || rawPadding.left > 0;
    if (hasAnyPadding || strokeInset > 0) {
      layout.padding = {
        top: Math.max(0, rawPadding.top - strokeInset),
        right: Math.max(0, rawPadding.right - strokeInset),
        bottom: Math.max(0, rawPadding.bottom - strokeInset),
        left: Math.max(0, rawPadding.left - strokeInset),
      };
    }
  }

  // Flex child sizing (relative to parent)
  if (parentLayoutMode !== 'NONE') {
    const h = 'layoutSizingHorizontal' in node ? (node as FrameNode).layoutSizingHorizontal : undefined;
    const v = 'layoutSizingVertical' in node ? (node as FrameNode).layoutSizingVertical : undefined;
    const rawGrow = 'layoutGrow' in node ? (node as FrameNode).layoutGrow ?? 0 : 0;

    if (parentLayoutMode === 'HORIZONTAL') {
      if (h === 'FILL') layout.flexGrow = rawGrow > 0 ? rawGrow : 1;
      if (v === 'FILL') layout.alignSelf = 'stretch';
    } else if (parentLayoutMode === 'VERTICAL') {
      if (v === 'FILL') layout.flexGrow = rawGrow > 0 ? rawGrow : 1;
      if (h === 'FILL') layout.width = '100%';
    }
  }

  // Min dimensions
  const minW = 'minWidth' in node ? (node as any).minWidth : null;
  const minH = 'minHeight' in node ? (node as any).minHeight : null;
  if (minW != null && minW > 0) layout.minWidth = minW;
  if (minH != null && minH > 0) layout.minHeight = minH;

  return layout;
}
