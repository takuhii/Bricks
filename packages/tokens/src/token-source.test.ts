import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const TOKENS_DIR = join(import.meta.dirname, 'tokens');

const VALID_TYPES = [
  'color',
  'dimension',
  'fontFamily',
  'fontWeight',
  'number',
  'duration',
  'shadow',
  'transition',
];

interface TokenLeaf {
  $value: unknown;
  $type: unknown;
  [key: string]: unknown;
}

function isTokenLeaf(obj: unknown): obj is TokenLeaf {
  return typeof obj === 'object' && obj !== null && '$value' in obj;
}

function collectLeafTokens(
  obj: Record<string, unknown>,
  path: string[] = []
): { path: string; token: TokenLeaf }[] {
  const results: { path: string; token: TokenLeaf }[] = [];

  for (const [key, value] of Object.entries(obj)) {
    if (key.startsWith('$')) continue;

    if (isTokenLeaf(value)) {
      results.push({ path: [...path, key].join('.'), token: value });
    } else if (typeof value === 'object' && value !== null) {
      results.push(
        ...collectLeafTokens(value as Record<string, unknown>, [...path, key])
      );
    }
  }

  return results;
}

const tokenFiles = readdirSync(TOKENS_DIR).filter((f: string) =>
  f.endsWith('.json')
);

describe('Token source file schema validation', () => {
  describe.each(tokenFiles)('%s', (filename: string) => {
    const filePath = join(TOKENS_DIR, filename);
    const content = JSON.parse(readFileSync(filePath, 'utf-8'));
    const leafTokens = collectLeafTokens(content);

    it('contains at least one leaf token', () => {
      expect(leafTokens.length).toBeGreaterThan(0);
    });

    it('every leaf token has both $value and $type properties', () => {
      for (const { path, token } of leafTokens) {
        expect(token, `Token "${path}" is missing $value`).toHaveProperty(
          '$value'
        );
        expect(token, `Token "${path}" is missing $type`).toHaveProperty(
          '$type'
        );
      }
    });

    it('no token has an empty or undefined $value', () => {
      for (const { path, token } of leafTokens) {
        expect(
          token.$value,
          `Token "${path}" has undefined $value`
        ).not.toBeUndefined();
        expect(
          token.$value,
          `Token "${path}" has empty string $value`
        ).not.toBe('');
      }
    });

    it('$type is a valid W3C DTCG type', () => {
      for (const { path, token } of leafTokens) {
        expect(
          VALID_TYPES,
          `Token "${path}" has invalid $type: "${token.$type}"`
        ).toContain(token.$type);
      }
    });
  });
});
