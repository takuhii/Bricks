import type { DTCGToken, DTCGTokenGroup, DTCGTokenFile, TokenFileName } from './types';

/** Check if a value is a DTCGToken (has $value and $type) */
function isDTCGToken(value: unknown): value is DTCGToken {
  return (
    typeof value === 'object' &&
    value !== null &&
    '$value' in value &&
    '$type' in value
  );
}

/** Token type to file name mapping */
const TYPE_TO_FILE: Record<string, TokenFileName> = {
  color: 'color.json',
  dimension: 'spacing.json',
  fontFamily: 'typography.json',
  fontWeight: 'typography.json',
  number: 'spacing.json',
  string: 'spacing.json',
};

/**
 * Extracts all tokens from a DTCG token file, returning them as a flat map
 * of dot-separated paths to token objects.
 */
export function extractTokens(
  file: DTCGTokenFile,
  prefix = '',
): Map<string, DTCGToken> {
  const tokens = new Map<string, DTCGToken>();

  function walk(group: DTCGTokenGroup, path: string): void {
    for (const [key, value] of Object.entries(group)) {
      if (key.startsWith('$')) continue; // skip meta keys
      const fullPath = path ? `${path}.${key}` : key;
      if (isDTCGToken(value)) {
        tokens.set(fullPath, value);
      } else {
        walk(value as DTCGTokenGroup, fullPath);
      }
    }
  }

  walk(file as unknown as DTCGTokenGroup, prefix);
  return tokens;
}

/**
 * Determines which token file a token should be routed to based on its $type.
 */
export function getTokenFileName(token: DTCGToken): TokenFileName {
  return TYPE_TO_FILE[token.$type] || 'spacing.json';
}

/**
 * Generates DTCG JSON output grouped by file from a flat map of tokens.
 * Preserves $extensions for brand-swappable tokens.
 */
export function generateDTCGOutput(
  tokens: Map<string, DTCGToken>,
): Record<TokenFileName, DTCGTokenFile> {
  const output: Record<string, DTCGTokenFile> = {};

  for (const [path, token] of tokens) {
    const fileName = getTokenFileName(token);
    if (!output[fileName]) {
      output[fileName] = Object.create(null);
    }

    const segments = path.split('.');
    let current: Record<string, unknown> = output[fileName]!;

    for (let i = 0; i < segments.length - 1; i++) {
      const segment = segments[i]!;
      if (!current[segment] || typeof current[segment] !== 'object') {
        current[segment] = Object.create(null);
      }
      current = current[segment] as Record<string, unknown>;
    }

    const lastSegment = segments[segments.length - 1]!;
    const tokenOutput: DTCGToken = {
      $value: token.$value,
      $type: token.$type,
    };

    if (token.$description) {
      tokenOutput.$description = token.$description;
    }

    // Preserve $extensions for brand-swappable tokens
    if (token.$extensions && token.$extensions['brand-swappable']) {
      tokenOutput.$extensions = { ...token.$extensions };
    }

    current[lastSegment] = tokenOutput;
  }

  return output as Record<TokenFileName, DTCGTokenFile>;
}
