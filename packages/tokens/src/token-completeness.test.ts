import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

/**
 * Token Completeness Tests
 *
 * Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8, 9.2
 *
 * Verifies that the generated dist/scss/_tokens.scss contains all base token
 * variable names from the existing packages/core/src/styles/_tokens.scss.
 * Component-level tokens (button, form, card, banner) and the token() utility
 * function are excluded — they are handled separately.
 */

const GENERATED_TOKENS_PATH = resolve(
  import.meta.dirname,
  '../dist/scss/_tokens.scss'
);
const EXISTING_TOKENS_PATH = resolve(
  import.meta.dirname,
  '../../core/src/styles/_tokens.scss'
);

// Categories that are considered "base" tokens (not component-level)
const BASE_TOKEN_PREFIXES = [
  '$token-color-',
  '$token-space-',
  '$token-font-',
  '$token-line-height-',
  '$token-radius-',
  '$token-shadow-',
  '$token-transition-',
  '$token-z-',
];

// Component-level token prefixes to exclude
const COMPONENT_TOKEN_PREFIXES = [
  '$token-button-',
  '$token-form-',
  '$token-card-',
  '$token-banner-',
];

function extractVariableNames(scssContent: string): string[] {
  const lines = scssContent.split('\n');
  const varNames: string[] = [];

  for (const line of lines) {
    const match = line.match(/^(\$token-[\w-]+):/);
    if (match) {
      varNames.push(match[1]!);
    }
  }

  return varNames;
}

function isBaseToken(varName: string): boolean {
  // Must match one of the base prefixes
  const matchesBase = BASE_TOKEN_PREFIXES.some((prefix) =>
    varName.startsWith(prefix)
  );
  // Must NOT match any component prefix
  const matchesComponent = COMPONENT_TOKEN_PREFIXES.some((prefix) =>
    varName.startsWith(prefix)
  );
  return matchesBase && !matchesComponent;
}

function extractVariableValue(
  scssContent: string,
  varName: string
): string | undefined {
  const escapedName = varName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`^${escapedName}:\\s*(.+);`, 'm');
  const match = scssContent.match(regex);
  return match ? match[1]!.trim() : undefined;
}

describe('Token Completeness', () => {
  const generatedContent = readFileSync(GENERATED_TOKENS_PATH, 'utf-8');
  const existingContent = readFileSync(EXISTING_TOKENS_PATH, 'utf-8');

  const existingVarNames = extractVariableNames(existingContent);
  const baseTokenNames = existingVarNames.filter(isBaseToken);
  const generatedVarNames = extractVariableNames(generatedContent);

  describe('all base token categories are present in generated output', () => {
    it('should contain all base color tokens', () => {
      const existingColorTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-color-')
      );
      const missingTokens = existingColorTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base spacing tokens', () => {
      const existingSpaceTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-space-')
      );
      const missingTokens = existingSpaceTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base typography tokens (font-family, font-weight, font-size, line-height)', () => {
      const existingTypoTokens = baseTokenNames.filter(
        (name) =>
          name.startsWith('$token-font-') ||
          name.startsWith('$token-line-height-')
      );
      const missingTokens = existingTypoTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base border-radius tokens', () => {
      const existingRadiusTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-radius-')
      );
      const missingTokens = existingRadiusTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base shadow tokens', () => {
      const existingShadowTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-shadow-')
      );
      const missingTokens = existingShadowTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base transition tokens', () => {
      const existingTransitionTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-transition-')
      );
      const missingTokens = existingTransitionTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });

    it('should contain all base z-index tokens', () => {
      const existingZTokens = baseTokenNames.filter((name) =>
        name.startsWith('$token-z-')
      );
      const missingTokens = existingZTokens.filter(
        (name) => !generatedVarNames.includes(name)
      );
      expect(missingTokens).toEqual([]);
    });
  });

  describe('spot-check specific token values (Requirement 9.2)', () => {
    it('$token-color-primary should emit var(--brand-primary, #004e9b)', () => {
      const value = extractVariableValue(
        generatedContent,
        '$token-color-primary'
      );
      expect(value).toBe('var(--brand-primary, #004e9b)');
    });

    it('$token-space-4 should emit 16px', () => {
      const value = extractVariableValue(generatedContent, '$token-space-4');
      expect(value).toBe('16px');
    });

    it('$token-radius-md should emit 8px', () => {
      const value = extractVariableValue(generatedContent, '$token-radius-md');
      expect(value).toBe('8px');
    });
  });
});
