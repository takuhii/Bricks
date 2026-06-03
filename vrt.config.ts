import type { VRTConfig } from './packages/vrt/src/types';

/**
 * VRT Configuration
 *
 * Dual-mode operation:
 * - LOCAL: `yarn vrt` starts Storybook via `storybookCommand`, captures screenshots,
 *   and compares against cached baselines (downloaded from S3 on first run).
 * - CI: Storybook is pre-built (`yarn build:storybook`) and served via http-server.
 *   The `storybookUrl` is used directly — `storybookCommand` is ignored.
 *   Baselines are pulled from S3, compared, and reports are uploaded as artifacts.
 *
 * To update baselines: trigger the `vrt:update-baselines` manual job on an MR pipeline,
 * or run locally with `yarn vrt --update-baselines --full-suite`.
 *
 * Manifest generation:
 * When `--update-baselines` is run with `s3` configured, the runner automatically
 * generates `vrt-baselines.json` at the repo root. This manifest records the S3 key
 * and SHA256 content hash of every baseline. Commit it alongside your changes.
 * Use `pnpm vrt:restore` to re-download baselines matching the manifest.
 */
const config: VRTConfig = {
  baselineDir: '__screenshots__',
  viewport: { width: 1280, height: 720 },
  threshold: 0.05,
  storybookCommand: 'yarn dev',
  storybookUrl: 'http://localhost:6006',
  serverTimeout: 60000,
  renderTimeout: 30000,
  networkIdleTimeout: 500,
  dockerImage: 'mcr.microsoft.com/playwright:v1.60.0-noble',
  sharedDependencyPaths: [
    'packages/tokens/',
    'packages/core/src/styles/',
    'packages/core/src/themes/',
    'packages/core/src/composables/',
  ],
  s3: {
    bucket: process.env.VRT_S3_BUCKET ?? 'bricks-vrt-baselines',
    prefix: 'baselines/',
    region: process.env.AWS_REGION ?? 'eu-west-1',
    cacheDir: '.vrt-cache',
  },
  stories: {
    // Non-deterministic stories — animation/video content renders differently each run
    'components-button--loading': { threshold: 0.5 },
    'components-cloudinary--video': { threshold: 1 },
    'components-cloudinary--video-with-poster': { threshold: 1 },
    'components-iconbutton--states': { threshold: 0.5 },
    // Theme stories change when new themes are added — update baselines after theme changes
    'components-themeprovider--side-by-side': { threshold: 15 },
    'components-themeprovider--theme-switcher': { threshold: 1 },
  },
};

export default config;
