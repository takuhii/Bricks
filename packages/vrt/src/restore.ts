import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { ManifestManager } from './manifest-manager.js';
import { S3BaselineStore } from './s3-baseline-store.js';
import type { Manifest, S3StorageConfig } from './types.js';

export interface RestoreOptions {
  /** Git ref to read manifest from (e.g. 'main', 'HEAD~1', a commit SHA) */
  ref?: string;
  /** Project root directory (where vrt-baselines.json lives) */
  projectRoot: string;
  /** Local cache directory for baseline images */
  cacheDir: string;
  /** S3 storage configuration */
  s3Config: S3StorageConfig;
}

export interface RestoreSummary {
  /** Successfully downloaded and verified */
  restored: number;
  /** Already in cache with correct hash */
  skipped: number;
  /** Not found in S3 */
  missing: number;
  /** Downloaded but hash didn't match */
  mismatched: number;
  /** Total entries in manifest */
  total: number;
}

/**
 * Compute SHA256 hex digest of a buffer.
 */
function computeHash(buffer: Buffer): string {
  return createHash('sha256').update(buffer).digest('hex');
}

/**
 * Get the local cache file path for a given story ID.
 */
function getCachePath(cacheDir: string, storyId: string): string {
  return join(cacheDir, `${storyId}.png`);
}

/**
 * Restore baselines from S3 based on the manifest file.
 *
 * Reads the manifest (from working tree or a git ref), then for each entry:
 * - Checks if the local cache already has the correct file (skip if hash matches)
 * - Downloads from S3 if cache miss
 * - Verifies downloaded content hash matches manifest
 * - Writes verified content to local cache
 */
export async function restoreBaselines(
  options: RestoreOptions
): Promise<RestoreSummary> {
  const { ref, projectRoot, cacheDir, s3Config } = options;

  const manifestManager = new ManifestManager(projectRoot);
  const s3Store = new S3BaselineStore(s3Config);

  // 1. Read manifest from ref or working tree
  let manifest: Manifest;
  try {
    if (ref) {
      manifest = await manifestManager.readFromRef(ref);
    } else {
      manifest = manifestManager.read();
    }
  } catch (error: unknown) {
    if (ref) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`❌ Could not read manifest from ref '${ref}': ${message}`);
    } else {
      console.error(
        '❌ No vrt-baselines.json found. Run with --update-baselines first.'
      );
    }
    throw error;
  }

  // Ensure cache directory exists
  if (!existsSync(cacheDir)) {
    mkdirSync(cacheDir, { recursive: true });
  }

  const entries = Object.values(manifest.baselines);
  const summary: RestoreSummary = {
    restored: 0,
    skipped: 0,
    missing: 0,
    mismatched: 0,
    total: entries.length,
  };

  // 2. Process each manifest entry
  for (const entry of entries) {
    const cachePath = getCachePath(cacheDir, entry.storyId);

    // Check local cache hash
    if (existsSync(cachePath)) {
      const cachedBuffer = readFileSync(cachePath);
      const cachedHash = computeHash(cachedBuffer);
      if (cachedHash === entry.contentHash) {
        summary.skipped++;
        continue;
      }
    }

    // Cache miss or hash mismatch — download from S3
    const buffer = await s3Store.readBaseline(entry.storyId);

    if (buffer === null) {
      // S3 404 — baseline missing
      console.warn(`⚠️ Missing from S3: ${entry.storyId}`);
      summary.missing++;
      continue;
    }

    // Verify downloaded buffer hash
    const downloadedHash = computeHash(buffer);
    if (downloadedHash !== entry.contentHash) {
      console.warn(
        `⚠️ Hash mismatch for ${entry.storyId}: expected ${entry.contentHash}, got ${downloadedHash}`
      );
      summary.mismatched++;
      continue;
    }

    // Hash matches — write to local cache
    const dir = dirname(cachePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(cachePath, buffer);
    summary.restored++;
  }

  // 3. Print formatted summary
  printSummary(summary);

  return summary;
}

/**
 * Print a formatted restore summary to the console.
 */
function printSummary(summary: RestoreSummary): void {
  console.log('\n📋 Restore Summary:');
  console.log(`   Total entries:  ${summary.total}`);
  console.log(`   ✅ Restored:    ${summary.restored}`);
  console.log(`   ⏭️  Skipped:     ${summary.skipped}`);
  console.log(`   ⚠️  Missing:     ${summary.missing}`);
  console.log(`   ❌ Mismatched:  ${summary.mismatched}`);
}
