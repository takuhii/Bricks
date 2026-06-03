// Feature: vrt-baseline-resilience, Property 1: Manifest generation completeness
// Feature: vrt-baseline-resilience, Property 2: Manifest key ordering
// Feature: vrt-baseline-resilience, Property 3: Serialization round-trip
// Feature: vrt-baseline-resilience, Property 4: Content hash correctness
// Feature: vrt-baseline-resilience, Property 5: Hash verification correctness

import { createHash } from 'node:crypto';
import fc from 'fast-check';
import { describe, it, expect } from 'vitest';
import { ManifestManager } from '../manifest-manager.js';

const manager = new ManifestManager('/tmp/test-project');

/**
 * Arbitrary: generates a valid storyId string (lowercase alphanumeric with dashes)
 */
const storyIdArb = fc
  .tuple(
    fc.constantFrom('components', 'pages', 'layouts', 'atoms', 'molecules'),
    fc.constantFrom(
      'button',
      'card',
      'header',
      'footer',
      'modal',
      'input',
      'nav',
      'list',
      'grid',
      'form'
    ),
    fc.constantFrom(
      'default',
      'primary',
      'secondary',
      'disabled',
      'hover',
      'active',
      'large',
      'small'
    )
  )
  .map(([prefix, component, variant]) => `${prefix}-${component}--${variant}`);

/**
 * Arbitrary: generates a random buffer (0–10KB)
 */
const bufferArb = fc
  .uint8Array({ minLength: 1, maxLength: 10240 })
  .map((arr) => Buffer.from(arr));

/**
 * Arbitrary: generates a baseline entry with storyId, s3Key, and buffer
 */
const baselineEntryArb = fc
  .tuple(storyIdArb, bufferArb)
  .map(([storyId, buffer]) => ({
    storyId,
    s3Key: `baselines/${storyId}.png`,
    buffer,
  }));

/**
 * Arbitrary: generates a unique array of baseline entries (unique by storyId)
 */
const uniqueEntriesArb = fc.uniqueArray(baselineEntryArb, {
  comparator: (a, b) => a.storyId === b.storyId,
  minLength: 1,
  maxLength: 10,
});

describe('ManifestManager Property-Based Tests', () => {
  // Feature: vrt-baseline-resilience, Property 1: Manifest generation completeness
  // **Validates: Requirements 2.2, 2.3, 4.2**
  it('Property 1: Manifest generation completeness — random arrays of entries produce valid manifest with correct count', () => {
    fc.assert(
      fc.property(uniqueEntriesArb, (entries) => {
        const manifest = manager.generateManifest(entries);

        // version must be 1
        expect(manifest.version).toBe(1);

        // generatedAt must be a valid ISO 8601 timestamp
        const date = new Date(manifest.generatedAt);
        expect(date.toISOString()).toBe(manifest.generatedAt);

        // baselines count must match input count
        const baselineKeys = Object.keys(manifest.baselines);
        expect(baselineKeys.length).toBe(entries.length);

        // Each entry must have correct storyId, s3Key, and a contentHash field
        for (const entry of entries) {
          const baseline = manifest.baselines[entry.storyId]!;
          expect(baseline).toBeDefined();
          expect(baseline.storyId).toBe(entry.storyId);
          expect(baseline.s3Key).toBe(entry.s3Key);
          expect(baseline.contentHash).toBeDefined();
          expect(typeof baseline.contentHash).toBe('string');
          expect(baseline.contentHash.length).toBe(64);
        }
      }),
      { numRuns: 100 }
    );
  });

  // Feature: vrt-baseline-resilience, Property 2: Manifest key ordering
  // **Validates: Requirements 2.4**
  it('Property 2: Manifest key ordering — shuffled storyIds always produce alphabetically sorted output', () => {
    fc.assert(
      fc.property(uniqueEntriesArb, (entries) => {
        const manifest = manager.generateManifest(entries);
        const serialized = manager.serialize(manifest);
        const parsed = JSON.parse(serialized);

        const keys = Object.keys(parsed.baselines);
        const sortedKeys = [...keys].sort();

        expect(keys).toEqual(sortedKeys);
      }),
      { numRuns: 100 }
    );
  });

  // Feature: vrt-baseline-resilience, Property 3: Serialization round-trip
  // **Validates: Requirements 2.5, 6.1, 6.4**
  it('Property 3: Serialization round-trip — serialize → parse → serialize produces byte-identical output', () => {
    fc.assert(
      fc.property(uniqueEntriesArb, (entries) => {
        const manifest = manager.generateManifest(entries);

        // First serialization
        const serialized1 = manager.serialize(manifest);

        // Verify 2-space indentation
        const lines = serialized1.split('\n');
        const indentedLines = lines.filter((l) => l.startsWith('  '));
        expect(indentedLines.length).toBeGreaterThan(0);

        // Verify trailing newline
        expect(serialized1.endsWith('\n')).toBe(true);

        // Parse and re-serialize
        const parsed = manager.parse(serialized1);
        const serialized2 = manager.serialize(parsed);

        // Byte-identical output
        expect(serialized2).toBe(serialized1);
      }),
      { numRuns: 100 }
    );
  });

  // Feature: vrt-baseline-resilience, Property 4: Content hash correctness
  // **Validates: Requirements 3.1, 3.2**
  it('Property 4: Content hash correctness — random buffers produce 64-char lowercase hex matching independent SHA256', () => {
    fc.assert(
      fc.property(bufferArb, (buffer) => {
        const hash = manager.computeHash(buffer);

        // Exactly 64 lowercase hex characters
        expect(hash.length).toBe(64);
        expect(hash).toMatch(/^[0-9a-f]{64}$/);

        // Matches independent SHA256 computation
        const independentHash = createHash('sha256')
          .update(buffer)
          .digest('hex');
        expect(hash).toBe(independentHash);
      }),
      { numRuns: 100 }
    );
  });

  // Feature: vrt-baseline-resilience, Property 5: Hash verification correctness
  // **Validates: Requirements 3.3**
  it('Property 5: Hash verification — verifyHash(buf, computeHash(buf)) always true, wrong hash always false', () => {
    fc.assert(
      fc.property(
        bufferArb,
        fc.hexaString({ minLength: 64, maxLength: 64 }),
        (buffer, randomHexStr) => {
          const correctHash = manager.computeHash(buffer);

          // verifyHash with correct hash must always return true
          expect(manager.verifyHash(buffer, correctHash)).toBe(true);

          // verifyHash with wrong hash must always return false
          // (only test when randomHexStr differs from the correct hash)
          if (randomHexStr.toLowerCase() !== correctHash) {
            expect(manager.verifyHash(buffer, randomHexStr)).toBe(false);
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});
