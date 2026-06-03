/**
 * Pure utility functions for the structure export module.
 * No Figma API calls — fully testable without mocks.
 */

/** Convert a string to kebab-case */
export function toKebabCase(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/gi, '')
    .toLowerCase();
}

/** Convert RGB (0-1 range) to hex string */
export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) =>
    Math.round(n * 255)
      .toString(16)
      .padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Map a Figma variable name to a Bricks SCSS token name.
 * e.g. "bg/primary" → "$token-color-primary"
 *      "border/card/active" → "$token-color-border"
 *      "spacing/4" → "$token-space-4"
 */
export function toBricksToken(variableName: string): string | null {
  const parts = variableName.split('/');
  const category = parts[0]?.toLowerCase();

  if (category === 'bg' || category === 'text' || category === 'icon' || category === 'border') {
    return `$token-color-${parts.slice(1).join('-')}`;
  }
  if (category === 'spacing') {
    return `$token-space-${parts[1]}`;
  }
  if (category === 'border-radius') {
    return `$token-radius-${parts[1]}`;
  }
  return null;
}

/**
 * Map Figma primary axis alignment to CSS justify-content.
 */
export const PRIMARY_AXIS_TO_JUSTIFY: Record<string, string> = {
  MIN: 'flex-start',
  MAX: 'flex-end',
  CENTER: 'center',
  SPACE_BETWEEN: 'space-between',
};

/**
 * Map Figma counter axis alignment to CSS align-items.
 */
export const COUNTER_AXIS_TO_ALIGN: Record<string, string> = {
  MIN: 'flex-start',
  MAX: 'flex-end',
  CENTER: 'center',
  BASELINE: 'baseline',
  STRETCH: 'stretch',
};

/**
 * Convert pixel spacing to Bricks token scale value.
 * Returns the token name if it matches the scale, otherwise the raw px value.
 */
export function toSpacingToken(px: number): string {
  const scale: Record<number, string> = {
    0: '$token-space-0',
    4: '$token-space-1',
    8: '$token-space-2',
    12: '$token-space-3',
    16: '$token-space-4',
    24: '$token-space-5',
    32: '$token-space-6',
    48: '$token-space-7',
    64: '$token-space-8',
  };
  return scale[px] ?? `${px}px`;
}

/**
 * Convert a border radius pixel value to the nearest Bricks token.
 */
export function toRadiusToken(px: number): string {
  const scale: Record<number, string> = {
    0: '$token-radius-none',
    4: '$token-radius-sm',
    8: '$token-radius-md',
    12: '$token-radius-lg',
    16: '$token-radius-xl',
    9999: '$token-radius-full',
  };
  return scale[px] ?? `${px}px`;
}

/**
 * Convert an Iconify-style icon path to the component format used in Bricks.
 * e.g. "mdi:heart" or "classic/solid/chevron-down"
 */
export function iconPathToComponentName(path: string): string {
  // Handle Iconify format (prefix:name)
  if (path.includes(':')) {
    return path;
  }
  // Handle FontAwesome-style paths (family/style/name)
  const parts = path.split('/');
  if (parts.length >= 3) {
    return `${parts[0]}/${parts[1]}/${parts[2]}`;
  }
  return path;
}
