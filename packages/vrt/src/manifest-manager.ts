import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Manifest, ManifestEntry } from './types.js';

const MANIFEST_FILENAME = 'vrt-baselines.json';

/**
 * Manages the VRT baseline manifest file — a git-tracked JSON file that records
 * the S3 key and SHA256 content hash of every baseline image.
 *
 * The manifest acts as the source of truth for what baselines should exist,
 * enabling restore-to-any-ref and integrity verification.
 */
export class ManifestManager {
  private readonly manifestPath: string;

  constructor(projectRoot: string) {
    this.manifestPath = join(projectRoot, MANIFEST_FILENAME);
  }

  /**
   * Compute the SHA256 hex digest of a buffer.
   * Returns a 64-character lowercase hexadecimal string.
   */
  computeHash(buffer: Buffer): string {
    return createHash('sha256').update(buffer).digest('hex');
  }

  /**
   * Generate a manifest from a set of written baselines.
   * Computes content hashes and sorts entries alphabetically by storyId.
   */
  generateManifest(
    entries: Array<{ storyId: string; s3Key: string; buffer: Buffer }>
  ): Manifest {
    const baselines: Record<string, ManifestEntry> = {};

    // Sort entries by storyId for deterministic output
    const sorted = [...entries].sort((a, b) =>
      a.storyId.localeCompare(b.storyId)
    );

    for (const entry of sorted) {
      baselines[entry.storyId] = {
        storyId: entry.storyId,
        s3Key: entry.s3Key,
        contentHash: this.computeHash(entry.buffer),
      };
    }

    return {
      version: 1,
      generatedAt: new Date().toISOString(),
      baselines,
    };
  }

  /**
   * Serialize a Manifest to a deterministic JSON string.
   * Uses 2-space indentation, recursively sorted keys, and a trailing newline.
   */
  serialize(manifest: Manifest): string {
    return JSON.stringify(this.sortKeysDeep(manifest), null, 2) + '\n';
  }

  /**
   * Recursively sort all object keys for deterministic serialization.
   */
  private sortKeysDeep(value: unknown): unknown {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) {
      return value;
    }
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      sorted[key] = this.sortKeysDeep((value as Record<string, unknown>)[key]);
    }
    return sorted;
  }

  /**
   * Parse a JSON string into a Manifest, validating the version field.
   * Throws if the version is not 1.
   */
  parse(json: string): Manifest {
    const parsed = JSON.parse(json);

    if (parsed.version !== 1) {
      throw new Error(
        `Unsupported manifest version ${parsed.version}. Expected version 1.`
      );
    }

    return parsed as Manifest;
  }

  /**
   * Write a manifest to disk at the configured path.
   */
  write(manifest: Manifest): void {
    writeFileSync(this.manifestPath, this.serialize(manifest), 'utf-8');
  }

  /**
   * Read and parse the manifest from disk.
   */
  read(): Manifest {
    const content = readFileSync(this.manifestPath, 'utf-8');
    return this.parse(content);
  }

  /**
   * Read and parse the manifest from a git ref.
   * Uses `git show <ref>:vrt-baselines.json` to retrieve the file content.
   */
  async readFromRef(ref: string): Promise<Manifest> {
    const content = execSync(`git show ${ref}:${MANIFEST_FILENAME}`, {
      encoding: 'utf-8',
    });
    return this.parse(content);
  }

  /**
   * Verify that a buffer's SHA256 hash matches the expected hash.
   */
  verifyHash(buffer: Buffer, expectedHash: string): boolean {
    return this.computeHash(buffer) === expectedHash;
  }
}
