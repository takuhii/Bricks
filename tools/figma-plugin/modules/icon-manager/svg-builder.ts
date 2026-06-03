/** Target component size for all icons */
const ICON_SIZE = 24;

/**
 * Parameters needed to create a Figma vector node from SVG data.
 */
export interface FigmaVectorParams {
  /** The SVG path data for the vector node */
  vectorPaths: Array<{
    windingRule: 'NONZERO' | 'EVENODD';
    data: string;
  }>;
  /** Component size (always 24×24) */
  size: { width: number; height: number };
  /** Scale factor applied to fit the viewBox into 24×24 */
  scaleFactor: number;
}

/**
 * Parsed viewBox components.
 */
export interface ViewBox {
  minX: number;
  minY: number;
  width: number;
  height: number;
}

/**
 * Parses an SVG viewBox string into its numeric components.
 *
 * @param viewBox - Space-separated viewBox string (e.g. "0 0 512 512")
 * @returns Parsed viewBox object with minX, minY, width, height
 * @throws Error if the viewBox string is malformed or contains non-numeric values
 *
 * @example
 * parseViewBox("0 0 512 512")
 * // → { minX: 0, minY: 0, width: 512, height: 512 }
 */
export function parseViewBox(viewBox: string): ViewBox {
  const parts = viewBox.trim().split(/\s+/);

  if (parts.length !== 4) {
    throw new Error(
      `Invalid viewBox: expected 4 space-separated values, got ${parts.length} in "${viewBox}"`
    );
  }

  const nums = parts.map(Number);
  const minX = nums[0]!;
  const minY = nums[1]!;
  const width = nums[2]!;
  const height = nums[3]!;

  if ([minX, minY, width, height].some(Number.isNaN)) {
    throw new Error(`Invalid viewBox: contains non-numeric values in "${viewBox}"`);
  }

  if (width <= 0 || height <= 0) {
    throw new Error(`Invalid viewBox: width and height must be positive in "${viewBox}"`);
  }

  return { minX, minY, width, height };
}

/**
 * Calculates the scale factor to fit a viewBox into the 24×24 target size.
 * Uses the larger dimension to ensure the icon fits within bounds while
 * preserving aspect ratio.
 *
 * @param viewBoxWidth - Width of the SVG viewBox
 * @param viewBoxHeight - Height of the SVG viewBox
 * @returns Scale factor (24 / max(width, height))
 */
export function calculateScaleFactor(viewBoxWidth: number, viewBoxHeight: number): number {
  return ICON_SIZE / Math.max(viewBoxWidth, viewBoxHeight);
}

/**
 * Converts SVG path data and viewBox into Figma vector creation parameters.
 * Scales the path to fit within a 24×24 component.
 *
 * The path data is passed through as-is — Figma handles the scaling via
 * the node's size property. The scale factor is provided so callers can
 * apply transforms if needed.
 *
 * @param pathData - The SVG path `d` attribute value
 * @param viewBox - The SVG viewBox attribute (e.g. "0 0 512 512")
 * @param windingRule - Winding rule for the path (defaults to 'NONZERO')
 * @returns Parameters for creating a Figma vector node
 *
 * @example
 * buildFigmaVector("M256 0L512 512H0z", "0 0 512 512")
 * // → {
 * //   vectorPaths: [{ windingRule: 'NONZERO', data: 'M256 0L512 512H0z' }],
 * //   size: { width: 24, height: 24 },
 * //   scaleFactor: 0.046875
 * // }
 */
export function buildFigmaVector(
  pathData: string,
  viewBox: string,
  windingRule: 'NONZERO' | 'EVENODD' = 'NONZERO'
): FigmaVectorParams {
  const parsed = parseViewBox(viewBox);
  const scaleFactor = calculateScaleFactor(parsed.width, parsed.height);

  return {
    vectorPaths: [
      {
        windingRule,
        data: pathData,
      },
    ],
    size: { width: ICON_SIZE, height: ICON_SIZE },
    scaleFactor,
  };
}
