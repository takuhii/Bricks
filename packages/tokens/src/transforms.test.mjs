import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { tokenPathToName } from './transforms.mjs';

/**
 * Property-based tests for the token name transform.
 *
 * Feature: style-dictionary, Property 1: Token name transform produces valid prefixed names
 * Validates: Requirements 2.3, 3.3, 9.1
 */
describe('name/token-prefix transform', () => {
  /**
   * Generator: random arrays of 1–4 lowercase alpha segments (each 1–10 chars).
   * This simulates the token path arrays that Style Dictionary passes to the transform.
   */
  const pathSegmentArb = fc.stringOf(
    fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz'.split('')),
    { minLength: 1, maxLength: 10 }
  );
  const tokenPathArb = fc.array(pathSegmentArb, { minLength: 1, maxLength: 4 });

  it('Property 1: Token name transform produces valid prefixed names', () => {
    fc.assert(
      fc.property(tokenPathArb, (path) => {
        const result = tokenPathToName(path);

        // Must start with 'token-' prefix
        expect(result.startsWith('token-')).toBe(true);

        // Must contain no uppercase letters
        expect(result).toBe(result.toLowerCase());

        // Must contain no consecutive hyphens
        expect(result).not.toMatch(/--/);

        // Must not have leading or trailing hyphens
        expect(result).not.toMatch(/^-/);
        expect(result).not.toMatch(/-$/);

        // Must match the pattern token-{segment}(-{segment})* where each segment is lowercase alphanumeric
        // Allows single-char segments (e.g. token-a) and multi-segment paths (e.g. token-color-primary)
        expect(result).toMatch(/^token-[a-z]([a-z0-9]*(-[a-z][a-z0-9]*)*)?$/);
      }),
      { numRuns: 100 }
    );
  });
});
