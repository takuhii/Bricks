import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

/**
 * Manages baseline screenshot storage — reading, writing, and filename sanitization.
 */
export class BaselineStore {
  private readonly baselineDir: string;

  constructor(baselineDir: string) {
    this.baselineDir = baselineDir;
  }

  /**
   * Sanitize a story ID into a valid filename using only [a-z0-9-] characters.
   * Appends `.png` extension.
   */
  toFilename(storyId: string): string {
    const sanitized = storyId
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '-') // Replace invalid chars with hyphens
      .replace(/-+/g, '-') // Collapse consecutive hyphens
      .replace(/^-|-$/g, ''); // Trim leading/trailing hyphens

    // Ensure non-empty filename (fallback for edge cases like empty strings)
    const name = sanitized || 'unnamed';

    return `${name}.png`;
  }

  /**
   * Get the full path to a baseline image for a given story ID.
   */
  getBaselinePath(storyId: string): string {
    return join(this.baselineDir, this.toFilename(storyId));
  }

  /**
   * Check whether a baseline exists for the given story ID.
   */
  hasBaseline(storyId: string): boolean {
    return existsSync(this.getBaselinePath(storyId));
  }

  /**
   * Read a baseline image. Returns null if the baseline does not exist.
   */
  readBaseline(storyId: string): Buffer | null {
    const filePath = this.getBaselinePath(storyId);
    if (!existsSync(filePath)) {
      return null;
    }
    return readFileSync(filePath);
  }

  /**
   * Write a baseline image. Auto-creates the baseline directory if needed.
   */
  writeBaseline(storyId: string, buffer: Buffer): void {
    const filePath = this.getBaselinePath(storyId);
    const dir = dirname(filePath);

    if (!existsSync(dir)) {
      mkdirSync(dir, { recursive: true });
    }

    writeFileSync(filePath, buffer);
  }
}
