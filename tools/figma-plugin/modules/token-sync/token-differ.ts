import type { TokenDiffEntry, DiffCategory } from './types';

/**
 * Compares two sets of tokens and categorises each entry.
 * Pure function — no Figma API dependencies.
 *
 * Categories:
 * - "matching": present in both with equal values
 * - "figma-differs": present in both, values differ (Figma has different value)
 * - "code-differs": present in both, values differ (code has different value)
 * - "figma-only": present only in figmaTokens
 * - "code-only": present only in codeTokens
 *
 * Note: "figma-differs" and "code-differs" are the same condition (values differ)
 * but from different perspectives. When values differ, we categorise as "figma-differs"
 * since the Figma value is the one that's different from code (the source of truth).
 */
export function diffTokens(
  figmaTokens: Map<string, string>,
  codeTokens: Map<string, string>
): TokenDiffEntry[] {
  const entries: TokenDiffEntry[] = [];
  const allPaths = new Set([...figmaTokens.keys(), ...codeTokens.keys()]);

  for (const path of allPaths) {
    const figmaValue = figmaTokens.get(path);
    const codeValue = codeTokens.get(path);

    let category: DiffCategory;

    if (figmaValue !== undefined && codeValue !== undefined) {
      category = figmaValue === codeValue ? 'matching' : 'figma-differs';
    } else if (figmaValue !== undefined) {
      category = 'figma-only';
    } else {
      category = 'code-only';
    }

    entries.push({
      tokenPath: path,
      category,
      figmaValue,
      codeValue,
    });
  }

  return entries;
}
