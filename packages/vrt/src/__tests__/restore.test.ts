import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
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

describe('RestoreCommand', () => {
  let tempDir: string;
  let cacheDir: string;
  let mockReadBaseline: ReturnType<typeof vi.fn>;

  const s3Config = {
    bucket: 'test-bucket',
    prefix: 'vrt-baselines/',
    region: 'eu-west-1',
  };

  function computeHash(buffer: Buffer): string {
    return createHash('sha256').update(buffer).digest('hex');
  }

  function makeManifest(
    entries: Array<{ storyId: string; s3Key: string; buffer: Buffer }>
  ): Manifest {
    const baselines: Manifest['baselines'] = {};
    for (const entry of entries) {
      baselines[entry.storyId] = {
        storyId: entry.storyId,
        s3Key: entry.s3Key,
        contentHash: computeHash(entry.buffer),
      };
    }
    return {
      version: 1,
      generatedAt: new Date().toISOString(),
      baselines,
    };
  }

  beforeEach(async () => {
    tempDir = mkdtempSync(join(tmpdir(), 'vrt-restore-test-'));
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

  describe('no --ref (reads from filesystem)', () => {
    it('should read manifest from working tree when no ref is provided', async () => {
      const buffer = Buffer.from('test-image-data');
      const manifest = makeManifest([
        {
          storyId: 'components-button--default',
          s3Key: 'baselines/components-button--default.png',
          buffer,
        },
      ]);

      // Write manifest to project root
      writeFileSync(
        join(tempDir, 'vrt-baselines.json'),
        JSON.stringify(manifest),
        'utf-8'
      );

      // Mock S3 to return the correct buffer
      mockReadBaseline.mockResolvedValue(buffer);

      const { restoreBaselines } = await import('../restore.js');
      const summary = await restoreBaselines({
        projectRoot: tempDir,
        cacheDir,
        s3Config,
      });

      expect(summary.total).toBe(1);
      expect(summary.restored).toBe(1);
      expect(summary.skipped).toBe(0);
      expect(summary.missing).toBe(0);
      expect(summary.mismatched).toBe(0);
    });
  });

  describe('with --ref (calls git show)', () => {
    it('should read manifest from git ref when ref is provided', async () => {
      const buffer = Buffer.from('ref-image-data');
      const manifest = makeManifest([
        {
          storyId: 'components-card--primary',
          s3Key: 'baselines/components-card--primary.png',
          buffer,
        },
      ]);

      const { execSync } = await import('node:child_process');
      vi.mocked(execSync).mockReturnValue(JSON.stringify(manifest));

      mockReadBaseline.mockResolvedValue(buffer);

      const { restoreBaselines } = await import('../restore.js');
      const summary = await restoreBaselines({
        ref: 'main',
        projectRoot: tempDir,
        cacheDir,
        s3Config,
      });

      expect(vi.mocked(execSync)).toHaveBeenCalledWith(
        'git show main:vrt-baselines.json',
        { encoding: 'utf-8' }
      );
      expect(summary.total).toBe(1);
      expect(summary.restored).toBe(1);
    });
  });

  describe('cache hit (skips download)', () => {
    it('should skip entries already in cache with correct hash', async () => {
      const buffer = Buffer.from('cached-image-data');
      const manifest = makeManifest([
        {
          storyId: 'components-button--default',
          s3Key: 'baselines/components-button--default.png',
          buffer,
        },
      ]);

      // Write manifest to project root
      writeFileSync(
        join(tempDir, 'vrt-baselines.json'),
        JSON.stringify(manifest),
        'utf-8'
      );

      // Pre-populate cache with correct file
      writeFileSync(join(cacheDir, 'components-button--default.png'), buffer);

      const { restoreBaselines } = await import('../restore.js');
      const summary = await restoreBaselines({
        projectRoot: tempDir,
        cacheDir,
        s3Config,
      });

      expect(summary.skipped).toBe(1);
      expect(summary.restored).toBe(0);
      expect(mockReadBaseline).not.toHaveBeenCalled();
    });
  });

  describe('missing baselines (S3 returns null)', () => {
    it('should report missing baselines when S3 returns null', async () => {
      const buffer = Buffer.from('missing-image-data');
      const manifest = makeManifest([
        {
          storyId: 'components-missing--story',
          s3Key: 'baselines/components-missing--story.png',
          buffer,
        },
      ]);

      // Write manifest to project root
      writeFileSync(
        join(tempDir, 'vrt-baselines.json'),
        JSON.stringify(manifest),
        'utf-8'
      );

      // Mock S3 to return null (not found)
      mockReadBaseline.mockResolvedValue(null);

      const { restoreBaselines } = await import('../restore.js');
      const summary = await restoreBaselines({
        projectRoot: tempDir,
        cacheDir,
        s3Config,
      });

      expect(summary.missing).toBe(1);
      expect(summary.restored).toBe(0);
      expect(summary.total).toBe(1);
    });
  });

  describe('hash mismatches', () => {
    it('should report hash mismatches when downloaded content does not match manifest hash', async () => {
      const originalBuffer = Buffer.from('original-image-data');
      const corruptedBuffer = Buffer.from('corrupted-image-data');
      const manifest = makeManifest([
        {
          storyId: 'components-corrupt--story',
          s3Key: 'baselines/components-corrupt--story.png',
          buffer: originalBuffer,
        },
      ]);

      // Write manifest to project root
      writeFileSync(
        join(tempDir, 'vrt-baselines.json'),
        JSON.stringify(manifest),
        'utf-8'
      );

      // Mock S3 to return corrupted buffer (different from what manifest expects)
      mockReadBaseline.mockResolvedValue(corruptedBuffer);

      const { restoreBaselines } = await import('../restore.js');
      const summary = await restoreBaselines({
        projectRoot: tempDir,
        cacheDir,
        s3Config,
      });

      expect(summary.mismatched).toBe(1);
      expect(summary.restored).toBe(0);
      expect(summary.total).toBe(1);
    });
  });
});
