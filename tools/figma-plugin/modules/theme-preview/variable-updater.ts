import type { BrandTheme } from './types';

/** Represents a variable that needs to be updated */
export interface VariableUpdate {
  cssVar: string;
  newValue: string;
}

/** Represents the current state of variables */
export interface VariableState {
  /** Map of CSS variable name to current value */
  values: Map<string, string>;
  /** Set of CSS variable names that are brand-swappable */
  brandSwappable: Set<string>;
}

/**
 * Computes which color variables need updating for a theme switch.
 * Only updates variables that are marked as brand-swappable.
 * Returns only variables whose values actually differ from the target theme.
 */
export function computeColorUpdates(
  theme: BrandTheme,
  state: VariableState
): VariableUpdate[] {
  const updates: VariableUpdate[] = [];

  for (const [cssVar, newValue] of Object.entries(theme.colors)) {
    // Only update brand-swappable variables
    if (!state.brandSwappable.has(cssVar)) continue;

    const currentValue = state.values.get(cssVar);
    // Only include if value actually differs
    if (currentValue !== newValue) {
      updates.push({ cssVar, newValue });
    }
  }

  return updates;
}

/**
 * Computes which font variables need updating for a theme switch.
 * Only updates if the theme defines different font values from current state.
 * Returns empty array if fonts are the same (idempotent).
 */
export function computeFontUpdates(
  theme: BrandTheme,
  state: VariableState
): VariableUpdate[] {
  if (!theme.fonts) return [];

  const updates: VariableUpdate[] = [];

  for (const [cssVar, newValue] of Object.entries(theme.fonts)) {
    if (newValue === undefined) continue;

    const currentValue = state.values.get(cssVar);
    // Only update if value actually differs (idempotent)
    if (currentValue !== newValue) {
      updates.push({ cssVar, newValue });
    }
  }

  return updates;
}

/**
 * Computes all variable updates needed for a theme switch.
 * Combines color and font updates.
 * Non-brand-swappable variables are never modified.
 */
export function computeThemeUpdates(
  theme: BrandTheme,
  state: VariableState
): VariableUpdate[] {
  return [...computeColorUpdates(theme, state), ...computeFontUpdates(theme, state)];
}

/**
 * Checks which fonts from a theme are missing (not available).
 * Returns list of font family names that are not in the available set.
 */
export function findMissingFonts(
  theme: BrandTheme,
  availableFonts: Set<string>
): string[] {
  if (!theme.fonts) return [];

  const missing: string[] = [];
  for (const fontValue of Object.values(theme.fonts)) {
    if (fontValue === undefined) continue;
    // Extract individual font families from the font stack
    const families = fontValue.split(',').map((f) => f.trim().replace(/^['"]|['"]$/g, ''));
    // Check if at least one font in the stack is available
    const hasAvailable = families.some((f) => availableFonts.has(f));
    if (!hasAvailable) {
      missing.push(fontValue);
    }
  }

  return missing;
}
