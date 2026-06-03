import { describe, it, expect, beforeAll } from 'vitest';
import { execSync } from 'node:child_process';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const ROOT_DIR = join(import.meta.dirname, '..');
const DIST_DIR = join(ROOT_DIR, 'dist');

describe('Full build pipeline integration', () => {
  beforeAll(() => {
    // Run the Style Dictionary build from the tokens package root
    execSync('node style-dictionary.config.mjs', {
      cwd: ROOT_DIR,
      stdio: 'pipe',
    });
  }, 30_000);

  describe('output files exist and are non-empty', () => {
    it('dist/scss/_tokens.scss exists and is non-empty', () => {
      const filePath = join(DIST_DIR, 'scss', '_tokens.scss');
      expect(existsSync(filePath)).toBe(true);
      expect(statSync(filePath).size).toBeGreaterThan(0);
    });

    it('dist/css/tokens.css exists and is non-empty', () => {
      const filePath = join(DIST_DIR, 'css', 'tokens.css');
      expect(existsSync(filePath)).toBe(true);
      expect(statSync(filePath).size).toBeGreaterThan(0);
    });

    it('dist/ts/tokens.ts exists and is non-empty', () => {
      const filePath = join(DIST_DIR, 'ts', 'tokens.ts');
      expect(existsSync(filePath)).toBe(true);
      expect(statSync(filePath).size).toBeGreaterThan(0);
    });
  });

  describe('SCSS output contains expected variable declarations', () => {
    it('contains at least 80 SCSS variable declarations', () => {
      const content = readFileSync(
        join(DIST_DIR, 'scss', '_tokens.scss'),
        'utf-8'
      );
      const variableDeclarations = content.match(/^\$.+:.+;$/gm) || [];
      expect(variableDeclarations.length).toBeGreaterThanOrEqual(80);
    });
  });

  describe('CSS output contains :root selector with custom properties', () => {
    it('contains a :root selector', () => {
      const content = readFileSync(
        join(DIST_DIR, 'css', 'tokens.css'),
        'utf-8'
      );
      expect(content).toContain(':root');
    });

    it('contains CSS custom properties (--token-*)', () => {
      const content = readFileSync(
        join(DIST_DIR, 'css', 'tokens.css'),
        'utf-8'
      );
      const customProperties = content.match(/--token-.+:.+;/g) || [];
      expect(customProperties.length).toBeGreaterThan(0);
    });
  });

  describe('TypeScript output contains export const declarations', () => {
    it('contains export const declarations', () => {
      const content = readFileSync(join(DIST_DIR, 'ts', 'tokens.ts'), 'utf-8');
      const exportConsts =
        content.match(/^export const .+: string = '.+';$/gm) || [];
      expect(exportConsts.length).toBeGreaterThan(0);
    });
  });
});
