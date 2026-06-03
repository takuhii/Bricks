import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST_DIR = join(import.meta.dirname, '..', 'dist');

describe('Auto-generated headers in output files', () => {
  it('dist/scss/_tokens.scss starts with "// AUTO-GENERATED — DO NOT EDIT"', () => {
    const content = readFileSync(
      join(DIST_DIR, 'scss', '_tokens.scss'),
      'utf-8'
    );
    const firstLine = content.split('\n')[0];
    expect(firstLine).toBe('// AUTO-GENERATED — DO NOT EDIT');
  });

  it('dist/css/tokens.css starts with "/* AUTO-GENERATED — DO NOT EDIT */"', () => {
    const content = readFileSync(join(DIST_DIR, 'css', 'tokens.css'), 'utf-8');
    expect(content).toMatch(
      /^\/\*[\s\S]*?AUTO-GENERATED — DO NOT EDIT[\s\S]*?\*\//
    );
  });

  it('dist/ts/tokens.ts starts with "// AUTO-GENERATED — DO NOT EDIT"', () => {
    const content = readFileSync(join(DIST_DIR, 'ts', 'tokens.ts'), 'utf-8');
    const firstLine = content.split('\n')[0];
    expect(firstLine).toBe('// AUTO-GENERATED — DO NOT EDIT');
  });
});
