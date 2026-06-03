/**
 * Extracts visual styles from Figma nodes.
 * Adapted from bricks-ui-hub with Bricks token mapping instead of Tailwind.
 */

/// <reference types="@figma/plugin-typings" />

import { rgbToHex, toBricksToken, toRadiusToken } from './utils';
import type { ExtractedStyles } from './types';

/**
 * Extract paint (fill/stroke) data from a Figma paint, resolving variable bindings.
 */
async function extractPaintData(
  paint: Paint,
  node: SceneNode,
  property: 'fills' | 'strokes',
  index: number
) {
  if (paint.type !== 'SOLID') return null;
  const solid = paint as SolidPaint;
  const color = {
    r: solid.color.r,
    g: solid.color.g,
    b: solid.color.b,
    a: solid.opacity ?? 1,
  };
  const hex = rgbToHex(color.r, color.g, color.b);

  let variable: { name: string; id: string } | undefined;

  // Check for bound variable
  if ('boundVariables' in node) {
    const bv = (node as any).boundVariables;
    const bindings = bv?.[property];
    const binding = Array.isArray(bindings) ? bindings[index] : bindings;
    if (binding?.id) {
      try {
        const v = await figma.variables.getVariableByIdAsync(binding.id);
        if (v) {
          variable = { name: v.name, id: v.id };
        }
      } catch {
        // Skip unresolvable variables
      }
    }
  }

  return { color, hex, variable };
}

/**
 * Extract style properties from a Figma node.
 * Returns structured data with Bricks token references where applicable.
 */
export async function extractStyleProperties(node: SceneNode): Promise<ExtractedStyles> {
  const styles: ExtractedStyles = {};

  // Fills → bg
  if ('fills' in node && node.fills !== figma.mixed) {
    const fills = node.fills as Paint[];
    if (Array.isArray(fills) && fills.length > 0) {
      const fill = await extractPaintData(fills[0], node, 'fills', 0);
      if (fill) {
        styles.bg = {
          color: { rgba: fill.color, hex: fill.hex },
          ...(fill.variable ? { variable: fill.variable } : {}),
        };
      }
    }
  }

  // Strokes → border
  if ('strokes' in node && Array.isArray(node.strokes)) {
    const strokes = node.strokes as Paint[];
    if (strokes.length > 0) {
      const stroke = await extractPaintData(strokes[0], node, 'strokes', 0);
      if (stroke) {
        styles.border = {
          style: 'solid',
          color: { rgba: stroke.color, hex: stroke.hex },
          ...(stroke.variable ? { variable: stroke.variable } : {}),
        };
        if ('strokeWeight' in node && node.strokeWeight !== figma.mixed) {
          styles.border.width = node.strokeWeight as number;
        }
      }
    }
  }

  // Border radius
  if ('cornerRadius' in node && node.cornerRadius !== figma.mixed && node.cornerRadius !== 0) {
    const radiusPx = node.cornerRadius as number;
    const borderRadius: any = { value: radiusPx };

    if ('boundVariables' in node) {
      const bv = (node as any).boundVariables;
      const binding = bv?.cornerRadius ?? bv?.topLeftRadius;
      if (binding?.id) {
        try {
          const v = await figma.variables.getVariableByIdAsync(binding.id);
          if (v) {
            borderRadius.variable = { name: v.name };
            borderRadius.token = toBricksToken(v.name) ?? toRadiusToken(radiusPx);
          }
        } catch {
          // Fall through to px value
        }
      }
    }

    if (!borderRadius.token) {
      borderRadius.token = toRadiusToken(radiusPx);
    }
    styles.borderRadius = borderRadius;
  }

  // Opacity
  if ('opacity' in node && node.opacity !== 1) {
    styles.opacity = node.opacity;
  }

  // Text properties
  if (node.type === 'TEXT') {
    const textNode = node as TextNode;
    if (textNode.fontName !== figma.mixed) {
      styles.text = {
        fontFamily: textNode.fontName.family,
        fontWeight: textNode.fontName.style,
        fontSize: textNode.fontSize as number,
        textAlign: textNode.textAlignHorizontal?.toLowerCase(),
      };

      // Check for text style variable
      if (textNode.textStyleId && typeof textNode.textStyleId === 'string') {
        try {
          const style = await figma.getStyleByIdAsync(textNode.textStyleId) as TextStyle;
          if (style) {
            styles.text.variable = { name: style.name, id: style.id };
          }
        } catch {
          // Skip
        }
      }
    }
  }

  return styles;
}
