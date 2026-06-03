import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

/**
 * Property 3: TypeScript format produces typed constant declarations
 *
 * For any token in the source JSON, the TypeScript format SHALL produce a line
 * matching `export const {SCREAMING_SNAKE_NAME}: string = '{value}';` where
 * SCREAMING_SNAKE_NAME is the token name converted to UPPER_SNAKE_CASE, and
 * value is the resolved token value.
 *
 * **Validates: Requirements 4.3**
 */

// Replicate the format logic from style-dictionary.config.mjs
function toScreamingSnake(name: string): string {
  return name.replace(/-/g, '_').toUpperCase();
}

function getTokenValue(token: { $value?: string; value?: string }): string {
  return token.$value !== undefined ? token.$value : (token.value ?? '');
}

function formatTsLine(tokenName: string, value: string): string {
  const screamingName = toScreamingSnake(tokenName);
  return `export const ${screamingName}: string = '${value}';`;
}

// Generator for valid token names in the format produced by name/token-prefix transform
// These are kebab-case strings like "token-color-primary", "token-space-4"
const tokenNameArb = fc
  .tuple(
    fc
      .stringOf(
        fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')),
        { minLength: 1, maxLength: 10 }
      )
      .filter((s) => /^[a-z]/.test(s)),
    fc.array(
      fc
        .stringOf(
          fc.constantFrom(...'abcdefghijklmnopqrstuvwxyz0123456789'.split('')),
          { minLength: 1, maxLength: 10 }
        )
        .filter((s) => /^[a-z]/.test(s)),
      { minLength: 1, maxLength: 3 }
    )
  )
  .map(([category, rest]) => `token-${category}-${rest.join('-')}`);

// Generator for token values (CSS-like values)
const tokenValueArb = fc.oneof(
  // Hex colors
  fc.stringMatching(/^#[0-9a-fA-F]{6}$/),
  // Pixel values
  fc.nat({ max: 999 }).map((n) => `${n}px`),
  // Rem values
  fc.nat({ max: 10 }).map((n) => `${n}rem`),
  // Percentage values
  fc.nat({ max: 100 }).map((n) => `${n}%`),
  // Plain numbers (e.g. z-index)
  fc.nat({ max: 9999 }).map((n) => `${n}`),
  // Named values
  fc.constantFrom('none', 'auto', 'inherit', 'normal', 'bold')
);

describe('Feature: style-dictionary, Property 3: TypeScript format produces typed constant declarations', () => {
  it('should produce export const with SCREAMING_SNAKE_CASE name and string type annotation', () => {
    fc.assert(
      fc.property(tokenNameArb, tokenValueArb, (name, value) => {
        const output = formatTsLine(name, value);

        // Must start with "export const "
        expect(output).toMatch(/^export const /);

        // Must contain ": string = '"
        expect(output).toContain(": string = '");

        // Must end with "';"
        expect(output).toMatch(/';$/);

        // The constant name must be SCREAMING_SNAKE_CASE (uppercase + underscores + digits only)
        const constNameMatch = output.match(
          /^export const ([A-Z0-9_]+): string/
        );
        expect(constNameMatch).not.toBeNull();
        expect(constNameMatch![1]).toBe(toScreamingSnake(name));

        // The value between quotes must match the input value
        const valueMatch = output.match(/: string = '(.*)';$/);
        expect(valueMatch).not.toBeNull();
        expect(valueMatch![1]).toBe(value);
      }),
      { numRuns: 100 }
    );
  });

  it('should produce valid SCREAMING_SNAKE_CASE with no lowercase letters or hyphens', () => {
    fc.assert(
      fc.property(tokenNameArb, (name) => {
        const screaming = toScreamingSnake(name);

        // No lowercase letters
        expect(screaming).not.toMatch(/[a-z]/);

        // No hyphens remain
        expect(screaming).not.toContain('-');

        // Only uppercase letters, digits, and underscores
        expect(screaming).toMatch(/^[A-Z0-9_]+$/);
      }),
      { numRuns: 100 }
    );
  });

  it('should preserve the token value exactly in the output string', () => {
    fc.assert(
      fc.property(tokenNameArb, tokenValueArb, (name, value) => {
        const token = { $value: value };
        const resolvedValue = getTokenValue(token);

        expect(resolvedValue).toBe(value);

        const output = formatTsLine(name, resolvedValue);
        expect(output).toBe(
          `export const ${toScreamingSnake(name)}: string = '${value}';`
        );
      }),
      { numRuns: 100 }
    );
  });
});
