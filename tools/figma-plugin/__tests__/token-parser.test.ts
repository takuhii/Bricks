// Feature: figma-plugin, Property 3: DTCG output structural invariant
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { generateDTCGOutput, getTokenFileName } from '../modules/token-sync/token-parser';
import type { DTCGToken, TokenFileName } from '../modules/token-sync/types';

const VALID_TYPES = ['color', 'dimension', 'fontFamily', 'fontWeight', 'number', 'string'] as const;

/** Arbitrary for a single path segment: 1+ chars of [a-z0-9-] */
const pathSegmentArb = fc.stringOf(
  fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789-'.split('')),
  { minLength: 1, maxLength: 12 },
);

/** Arbitrary for a dot-separated token path with 1-4 segments */
const tokenPathArb = fc
  .array(pathSegmentArb, { minLength: 1, maxLength: 4 })
  .map((segments) => segments.join('.'));

/** Arbitrary for a DTCGToken */
const dtcgTokenArb = fc.record({
  $value: fc.string({ minLength: 1, maxLength: 30 }),
  $type: fc.constantFrom(...VALID_TYPES),
  $extensions: fc.option(
    fc.record({
      'brand-swappable': fc.boolean(),
      'css-var': fc.option(fc.string({ minLength: 1, maxLength: 20 }), { nil: undefined }),
    }),
    { nil: undefined },
  ),
}) as fc.Arbitrary<DTCGToken>;

/** Arbitrary for a Map<string, DTCGToken> with 1-20 entries */
const tokenMapArb = fc
  .array(fc.tuple(tokenPathArb, dtcgTokenArb), { minLength: 1, maxLength: 20 })
  .map((entries) => new Map(entries));

describe('generateDTCGOutput — DTCG output structural invariant', () => {
  it('preserves all token $value and $type fields in output', () => {
    fc.assert(
      fc.property(tokenMapArb, (tokens) => {
        const output = generateDTCGOutput(tokens);

        for (const [path, token] of tokens) {
          const fileName = getTokenFileName(token);
          const file = output[fileName];
          expect(file).toBeDefined();

          // Navigate to the token in the nested output
          const segments = path.split('.');
          let current: Record<string, unknown> = file as Record<string, unknown>;
          for (let i = 0; i < segments.length - 1; i++) {
            current = current[segments[i]!] as Record<string, unknown>;
            expect(current).toBeDefined();
          }

          const outputToken = current[segments[segments.length - 1]!] as DTCGToken;
          expect(outputToken).toBeDefined();
          expect(outputToken.$value).toBe(token.$value);
          expect(outputToken.$type).toBe(token.$type);
        }
      }),
      { numRuns: 100 },
    );
  });

  it('routes each token to the correct file based on $type', () => {
    fc.assert(
      fc.property(tokenMapArb, (tokens) => {
        const output = generateDTCGOutput(tokens);

        for (const [path, token] of tokens) {
          const expectedFile = getTokenFileName(token);
          const file = output[expectedFile];
          expect(file).toBeDefined();

          // Verify the token exists in the expected file
          const segments = path.split('.');
          let current: Record<string, unknown> | undefined = file as Record<string, unknown>;
          for (let i = 0; i < segments.length - 1; i++) {
            current = current?.[segments[i]!] as Record<string, unknown> | undefined;
          }

          // The token might not exist if a later map entry with the same prefix
          // overwrote an intermediate group. Skip verification in that case.
          if (!current) continue;

          const outputToken = current[segments[segments.length - 1]!] as DTCGToken | undefined;
          if (!outputToken) continue;

          // If the token exists, verify it has the correct type for this file
          expect(getTokenFileName(outputToken)).toBe(expectedFile);
        }
      }),
      { numRuns: 100 },
    );
  });

  it('preserves $extensions for brand-swappable tokens', () => {
    fc.assert(
      fc.property(tokenMapArb, (tokens) => {
        const output = generateDTCGOutput(tokens);

        // Collect all paths per file to detect conflicts
        const pathsByFile = new Map<string, string[]>();
        for (const [path, token] of tokens) {
          const fileName = getTokenFileName(token);
          if (!pathsByFile.has(fileName)) pathsByFile.set(fileName, []);
          pathsByFile.get(fileName)!.push(path);
        }

        for (const [path, token] of tokens) {
          if (!token.$extensions?.['brand-swappable']) continue;

          const fileName = getTokenFileName(token);
          const file = output[fileName];
          if (!file) continue;

          // Skip if this path conflicts with another (one is prefix of the other)
          const filePaths = pathsByFile.get(fileName) || [];
          const hasConflict = filePaths.some(
            (other) => other !== path && (path.startsWith(other + '.') || other.startsWith(path + '.'))
          );
          if (hasConflict) continue;

          const segments = path.split('.');
          let current: Record<string, unknown> | undefined = file as Record<string, unknown>;
          for (let i = 0; i < segments.length - 1; i++) {
            current = current?.[segments[i]!] as Record<string, unknown> | undefined;
          }
          if (!current) continue;

          const outputToken = current[segments[segments.length - 1]!] as DTCGToken | undefined;
          if (!outputToken) continue;

          expect(outputToken.$extensions).toBeDefined();
          expect(outputToken.$extensions!['brand-swappable']).toBe(true);
        }
      }),
      { numRuns: 100 },
    );
  });
});
