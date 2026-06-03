import type { FigmaRGBA } from './types';

/**
 * Converts a hex color string (#rrggbb) to Figma's 0–1 RGBA.
 */
export function hexToFigmaRGBA(hex: string): FigmaRGBA {
  const cleaned = hex.replace('#', '');
  const r = parseInt(cleaned.substring(0, 2), 16) / 255;
  const g = parseInt(cleaned.substring(2, 4), 16) / 255;
  const b = parseInt(cleaned.substring(4, 6), 16) / 255;
  return { r, g, b, a: 1 };
}

/**
 * Converts an rgba() CSS string to Figma's 0–1 RGBA.
 * Handles both "rgba(r, g, b, a)" format where r,g,b are 0-255 and a is 0-1.
 */
export function rgbaStringToFigmaRGBA(rgba: string): FigmaRGBA {
  const match = rgba.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+))?\s*\)/);
  if (!match) {
    throw new Error(`Invalid rgba string: ${rgba}`);
  }
  return {
    r: parseFloat(match[1]!) / 255,
    g: parseFloat(match[2]!) / 255,
    b: parseFloat(match[3]!) / 255,
    a: match[4] !== undefined ? parseFloat(match[4]) : 1,
  };
}

/**
 * Converts Figma's 0–1 RGBA to a color string.
 * Returns hex (#rrggbb) when alpha is 1.0, otherwise rgba() format.
 */
export function figmaRGBAToColorString(color: FigmaRGBA): string {
  if (colorStringFormat(color) === 'hex') {
    const r = Math.round(color.r * 255).toString(16).padStart(2, '0');
    const g = Math.round(color.g * 255).toString(16).padStart(2, '0');
    const b = Math.round(color.b * 255).toString(16).padStart(2, '0');
    return `#${r}${g}${b}`;
  }
  const r = Math.round(color.r * 255);
  const g = Math.round(color.g * 255);
  const b = Math.round(color.b * 255);
  // Round alpha to 2 decimal places
  const a = Math.round(color.a * 100) / 100;
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

/**
 * Determines the output format for a color based on alpha.
 */
export function colorStringFormat(color: FigmaRGBA): 'hex' | 'rgba' {
  return color.a >= 1.0 ? 'hex' : 'rgba';
}
