import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import type { S3StorageConfig } from './types.js';

/**
 * S3-backed baseline store with local filesystem cache.
 *
 * Workflow:
 * - readBaseline: check local cache → if miss, download from S3 → cache locally
 * - writeBaseline: upload to S3 + write to local cache
 * - hasBaseline: check S3 via HeadObject (with local cache shortcut)
 *
 * Credentials are resolved via the standard AWS SDK credential chain:
 * env vars (AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY), IAM role, SSO, etc.
 */
export class S3BaselineStore {
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly prefix: string;
  private readonly cacheDir: string;

  constructor(config: S3StorageConfig) {
    this.bucket = config.bucket;
    this.prefix = config.prefix ?? 'vrt-baselines/';
    this.cacheDir = config.cacheDir ?? '.vrt-cache';

    this.client = new S3Client({
      region: config.region ?? process.env.AWS_REGION ?? 'eu-west-1',
    });

    // Ensure cache directory exists
    if (!existsSync(this.cacheDir)) {
      mkdirSync(this.cacheDir, { recursive: true });
    }
  }

  /**
   * Sanitize a story ID into a valid filename using only [a-z0-9-] characters.
   */
  toFilename(storyId: string): string {
    const sanitized = storyId
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '');

    return `${sanitized || 'unnamed'}.png`;
  }

  /**
   * Get the S3 object key for a given story ID.
   */
  getS3Key(storyId: string): string {
    return `${this.prefix}${this.toFilename(storyId)}`;
  }

  /**
   * Get the local cache path for a given story ID.
   */
  getBaselinePath(storyId: string): string {
    return join(this.cacheDir, this.toFilename(storyId));
  }

  /**
   * Check whether a baseline exists in S3 (with local cache shortcut).
   */
  async hasBaseline(storyId: string): Promise<boolean> {
    // Check local cache first
    if (existsSync(this.getBaselinePath(storyId))) {
      return true;
    }

    try {
      await this.client.send(
        new HeadObjectCommand({
          Bucket: this.bucket,
          Key: this.getS3Key(storyId),
        })
      );
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Read a baseline image. Downloads from S3 if not in local cache.
   * Returns null if the baseline does not exist.
   */
  async readBaseline(storyId: string): Promise<Buffer | null> {
    const cachePath = this.getBaselinePath(storyId);

    // Check local cache first
    if (existsSync(cachePath)) {
      return readFileSync(cachePath);
    }

    // Download from S3
    try {
      const response = await this.client.send(
        new GetObjectCommand({
          Bucket: this.bucket,
          Key: this.getS3Key(storyId),
        })
      );

      if (!response.Body) return null;

      const bytes = await response.Body.transformToByteArray();
      const buffer = Buffer.from(bytes);

      // Cache locally
      const dir = dirname(cachePath);
      if (!existsSync(dir)) {
        mkdirSync(dir, { recursive: true });
      }
      writeFileSync(cachePath, buffer);

      return buffer;
    } catch (error: any) {
      if (
        error.name === 'NoSuchKey' ||
        error.$metadata?.httpStatusCode === 404
      ) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Write a baseline image to S3 and local cache.
   */
  async writeBaseline(storyId: string, buffer: Buffer): Promise<void> {
    // Upload to S3
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: this.getS3Key(storyId),
        Body: buffer,
        ContentType: 'image/png',
      })
    );

    // Write to local cache
    const cachePath = this.getBaselinePath(storyId);
    const dir = dirname(cachePath);
    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }
    writeFileSync(cachePath, buffer);
  }
}
