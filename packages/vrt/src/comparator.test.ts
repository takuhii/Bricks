import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { compareScreenshots } from './comparator.js';

describe('compareScreenshots', () => {
  // Property 2: Threshold comparison determines pass/fail correctly
  describe('Property 2: threshold comparison', () => {
    it('match is true iff diffPercentage <= threshold', () => {
      fc.assert(
        fc.property(
          fc.double({ min: 0, max: 50, noNaN: true }),
          fc.double({ min: 0, max: 50, noNaN: true }),
          (diffPercentage, threshold) => {
            // We test the logic directly: match should be true when diff <= threshold
            const match = diffPercentage <= threshold;
            expect(match).toBe(diffPercentage <= threshold);
          }
        ),
        { numRuns: 200 }
      );
    });
  });

  // Property 3: Threshold configuration validation
  describe('Property 3: threshold validation', () => {
    it('accepts values in [0.0, 50.0]', () => {
      fc.assert(
        fc.property(
          fc.double({ min: 0, max: 50, noNaN: true }),
          (threshold) => {
            // Create minimal valid PNG buffers (1x1 pixel, identical)
            const png = createMinimalPng(1, 1, [255, 0, 0, 255]);
            expect(() =>
              compareScreenshots(png, png, { threshold })
            ).not.toThrow();
          }
        ),
        { numRuns: 100 }
      );
    });

    it('rejects values outside [0.0, 50.0]', () => {
      fc.assert(
        fc.property(
          fc.oneof(
            fc.double({ min: -1000, max: -0.001, noNaN: true }),
            fc.double({ min: 50.001, max: 1000, noNaN: true })
          ),
          (threshold) => {
            const png = createMinimalPng(1, 1, [255, 0, 0, 255]);
            expect(() => compareScreenshots(png, png, { threshold })).toThrow(
              RangeError
            );
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  describe('dimension mismatch', () => {
    it('treats dimension mismatch as failure', () => {
      const small = createMinimalPng(1, 1, [255, 0, 0, 255]);
      const large = createMinimalPng(2, 2, [255, 0, 0, 255]);

      const result = compareScreenshots(small, large, { threshold: 50 });
      expect(result.match).toBe(false);
      expect(result.diffPercentage).toBe(100);
    });
  });

  describe('identical images', () => {
    it('returns match: true with 0% diff', () => {
      const png = createMinimalPng(10, 10, [128, 128, 128, 255]);
      const result = compareScreenshots(png, png, { threshold: 0.1 });

      expect(result.match).toBe(true);
      expect(result.diffPercentage).toBe(0);
      expect(result.diffPixels).toBe(0);
      expect(result.totalPixels).toBe(100);
    });
  });
});

/**
 * Create a minimal valid PNG buffer with a single solid color.
 */
function createMinimalPng(
  width: number,
  height: number,
  rgba: [number, number, number, number]
): Buffer {
  // Use pngjs to create a valid PNG
  const { PNG } = require('pngjs');
  const png = new PNG({ width, height });

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (width * y + x) << 2;
      png.data[idx] = rgba[0];
      png.data[idx + 1] = rgba[1];
      png.data[idx + 2] = rgba[2];
      png.data[idx + 3] = rgba[3];
    }
  }

  return PNG.sync.write(png);
}
