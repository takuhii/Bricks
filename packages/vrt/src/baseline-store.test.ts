import { existsSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fc from 'fast-check';
import { BaselineStore } from './baseline-store.js';

describe('BaselineStore', () => {
  let testDir: string;
  let store: BaselineStore;

  beforeEach(() => {
    testDir = join(
      tmpdir(),
      `vrt-test-${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
    mkdirSync(testDir, { recursive: true });
    store = new BaselineStore(testDir);
  });

  afterEach(() => {
    if (existsSync(testDir)) {
      rmSync(testDir, { recursive: true, force: true });
    }
  });

  describe('toFilename', () => {
    // Property 1: Filename sanitization produces valid, deterministic filenames
    it('produces valid filenames matching [a-z0-9-]+\\.png for arbitrary strings', () => {
      fc.assert(
        fc.property(fc.string({ minLength: 1 }), (input) => {
          const filename = store.toFilename(input);

          // Must end with .png
          expect(filename).toMatch(/\.png$/);

          // Name part (without .png) must match [a-z0-9-]+
          const name = filename.replace(/\.png$/, '');
          expect(name).toMatch(/^[a-z0-9-]+$/);
          expect(name.length).toBeGreaterThan(0);
        }),
        { numRuns: 200 }
      );
    });

    it('is deterministic — same input always produces same output', () => {
      fc.assert(
        fc.property(fc.string(), (input) => {
          const first = store.toFilename(input);
          const second = store.toFilename(input);
          expect(first).toBe(second);
        }),
        { numRuns: 100 }
      );
    });

    it('handles edge cases', () => {
      // Empty string
      expect(store.toFilename('')).toBe('unnamed.png');

      // Only special characters
      expect(store.toFilename('!!!')).toBe('unnamed.png');

      // Unicode
      const unicodeResult = store.toFilename('日本語テスト');
      expect(unicodeResult).toMatch(/^[a-z0-9-]+\.png$/);

      // Very long name gets sanitized (not truncated, just sanitized)
      const longInput = 'a'.repeat(500);
      const longResult = store.toFilename(longInput);
      expect(longResult).toMatch(/^[a-z0-9-]+\.png$/);

      // Mixed case
      expect(store.toFilename('MyComponent--Default')).toBe(
        'mycomponent--default'
          .replace(/[^a-z0-9-]/g, '-')
          .replace(/-+/g, '-')
          .replace(/^-|-$/g, '') + '.png'
      );
    });
  });

  describe('hasBaseline', () => {
    it('returns false when file does not exist', () => {
      expect(store.hasBaseline('nonexistent-story')).toBe(false);
    });

    it('returns true when file exists', () => {
      const buffer = Buffer.from('fake-png-data');
      store.writeBaseline('existing-story', buffer);
      expect(store.hasBaseline('existing-story')).toBe(true);
    });
  });

  describe('readBaseline', () => {
    it('returns null for missing baselines', () => {
      expect(store.readBaseline('missing-story')).toBeNull();
    });

    it('returns Buffer for existing baselines', () => {
      const data = Buffer.from('test-png-content');
      store.writeBaseline('my-story', data);

      const result = store.readBaseline('my-story');
      expect(result).toBeInstanceOf(Buffer);
      expect(result).toEqual(data);
    });
  });

  describe('writeBaseline', () => {
    it('creates file and parent directory', () => {
      // Use a nested directory that doesn't exist yet
      const nestedDir = join(testDir, 'nested', 'deep');
      const nestedStore = new BaselineStore(nestedDir);

      const buffer = Buffer.from('screenshot-data');
      nestedStore.writeBaseline('test-story', buffer);

      const filePath = nestedStore.getBaselinePath('test-story');
      expect(existsSync(filePath)).toBe(true);
      expect(readFileSync(filePath)).toEqual(buffer);
    });
  });
});
