// Feature: vrt-baseline-resilience, Property 6: Summary conservation
// Feature: vrt-baseline-resilience, Property 7: Cache-hit skip

import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import fc from 'fast-check';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import type { Manifest } from '../types.js';

vi.mock('node:child_process', () => ({
  execSync: vi.fn(),
}));

vi.mock('../s3-baseline-store.js', () => ({
  S3BaselineStore: vi.fn().mockImplementation(function () {
    return { readBaseline: vi.fn() };
  }),
}));

function computeHash(buffer: Buffer): string {
  return createHash('sha256').update(buffer).digest('hex');
}

/**
 * Arbitrary: generates a valid storyId string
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
 * Arbitrary: generates a random buffer (1–512 bytes)
 */
const bufferArb = fc
  .uint8Array({ minLength: 1, maxLength: 512 })
  .map((arr) => Buffer.from(arr));

/**
 * Arbitrary: generates a unique array of manifest entries with associated buffers
 */
const manifestEntriesArb = fc
  .uniqueArray(fc.tuple(storyIdArb, bufferArb), {
    comparator: (a, b) => a[0] === b[0],
    minLength: 1,
    maxLength: 8,
  })
  .map((pairs) =>
    pairs.map(([storyId, buffer]) => ({
      storyId,
      s3Key: `baselines/${storyId}.png`,
      buffer,
      contentHash: computeHash(buffer),
    }))
  );

/**
 * Outcome for each manifest entry during restore
 */
type Outcome = 'restored' | 'cached' | 'missing' | 'mismatched';

const outcomeArb: fc.Arbitrary<Outcome> = fc.constantFrom(
  'restored',
  'cached',
  'missing',
  'mismatched'
);

describe('RestoreCommand Property-Based Tests', () => {
  let tempDir: string;
  let cacheDir: string;
  let mockReadBaseline: ReturnType<typeof vi.fn>;

  const s3Config = {
    bucket: 'test-bucket',
    prefix: 'vrt-baselines/',
    region: 'eu-west-1',
  };

  beforeEach(async () => {
    tempDir = mkdtempSync(join(tmpdir(), 'vrt-restore-prop-'));
    cacheDir = join(tempDir, '.vrt-cache');
    mkdirSync(cacheDir, { recursive: true });

    mockReadBaseline = vi.fn();

    const { S3BaselineStore } = await import('../s3-baseline-store.js');
    vi.mocked(S3BaselineStore).mockImplementation(function () {
      return {
        readBaseline: mockReadBaseline,
      } as any;
    } as any);
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
    vi.restoreAllMocks();
    vi.resetModules();
  });

  // Feature: vrt-baseline-resilience, Property 6: Summary conservation
  // **Validates: Requirements 5.3, 5.5**
  it('Property 6: Summary conservation — restored + skipped + missing + mismatched = total', async () => {
    await fc.assert(
      fc.asyncProperty(
        manifestEntriesArb,
        fc.array(outcomeArb, { minLength: 1, maxLength: 8 }),
        async (entries, outcomes) => {
          // Reset mocks for each iteration
          mockReadBaseline.mockReset();

          // Clean up temp dir contents between iterations
          rmSync(tempDir, { recursive: true, force: true });
          tempDir = mkdtempSync(join(tmpdir(), 'vrt-restore-prop-'));
          cacheDir = join(tempDir, '.vrt-cache');
          mkdirSync(cacheDir, { recursive: true });

          // Build manifest from entries
          const manifest: Manifest = {
            version: 1,
            generatedAt: new Date().toISOString(),
            baselines: {},
          };
          for (const entry of entries) {
            manifest.baselines[entry.storyId] = {
              storyId: entry.storyId,
              s3Key: entry.s3Key,
              contentHash: entry.contentHash,
            };
          }

          // Write manifest to project root
          writeFileSync(
            join(tempDir, 'vrt-baselines.json'),
            JSON.stringify(manifest),
            'utf-8'
          );

          // Set up outcomes for each entry (cycle through outcomes array)
          for (let i = 0; i < entries.length; i++) {
            const outcome = outcomes[i % outcomes.length]!;
            const entry = entries[i]!;

            switch (outcome) {
              case 'cached':
                // Pre-populate cache with correct hash
                writeFileSync(
                  join(cacheDir, `${entry.storyId}.png`),
                  entry.buffer
                );
                break;
              case 'restored':
                // S3 returns correct buffer
                mockReadBaseline.mockResolvedValueOnce(entry.buffer);
                break;
              case 'missing':
                // S3 returns null
                mockReadBaseline.mockResolvedValueOnce(null);
                break;
              case 'mismatched':
                // S3 returns wrong buffer
                mockReadBaseline.mockResolvedValueOnce(
                  Buffer.from('wrong-data-' + i)
                );
                break;
            }
          }

          const { restoreBaselines } = await import('../restore.js');
          const summary = await restoreBaselines({
            projectRoot: tempDir,
            cacheDir,
            s3Config,
          });

          // Conservation property: all counts must sum to total
          const sum =
            summary.restored +
            summary.skipped +
            summary.missing +
            summary.mismatched;
          expect(sum).toBe(summary.total);
          expect(summary.total).toBe(entries.length);
        }
      ),
      { numRuns: 100 }
    );
  });

  // Feature: vrt-baseline-resilience, Property 7: Cache-hit skip
  // **Validates: Requirements 5.6**
  it('Property 7: Cache-hit skip — no S3 download when cache has correct hash', async () => {
    await fc.assert(
      fc.asyncProperty(manifestEntriesArb, async (entries) => {
        // Reset mocks for each iteration
        mockReadBaseline.mockReset();

        // Clean up temp dir contents between iterations
        rmSync(tempDir, { recursive: true, force: true });
        tempDir = mkdtempSync(join(tmpdir(), 'vrt-restore-prop-'));
        cacheDir = join(tempDir, '.vrt-cache');
        mkdirSync(cacheDir, { recursive: true });

        // Build manifest from entries
        const manifest: Manifest = {
          version: 1,
          generatedAt: new Date().toISOString(),
          baselines: {},
        };
        for (const entry of entries) {
          manifest.baselines[entry.storyId] = {
            storyId: entry.storyId,
            s3Key: entry.s3Key,
            contentHash: entry.contentHash,
          };
        }

        // Write manifest to project root
        writeFileSync(
          join(tempDir, 'vrt-baselines.json'),
          JSON.stringify(manifest),
          'utf-8'
        );

        // Pre-populate ALL cache entries with correct buffers
        for (const entry of entries) {
          writeFileSync(join(cacheDir, `${entry.storyId}.png`), entry.buffer);
        }

        const { restoreBaselines } = await import('../restore.js');
        const summary = await restoreBaselines({
          projectRoot: tempDir,
          cacheDir,
          s3Config,
        });

        // No S3 downloads should have occurred
        expect(mockReadBaseline).not.toHaveBeenCalled();

        // All entries should be skipped
        expect(summary.skipped).toBe(entries.length);
        expect(summary.restored).toBe(0);
        expect(summary.missing).toBe(0);
        expect(summary.mismatched).toBe(0);
      }),
      { numRuns: 100 }
    );
  });
});
