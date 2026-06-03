import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';

/**
 * Property 2: Brand-swappable tokens emit var() references, static tokens emit literal values
 *
 * **Validates: Requirements 9.2**
 *
 * Extracts the SCSS value rendering logic from the scss/bricks-variables format
 * and verifies the property holds for all generated token inputs.
 */

// =============================================================================
// Extracted logic from style-dictionary.config.mjs
// =============================================================================

interface TokenExtensions {
  'brand-swappable'?: boolean;
  'css-var'?: string;
}

interface Token {
  name: string;
  $value: string;
  $extensions?: TokenExtensions;
}

function isBrandSwappable(token: Token): boolean {
  return (
    token.$extensions !== undefined &&
    token.$extensions['brand-swappable'] === true
  );
}

function getTokenValue(token: Token): string {
  return token.$value;
}

/**
 * Renders a single SCSS variable line for a token, matching the logic
 * in the scss/bricks-variables custom format.
 */
function renderScssVariable(token: Token): string {
  const name = token.name;
  const value = getTokenValue(token);

  if (isBrandSwappable(token)) {
    const cssVar = token.$extensions?.['css-var'];
    if (cssVar) {
      return `$${name}: var(${cssVar}, ${value});`;
    } else {
      // Fallback: emit literal value if css-var is missing
      return `$${name}: ${value};`;
    }
  } else {
    return `$${name}: ${value};`;
  }
}

// =============================================================================
// Generators
// =============================================================================

/** Generates a valid token name like 'token-color-primary' */
const tokenNameArb = fc
  .array(fc.stringMatching(/^[a-z][a-z0-9]*$/), { minLength: 1, maxLength: 4 })
  .map((segments) => `token-${segments.join('-')}`);

/** Generates a CSS custom property name like '--brand-primary' */
const cssVarArb = fc
  .array(fc.stringMatching(/^[a-z][a-z0-9]*$/), { minLength: 1, maxLength: 3 })
  .map((segments) => `--${segments.join('-')}`);

/** Generates a plausible token value (color hex, dimension, or string) */
const tokenValueArb = fc.oneof(
  // Hex colors
  fc.stringMatching(/^#[0-9a-f]{6}$/),
  // Dimensions
  fc.nat({ max: 100 }).map((n) => `${n}px`),
  // Plain strings
  fc
    .stringMatching(/^[a-zA-Z][a-zA-Z0-9 ,()-]*$/)
    .filter((s) => s.length > 0 && s.length <= 50)
);

/** Generates a brand-swappable token (with extensions) */
const brandSwappableTokenArb = fc.record({
  name: tokenNameArb,
  $value: tokenValueArb,
  $extensions: fc.record({
    'brand-swappable': fc.constant(true as const),
    'css-var': cssVarArb,
  }),
});

/** Generates a static token (no brand-swappable extension) */
const staticTokenArb = fc.oneof(
  // No extensions at all
  fc.record({
    name: tokenNameArb,
    $value: tokenValueArb,
  }),
  // Extensions present but brand-swappable is false
  fc.record({
    name: tokenNameArb,
    $value: tokenValueArb,
    $extensions: fc.record({
      'brand-swappable': fc.constant(false as const),
    }) as fc.Arbitrary<TokenExtensions>,
  }),
  // Extensions present but brand-swappable is undefined
  fc.record({
    name: tokenNameArb,
    $value: tokenValueArb,
    $extensions: fc.constant({} as TokenExtensions),
  })
);

// =============================================================================
// Property Test
// =============================================================================

describe('Feature: style-dictionary, Property 2: Brand-swappable tokens emit var() references, static tokens emit literal values', () => {
  it('brand-swappable tokens with css-var produce var({css-var}, {$value})', () => {
    fc.assert(
      fc.property(brandSwappableTokenArb, (token) => {
        const result = renderScssVariable(token);
        const cssVar = token.$extensions['css-var'];
        const value = token.$value;
        const expected = `$${token.name}: var(${cssVar}, ${value});`;

        expect(result).toBe(expected);
        // Also verify the structural pattern
        expect(result).toMatch(/^\$.+: var\(--.+, .+\);$/);
      }),
      { numRuns: 100 }
    );
  });

  it('static tokens (no brand-swappable extension) produce literal values', () => {
    fc.assert(
      fc.property(staticTokenArb, (token) => {
        const result = renderScssVariable(token);
        const value = token.$value;
        const expected = `$${token.name}: ${value};`;

        expect(result).toBe(expected);
        // Verify no var() reference is present
        expect(result).not.toContain('var(');
      }),
      { numRuns: 100 }
    );
  });
});
