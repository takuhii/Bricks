// Feature: figma-plugin, Property 2: Color format round-trip

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
  hexToFigmaRGBA,
  rgbaStringToFigmaRGBA,
  figmaRGBAToColorString,
} from '../modules/token-sync/color-converter';

describe('Color Format Round-Trip', () => {
  it('hex path: figmaRGBA → hex string → figmaRGBA preserves channels within ±1/255', () => {
    fc.assert(
      fc.property(
        fc.record({
          r: fc.double({ min: 0, max: 1, noNaN: true }),
          g: fc.double({ min: 0, max: 1, noNaN: true }),
          b: fc.double({ min: 0, max: 1, noNaN: true }),
          a: fc.constant(1),
        }),
        (color) => {
          const hexString = figmaRGBAToColorString(color);
          const result = hexToFigmaRGBA(hexString);

          const tolerance = 1 / 255;
          expect(result.r).toBeCloseTo(color.r, undefined);
          expect(Math.abs(result.r - color.r)).toBeLessThanOrEqual(tolerance);
          expect(Math.abs(result.g - color.g)).toBeLessThanOrEqual(tolerance);
          expect(Math.abs(result.b - color.b)).toBeLessThanOrEqual(tolerance);
          expect(result.a).toBe(1);
        },
      ),
      { numRuns: 100 },
    );
  });

  it('rgba path: figmaRGBA → rgba string → figmaRGBA preserves channels within ±0.01', () => {
    fc.assert(
      fc.property(
        fc.record({
          r: fc.double({ min: 0, max: 1, noNaN: true }),
          g: fc.double({ min: 0, max: 1, noNaN: true }),
          b: fc.double({ min: 0, max: 1, noNaN: true }),
          a: fc.double({ min: 0, max: 0.99, noNaN: true }),
        }),
        (color) => {
          const rgbaString = figmaRGBAToColorString(color);
          const result = rgbaStringToFigmaRGBA(rgbaString);

          const tolerance = 0.01;
          expect(Math.abs(result.r - color.r)).toBeLessThanOrEqual(tolerance);
          expect(Math.abs(result.g - color.g)).toBeLessThanOrEqual(tolerance);
          expect(Math.abs(result.b - color.b)).toBeLessThanOrEqual(tolerance);
          expect(Math.abs(result.a - color.a)).toBeLessThanOrEqual(tolerance);
        },
      ),
      { numRuns: 100 },
    );
  });
});
