import { mkdtempSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { ManifestManager } from '../manifest-manager.js';

vi.mock('node:child_process', () => ({
  execSync: vi.fn(),
}));

describe('ManifestManager', () => {
  let tempDir: string;
  let manager: ManifestManager;

  beforeEach(() => {
    tempDir = mkdtempSync(join(tmpdir(), 'vrt-test-'));
    manager = new ManifestManager(tempDir);
  });

  afterEach(() => {
    rmSync(tempDir, { recursive: true, force: true });
    vi.restoreAllMocks();
  });

  const validManifest = {
    version: 1 as const,
    generatedAt: '2025-01-15T10:30:00.000Z',
    baselines: {
      'components-button--default': {
        storyId: 'components-button--default',
        s3Key: 'baselines/components-button--default.png',
        contentHash: 'a'.repeat(64),
      },
    },
  };

  describe('parse()', () => {
    it('should parse valid manifest JSON and return a Manifest object', () => {
      const json = JSON.stringify(validManifest);
      const result = manager.parse(json);

      expect(result.version).toBe(1);
      expect(result.generatedAt).toBe('2025-01-15T10:30:00.000Z');
      expect(result.baselines['components-button--default']).toEqual({
        storyId: 'components-button--default',
        s3Key: 'baselines/components-button--default.png',
        contentHash: 'a'.repeat(64),
      });
    });

    it('should throw on missing version field', () => {
      const json = JSON.stringify({
        generatedAt: '2025-01-15T10:30:00.000Z',
        baselines: {},
      });

      expect(() => manager.parse(json)).toThrow(
        'Unsupported manifest version undefined. Expected version 1.'
      );
    });

    it('should throw on unsupported version (e.g. version 2)', () => {
      const json = JSON.stringify({
        version: 2,
        generatedAt: '2025-01-15T10:30:00.000Z',
        baselines: {},
      });

      expect(() => manager.parse(json)).toThrow(
        'Unsupported manifest version 2. Expected version 1.'
      );
    });

    it('should throw a SyntaxError on invalid JSON', () => {
      expect(() => manager.parse('not valid json {')).toThrow(SyntaxError);
    });
  });

  describe('write()', () => {
    it('should write serialized manifest to {projectRoot}/vrt-baselines.json', () => {
      manager.write(validManifest);

      const filePath = join(tempDir, 'vrt-baselines.json');
      const content = readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(content);

      expect(parsed.version).toBe(1);
      expect(parsed.generatedAt).toBe('2025-01-15T10:30:00.000Z');
      expect(content.endsWith('\n')).toBe(true);
      // Verify 2-space indentation
      expect(content).toContain('  "');
    });
  });

  describe('read()', () => {
    it('should read and parse the manifest from {projectRoot}/vrt-baselines.json', () => {
      const filePath = join(tempDir, 'vrt-baselines.json');
      writeFileSync(filePath, JSON.stringify(validManifest), 'utf-8');

      const result = manager.read();

      expect(result.version).toBe(1);
      expect(result.generatedAt).toBe('2025-01-15T10:30:00.000Z');
      expect(result.baselines['components-button--default']!.storyId).toBe(
        'components-button--default'
      );
    });
  });

  describe('readFromRef()', () => {
    it('should parse manifest from git ref when execSync returns valid JSON', async () => {
      const { execSync } = await import('node:child_process');
      const mockedExecSync = vi.mocked(execSync);
      mockedExecSync.mockReturnValue(JSON.stringify(validManifest));

      const result = await manager.readFromRef('main');

      expect(mockedExecSync).toHaveBeenCalledWith(
        'git show main:vrt-baselines.json',
        { encoding: 'utf-8' }
      );
      expect(result.version).toBe(1);
      expect(result.baselines['components-button--default']!.storyId).toBe(
        'components-button--default'
      );
    });

    it('should throw when execSync throws on invalid ref', async () => {
      const { execSync } = await import('node:child_process');
      const mockedExecSync = vi.mocked(execSync);
      mockedExecSync.mockImplementation(() => {
        throw new Error(
          "fatal: path 'vrt-baselines.json' does not exist in 'invalid-ref'"
        );
      });

      await expect(manager.readFromRef('invalid-ref')).rejects.toThrow(
        "fatal: path 'vrt-baselines.json' does not exist in 'invalid-ref'"
      );
    });
  });
});
