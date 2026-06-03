// Feature: figma-plugin, Properties 7, 8, 9: Theme switching
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  computeColorUpdates,
  computeFontUpdates,
  computeThemeUpdates,
  type VariableState,
} from '../modules/theme-preview/variable-updater';
import { DEFAULT_THEME, SOLAR_THEME } from '../modules/theme-preview/theme-definitions';
import type { BrandTheme } from '../modules/theme-preview/types';

const BRAND_COLOR_KEYS = [
  '--brand-primary',
  '--brand-primary-dark',
  '--brand-primary-light',
  '--brand-primary-active',
  '--brand-primary-light-bg',
  '--brand-primary-a10',
  '--brand-primary-a15',
  '--brand-primary-a08',
] as const;

/** Arbitrary for a hex color value */
const hexColorArb = fc.stringMatching(/^#[0-9a-f]{6}$/);

/** Arbitrary for a non-brand CSS variable name */
const nonBrandCssVarArb = fc
  .stringMatching(/^--[a-z]+-[a-z]+$/)
  .filter((v) => !v.startsWith('--brand-') && !v.startsWith('--font-'));

/** Arbitrary for a theme selection */
const themeArb = fc.constantFrom(DEFAULT_THEME, SOLAR_THEME);

describe('Property 7: Theme Switch Preserves Non-Swappable Tokens', () => {
  it('non-brand-swappable variables are never modified by theme switch', () => {
    fc.assert(
      fc.property(
        themeArb,
        fc.array(fc.tuple(nonBrandCssVarArb, hexColorArb), { minLength: 1, maxLength: 10 }),
        (theme, nonSwappableEntries) => {
          // Build state with both swappable and non-swappable variables
          const values = new Map<string, string>();
          const brandSwappable = new Set<string>();

          // Add brand-swappable variables
          for (const key of BRAND_COLOR_KEYS) {
            values.set(key, '#000000');
            brandSwappable.add(key);
          }

          // Add non-swappable variables
          for (const [cssVar, value] of nonSwappableEntries) {
            values.set(cssVar, value);
            // NOT added to brandSwappable
          }

          const state: VariableState = { values, brandSwappable };
          const updates = computeColorUpdates(theme, state);

          // Verify no non-swappable variable appears in updates
          const updatedVars = new Set(updates.map((u) => u.cssVar));
          for (const [cssVar] of nonSwappableEntries) {
            expect(updatedVars.has(cssVar)).toBe(false);
          }
        },
      ),
      { numRuns: 100 },
    );
  });
});

describe('Property 8: Theme Switch Updates All Brand-Swappable Variables', () => {
  it('all brand-swappable variables bound to theme colors are updated to theme values', () => {
    fc.assert(
      fc.property(themeArb, (theme) => {
        // Build state where all brand colors have different values from the theme
        const values = new Map<string, string>();
        const brandSwappable = new Set<string>();

        for (const key of BRAND_COLOR_KEYS) {
          values.set(key, '#ffffff'); // Different from any theme value
          brandSwappable.add(key);
        }

        const state: VariableState = { values, brandSwappable };
        const updates = computeColorUpdates(theme, state);

        // All 8 brand color variables should be updated
        const updatedVars = new Set(updates.map((u) => u.cssVar));
        for (const key of BRAND_COLOR_KEYS) {
          expect(updatedVars.has(key)).toBe(true);
        }

        // Each update should have the correct theme value
        for (const update of updates) {
          const expectedValue = theme.colors[update.cssVar as keyof typeof theme.colors];
          expect(update.newValue).toBe(expectedValue);
        }
      }),
      { numRuns: 100 },
    );
  });
});

describe('Property 9: Font Update Idempotence', () => {
  it('applying the same theme twice produces no font updates on the second application', () => {
    fc.assert(
      fc.property(themeArb, (theme) => {
        // First application: state has different fonts
        const values = new Map<string, string>();
        const brandSwappable = new Set<string>();

        if (theme.fonts) {
          for (const [key, value] of Object.entries(theme.fonts)) {
            values.set(key, 'different-font-value');
            brandSwappable.add(key);
          }
        }

        const state1: VariableState = { values, brandSwappable };
        const firstUpdates = computeFontUpdates(theme, state1);

        // Apply the updates to get the new state
        const newValues = new Map(values);
        for (const update of firstUpdates) {
          newValues.set(update.cssVar, update.newValue);
        }

        // Second application: state now matches the theme
        const state2: VariableState = { values: newValues, brandSwappable };
        const secondUpdates = computeFontUpdates(theme, state2);

        // Second application should produce no updates (idempotent)
        expect(secondUpdates).toHaveLength(0);
      }),
      { numRuns: 100 },
    );
  });
});
