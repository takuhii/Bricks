import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import type { CompareOptions, CompareResult } from './types.js';

/**
 * Compare two PNG screenshot buffers and return a diff result.
 *
 * @param baseline - The baseline PNG buffer
 * @param current - The current PNG buffer to compare against the baseline
 * @param options - Comparison options including threshold (0.0–50.0 percentage)
 * @returns CompareResult with match status, diff percentage, and optional diff image
 */
export function compareScreenshots(
  baseline: Buffer,
  current: Buffer,
  options: CompareOptions
): CompareResult {
  const { threshold } = options;

  // Validate threshold range
  if (threshold < 0 || threshold > 50) {
    throw new RangeError(
      `Threshold must be between 0.0 and 50.0, received: ${threshold}`
    );
  }

  const baselineImg = PNG.sync.read(baseline);
  const currentImg = PNG.sync.read(current);

  // Handle dimension mismatch — treat as failure
  if (
    baselineImg.width !== currentImg.width ||
    baselineImg.height !== currentImg.height
  ) {
    const totalPixels = Math.max(
      baselineImg.width * baselineImg.height,
      currentImg.width * currentImg.height
    );

    return {
      match: false,
      diffPercentage: 100,
      totalPixels,
      diffPixels: totalPixels,
    };
  }

  const { width, height } = baselineImg;
  const totalPixels = width * height;
  const diffImg = new PNG({ width, height });

  const diffPixels = pixelmatch(
    baselineImg.data,
    currentImg.data,
    diffImg.data,
    width,
    height,
    { threshold: 0.1 } // pixelmatch per-pixel sensitivity (not our percentage threshold)
  );

  const diffPercentage = (diffPixels / totalPixels) * 100;
  const match = diffPercentage <= threshold;

  const result: CompareResult = {
    match,
    diffPercentage,
    totalPixels,
    diffPixels,
  };

  // Only include diff buffer when there are actual differences
  if (diffPixels > 0) {
    result.diffBuffer = PNG.sync.write(diffImg);
  }

  return result;
}
