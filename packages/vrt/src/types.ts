/**
 * Core TypeScript interfaces and types for the VRT (Visual Regression Testing) system.
 */

// --- VRT Runner ---

export interface VRTRunnerOptions {
  /** Component names or story file paths to test */
  filter?: string[];
  /** Replace baselines with current screenshots */
  updateBaselines?: boolean;
  /** Force full suite regardless of change detection */
  fullSuite?: boolean;
  /** Custom viewport override */
  viewport?: { width: number; height: number };
  /** Storybook URL if already running */
  storybookUrl?: string;
}

export interface VRTResult {
  stories: StoryResult[];
  duration: number;
  passed: number;
  failed: number;
  newBaselines: number;
}

export interface StoryResult {
  storyId: string;
  title: string;
  status: 'passed' | 'failed' | 'new-baseline' | 'error';
  diffPercentage?: number;
  threshold: number;
  error?: string;
  screenshotPath: string;
  baselinePath: string;
  diffPath?: string;
}

// --- Story Discovery ---

export interface StoryEntry {
  id: string;
  title: string;
  name: string;
  importPath: string;
  tags: string[];
}

// --- Screenshot Capture ---

export interface CaptureOptions {
  storybookUrl: string;
  storyId: string;
  viewport: { width: number; height: number };
  timeout: number;
  networkIdleTimeout: number;
}

export interface CaptureResult {
  buffer: Buffer;
  viewport: { width: number; height: number };
}

// --- Diff Comparator ---

export interface CompareOptions {
  /** Percentage of total pixels (0.0 - 50.0) */
  threshold: number;
}

export interface CompareResult {
  match: boolean;
  diffPercentage: number;
  diffBuffer?: Buffer;
  totalPixels: number;
  diffPixels: number;
}

// --- Configuration ---

export interface VRTConfig {
  /** Base directory for baseline screenshots (default: '__screenshots__') */
  baselineDir: string;
  /** Default viewport (default: { width: 1280, height: 720 }) */
  viewport: { width: number; height: number };
  /** Default diff threshold as percentage (default: 0.1) */
  threshold: number;
  /** Storybook dev server command (default: 'yarn storybook') */
  storybookCommand: string;
  /** Storybook URL (default: 'http://localhost:6006') */
  storybookUrl: string;
  /** Server startup timeout in ms (default: 60000) */
  serverTimeout: number;
  /** Per-story render timeout in ms (default: 30000) */
  renderTimeout: number;
  /** Network idle timeout in ms (default: 500) */
  networkIdleTimeout: number;
  /** Docker image for cross-platform consistency */
  dockerImage: string;
  /** Paths that trigger full suite when changed */
  sharedDependencyPaths: string[];
  /** Per-story overrides */
  stories?: Record<string, StoryOverrides>;
  /** S3 storage configuration. When set, baselines are stored in S3 instead of git. */
  s3?: S3StorageConfig;
}

/** Configuration for S3-backed baseline storage */
export interface S3StorageConfig {
  /** S3 bucket name */
  bucket: string;
  /** Key prefix for baseline images (default: 'vrt-baselines/') */
  prefix?: string;
  /** AWS region (default: from AWS_REGION env var or 'eu-west-1') */
  region?: string;
  /** Local cache directory for downloaded baselines (default: '.vrt-cache/') */
  cacheDir?: string;
}

export interface StoryOverrides {
  /** Custom threshold for this story (0.0 - 50.0) */
  threshold?: number;
  /** Custom viewport for this story */
  viewport?: { width: number; height: number };
  /** Skip this story in VRT */
  skip?: boolean;
}

// --- Change Detection ---

export interface ChangeDetectionResult {
  mode: 'selective' | 'full';
  components: string[];
  reason: string;
}

// --- Reporter ---

export interface ReporterOptions {
  outputDir: string;
  results: StoryResult[];
  duration: number;
}

// --- Manifest ---

/** A single baseline entry in the manifest file */
export interface ManifestEntry {
  /** The story ID this baseline belongs to */
  storyId: string;
  /** The S3 object key for this baseline image */
  s3Key: string;
  /** SHA256 hex digest (64 lowercase hex chars) of the image content */
  contentHash: string;
}

/** The manifest file structure tracking all VRT baselines */
export interface Manifest {
  /** Manifest schema version — always 1 */
  version: 1;
  /** ISO 8601 timestamp of when the manifest was generated */
  generatedAt: string;
  /** Baseline entries keyed by storyId, sorted alphabetically */
  baselines: Record<string, ManifestEntry>;
}
