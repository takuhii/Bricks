// Feature: figma-plugin, Property 5: Component matching correctness
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { matchComponents, calculateCoverage } from '../modules/component-audit/component-matcher';
import type { ComponentMapping } from '../modules/component-audit/types';

/** Arbitrary for component names (PascalCase-like strings) */
const componentNameArb = fc
  .array(fc.stringMatching(/^[A-Z][a-z]+$/), { minLength: 1, maxLength: 3 })
  .map((parts) => parts.join(''));

describe('Component Matching Correctness (Property 5)', () => {
  it('partitions all names correctly: no duplicates, complete coverage, valid coverage %', () => {
    fc.assert(
      fc.property(
        fc.array(componentNameArb, { minLength: 0, maxLength: 15 }),
        fc.array(componentNameArb, { minLength: 0, maxLength: 15 }),
        (figmaNames, vueNames) => {
          // Deduplicate inputs
          const figmaComponents = [...new Set(figmaNames)];
          const vueComponents = [...new Set(vueNames)];

          // Create mappings for overlapping names (direct 1:1 mapping)
          const mappings: ComponentMapping[] = figmaComponents
            .filter((f) => vueComponents.includes(f))
            .map((name) => ({ figmaName: name, vueName: name }));

          const result = matchComponents(figmaComponents, vueComponents, mappings);

          // (a) Every matched pair has a valid mapping linking them
          for (const match of result.matched) {
            const hasMapping = mappings.some(
              (m) => m.figmaName === match.figmaName && m.vueName === match.vueName,
            );
            expect(hasMapping).toBe(true);
          }

          // (b) No name appears in more than one category
          const matchedFigmaNames = new Set(result.matched.map((m) => m.figmaName));
          const matchedVueNames = new Set(result.matched.map((m) => m.vueName));
          const codeOnlySet = new Set(result.codeOnly);
          const figmaOnlySet = new Set(result.figmaOnly);

          // No overlap between matched vue names and codeOnly
          for (const name of result.codeOnly) {
            expect(matchedVueNames.has(name)).toBe(false);
          }
          // No overlap between matched figma names and figmaOnly
          for (const name of result.figmaOnly) {
            expect(matchedFigmaNames.has(name)).toBe(false);
          }

          // (c) Union of all categories covers all input names
          const allVueInResult = new Set([...matchedVueNames, ...codeOnlySet]);
          const allFigmaInResult = new Set([...matchedFigmaNames, ...figmaOnlySet]);
          expect(allVueInResult).toEqual(new Set(vueComponents));
          expect(allFigmaInResult).toEqual(new Set(figmaComponents));

          // (d) coveragePercent = matched / (matched + codeOnly) * 100
          const expectedCoverage = calculateCoverage(result.matched.length, result.codeOnly.length);
          expect(result.coveragePercent).toBe(expectedCoverage);
        },
      ),
      { numRuns: 100 },
    );
  });
});
