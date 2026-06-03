// Feature: figma-plugin, Property 4: Token diff categorisation

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { diffTokens } from '../modules/token-sync/token-differ';

describe('Token Diff Categorisation', () => {
  it('categorises every token path exactly once with the correct category', () => {
    fc.assert(
      fc.property(
        fc.array(fc.tuple(fc.string({ minLength: 1 }), fc.string())),
        fc.array(fc.tuple(fc.string({ minLength: 1 }), fc.string())),
        (figmaEntries, codeEntries) => {
          const figmaTokens = new Map(figmaEntries);
          const codeTokens = new Map(codeEntries);

          const result = diffTokens(figmaTokens, codeTokens);

          // Build the expected union of all keys
          const allKeys = new Set([...figmaTokens.keys(), ...codeTokens.keys()]);

          // (f) Total entries = union of all keys from both maps
          expect(result.length).toBe(allKeys.size);

          // (a) Every token path that appears in either map appears exactly once in the result
          const resultPaths = result.map((e) => e.tokenPath);
          const resultPathSet = new Set(resultPaths);
          expect(resultPathSet.size).toBe(resultPaths.length); // no duplicates
          expect(resultPathSet).toEqual(allKeys);

          // Verify each entry has the correct category
          for (const entry of result) {
            const inFigma = figmaTokens.has(entry.tokenPath);
            const inCode = codeTokens.has(entry.tokenPath);
            const figmaValue = figmaTokens.get(entry.tokenPath);
            const codeValue = codeTokens.get(entry.tokenPath);

            if (inFigma && inCode && figmaValue === codeValue) {
              // (b) Tokens in both maps with equal values → "matching"
              expect(entry.category).toBe('matching');
            } else if (inFigma && inCode && figmaValue !== codeValue) {
              // (c) Tokens in both maps with different values → "figma-differs"
              expect(entry.category).toBe('figma-differs');
            } else if (inFigma && !inCode) {
              // (d) Tokens only in figmaTokens → "figma-only"
              expect(entry.category).toBe('figma-only');
            } else if (!inFigma && inCode) {
              // (e) Tokens only in codeTokens → "code-only"
              expect(entry.category).toBe('code-only');
            }

            // Verify values are attached correctly
            expect(entry.figmaValue).toBe(figmaValue);
            expect(entry.codeValue).toBe(codeValue);
          }
        },
      ),
      { numRuns: 100 },
    );
  });
});
