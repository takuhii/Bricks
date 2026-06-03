import { getThemeById, THEMES } from './theme-definitions';
import {
  computeThemeUpdates,
  findMissingFonts,
  type VariableState,
  type VariableUpdate,
} from './variable-updater';
import type { BrandTheme } from './types';
import { hexToFigmaRGBA } from '../token-sync/color-converter';

/** All known brand-swappable CSS variable names */
const BRAND_CSS_VARS = new Set([
  '--brand-primary',
  '--brand-primary-dark',
  '--brand-primary-light',
  '--brand-primary-active',
  '--brand-primary-light-bg',
  '--brand-primary-a10',
  '--brand-primary-a15',
  '--brand-primary-a08',
  '--font-heading',
  '--font-body',
]);

/**
 * Parses a color value string (hex or rgba) to Figma RGBA format.
 * Uses hexToFigmaRGBA for hex values and handles rgba() strings inline.
 */
function parseColorValue(value: string): RGBA | null {
  // Handle hex format via the shared converter
  if (value.startsWith('#')) {
    const { r, g, b, a } = hexToFigmaRGBA(value);
    return { r, g, b, a };
  }

  // Handle rgba format
  const rgbaMatch = value.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+))?\s*\)$/
  );
  if (rgbaMatch) {
    return {
      r: parseInt(rgbaMatch[1]!, 10) / 255,
      g: parseInt(rgbaMatch[2]!, 10) / 255,
      b: parseInt(rgbaMatch[3]!, 10) / 255,
      a: rgbaMatch[4] !== undefined ? parseFloat(rgbaMatch[4]) : 1,
    };
  }

  return null;
}

/**
 * Converts a Figma RGBA color value to a hex or rgba string for comparison.
 */
function figmaColorToString(color: RGBA): string {
  if (color.a < 1) {
    const r = Math.round(color.r * 255);
    const g = Math.round(color.g * 255);
    const b = Math.round(color.b * 255);
    return `rgba(${r}, ${g}, ${b}, ${color.a})`;
  }
  const r = Math.round(color.r * 255).toString(16).padStart(2, '0');
  const g = Math.round(color.g * 255).toString(16).padStart(2, '0');
  const b = Math.round(color.b * 255).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

/**
 * Extracts the CSS variable name from a Figma variable name.
 * Figma variables use "/" as separators; the last segment is treated as the CSS var name.
 * Prepends "--" if not already present.
 */
function toCssVarName(figmaName: string): string {
  const segments = figmaName.split('/');
  const lastSegment = segments[segments.length - 1]!.trim();
  const kebab = lastSegment.replace(/\s+/g, '-').toLowerCase();
  return kebab.startsWith('--') ? kebab : `--${kebab}`;
}

/**
 * Builds a VariableState from the current Figma local variables.
 * Checks the variable name against known brand-swappable CSS variables
 * to determine which variables can be theme-switched.
 */
function buildVariableState(
  variables: Variable[],
  modeId: string
): VariableState {
  const values = new Map<string, string>();
  const brandSwappable = new Set<string>();

  for (const variable of variables) {
    const cssVar = toCssVarName(variable.name);

    if (!BRAND_CSS_VARS.has(cssVar)) continue;

    brandSwappable.add(cssVar);

    const modeValue = variable.valuesByMode[modeId];
    if (modeValue === undefined) continue;

    if (variable.resolvedType === 'COLOR' && typeof modeValue === 'object' && modeValue !== null) {
      values.set(cssVar, figmaColorToString(modeValue as RGBA));
    } else if (variable.resolvedType === 'STRING' && typeof modeValue === 'string') {
      values.set(cssVar, modeValue);
    }
  }

  return { values, brandSwappable };
}

/**
 * Gets the first mode ID from a set of variables.
 * Figma variables always have at least one mode.
 */
function getFirstModeId(variables: Variable[]): string | null {
  for (const variable of variables) {
    const modeIds = Object.keys(variable.valuesByMode);
    if (modeIds.length > 0) {
      return modeIds[0]!;
    }
  }
  return null;
}

/**
 * Gets available font families from Figma.
 */
async function getAvailableFonts(): Promise<Set<string>> {
  try {
    const fonts = await figma.listAvailableFontsAsync();
    return new Set(fonts.map((f) => f.fontName.family));
  } catch {
    return new Set();
  }
}

/**
 * Switches the current Figma file to the specified brand theme.
 *
 * Steps:
 * 1. Looks up the theme by ID
 * 2. Reads current Figma variables to build VariableState
 * 3. Computes updates using computeThemeUpdates
 * 4. Applies each update to the corresponding Figma variable
 * 5. Checks for missing fonts using findMissingFonts
 * 6. Posts theme-switched message to UI
 * 7. Posts theme-warning if fonts are missing
 * 8. Handles errors with try/catch and posts error messages
 */
export async function switchTheme(themeId: string): Promise<void> {
  try {
    // 1. Look up the theme by ID
    const theme = getThemeById(themeId);
    if (!theme) {
      const available = THEMES.map((t) => t.id).join(', ');
      figma.ui.postMessage({
        type: 'theme-error',
        error: `Theme "${themeId}" not found. Available themes: ${available}`,
      });
      return;
    }

    // 2. Read current Figma variables to build VariableState
    const variables = await figma.variables.getLocalVariablesAsync();
    if (variables.length === 0) {
      figma.ui.postMessage({
        type: 'theme-error',
        error: 'No local variables found in the Figma file.',
      });
      return;
    }

    const modeId = getFirstModeId(variables);
    if (!modeId) {
      figma.ui.postMessage({
        type: 'theme-error',
        error: 'Could not determine variable mode ID.',
      });
      return;
    }

    const state = buildVariableState(variables, modeId);

    // 3. Compute updates using computeThemeUpdates
    const updates = computeThemeUpdates(theme, state);

    // 4. Apply each update to the corresponding Figma variable
    for (const update of updates) {
      const variable = variables.find(
        (v) => toCssVarName(v.name) === update.cssVar
      );
      if (!variable) continue;

      if (variable.resolvedType === 'COLOR') {
        const rgba = parseColorValue(update.newValue);
        if (rgba) {
          variable.setValueForMode(modeId, rgba);
        }
      } else if (variable.resolvedType === 'STRING') {
        variable.setValueForMode(modeId, update.newValue);
      }
    }

    // 5. Check for missing fonts using findMissingFonts
    const availableFonts = await getAvailableFonts();
    const missingFonts = findMissingFonts(theme, availableFonts);

    // 6. Post theme-switched message to UI
    figma.ui.postMessage({
      type: 'theme-switched',
      themeId: theme.id,
      themeName: theme.name,
      updatedCount: updates.length,
    });

    // 7. Post theme-warning if fonts are missing
    if (missingFonts.length > 0) {
      figma.ui.postMessage({
        type: 'theme-warning',
        warnings: missingFonts.map((font) => `Font not available: ${font}`),
      });
    }
  } catch (error) {
    // 8. Handle errors with try/catch and post error messages
    const message = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({
      type: 'theme-error',
      error: `Failed to switch theme: ${message}`,
    });
  }
}
