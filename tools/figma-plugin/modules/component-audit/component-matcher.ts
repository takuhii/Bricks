import type { ComponentMapping, AuditResult } from './types';

/**
 * Matches Figma component names against Vue component names using the provided mappings.
 * Returns categorised results: matched, codeOnly, figmaOnly.
 *
 * A Figma component is "matched" if there's a mapping entry linking it to a Vue component
 * that exists in the vueComponents list.
 */
export function matchComponents(
  figmaComponents: string[],
  vueComponents: string[],
  mappings: ComponentMapping[]
): AuditResult {
  const matched: Array<{ figmaName: string; vueName: string }> = [];
  const matchedFigmaNames = new Set<string>();
  const matchedVueNames = new Set<string>();

  // Build lookup maps
  const figmaSet = new Set(figmaComponents);
  const vueSet = new Set(vueComponents);

  // Check each mapping
  for (const mapping of mappings) {
    if (figmaSet.has(mapping.figmaName) && vueSet.has(mapping.vueName)) {
      matched.push({ figmaName: mapping.figmaName, vueName: mapping.vueName });
      matchedFigmaNames.add(mapping.figmaName);
      matchedVueNames.add(mapping.vueName);
    }
  }

  // Components in code but not matched
  const codeOnly = vueComponents.filter((name) => !matchedVueNames.has(name));

  // Components in Figma but not matched
  const figmaOnly = figmaComponents.filter((name) => !matchedFigmaNames.has(name));

  const coveragePercent = calculateCoverage(matched.length, codeOnly.length);

  return { matched, codeOnly, figmaOnly, coveragePercent };
}

/**
 * Calculates coverage percentage: matched / (matched + codeOnly) * 100
 */
export function calculateCoverage(matched: number, codeOnly: number): number {
  const total = matched + codeOnly;
  if (total === 0) return 100;
  return Math.round((matched / total) * 100 * 100) / 100;
}
