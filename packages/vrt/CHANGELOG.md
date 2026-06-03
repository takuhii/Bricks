# @takuhii/bricks-vrt

## 0.3.0

### Minor Changes

- 428b973: Add VRT baseline resilience: git-tracked manifest file (`vrt-baselines.json`), SHA256 content hash verification, `vrt:restore` command for recovering baselines from S3 at any git ref, and S3 bucket versioning.

## 0.2.1

### Patch Changes

- 1bef617: Add S3-backed baseline storage for visual regression testing.
  - Baselines are now stored in S3 instead of git, keeping the repo free of binary PNGs
  - Local `.vrt-cache/` provides fast reads with automatic S3 download on cache miss
  - New `s3` config option in `vrt.config.ts` (bucket, prefix, region, cacheDir)
  - Falls back to filesystem storage when `s3` is not configured
  - CI jobs added: `vrt:create-bucket` (one-off setup) and `vrt:update-baselines` (manual baseline refresh)
  - Uses TEST AWS credentials in CI via `TEST_AWS_ACCESS_KEY_ID` / `TEST_AWS_SECRET_ACCESS_KEY`

## 0.2.0

### Minor Changes

- e1bbbfc: Add Playwright-based visual regression testing package. Captures screenshots of Storybook stories, compares against git-tracked baselines using pixelmatch, and reports diffs in an HTML report. Includes Docker support for cross-platform consistency, GitLab CI integration with change detection for selective testing, and a CLI (`yarn vrt`) for local use.
