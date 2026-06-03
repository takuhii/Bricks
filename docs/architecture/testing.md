# Testing Strategy

## Test Types

| Type | Tool | Location | Purpose |
|------|------|----------|---------|
| Unit | Vitest + jsdom | `tests/*.test.ts` | Component logic, props, emits, slots |
| Interaction | Vitest + Playwright | `stories/*.stories.ts` | Storybook play functions |
| Visual Regression | Custom VRT + Playwright | `@takuhii/bricks-vrt` | Screenshot comparison |
| Property-based | fast-check | `packages/*/src/*.test.ts` | Token and utility invariants |

## Unit Tests

Run with:
```bash
yarn test              # single run
yarn test:watch        # watch mode
yarn test:coverage     # with coverage report
```

Tests live in `tests/` at the monorepo root. Each component has a corresponding `{ComponentName}.test.ts` file.

### Coverage Thresholds

| Metric | Threshold |
|--------|-----------|
| Statements | 89% |
| Branches | 87% |
| Functions | 88% |
| Lines | 91% |

## Storybook Interaction Tests

Stories with `play` functions are executed as browser tests via `@storybook/addon-vitest`:

```bash
yarn test:browser
```

These run in a real Chromium browser via Playwright.

## Visual Regression Testing

Custom-built VRT tool (`@takuhii/bricks-vrt`) that:
1. Discovers all Storybook stories
2. Captures screenshots via Playwright in Docker
3. Compares against baselines stored in S3
4. Generates HTML diff reports

```bash
yarn vrt                           # compare against baselines
yarn vrt --update-baselines        # update baselines in S3
yarn vrt --filter Button,Card      # test specific components
```

Baselines are stored in S3 (`bricks-vrt-baselines`), not git. The threshold is 2% pixel difference.

## VRT Baseline Manifest & Restore

The VRT system uses a git-tracked manifest file (`vrt-baselines.json`) to record the S3 key and SHA256 content hash of every baseline image. This provides:

- **Verifiable history** — the manifest at any git ref tells you exactly what baselines existed at that point
- **Integrity checking** — content hashes detect corruption or tampering
- **Restore capability** — re-download baselines from S3 matching any historical state

### Manifest Generation

The manifest is automatically regenerated when running with `--update-baselines` and S3 is configured:

```bash
pnpm vrt --update-baselines
# → Writes baselines to S3
# → Regenerates vrt-baselines.json
# → Commit this file with your changes
```

### Restoring Baselines

Use `vrt:restore` to download baselines from S3 matching the manifest:

```bash
pnpm vrt:restore                    # restore from current working tree manifest
pnpm vrt:restore --ref main         # restore from manifest at a git ref
pnpm vrt:restore --ref abc123       # restore from a specific commit
```

The restore command:
1. Reads the manifest (from working tree or git ref)
2. Checks local cache for each entry — skips if hash matches
3. Downloads missing/stale baselines from S3
4. Verifies downloaded content against the manifest hash
5. Reports a summary of restored, skipped, missing, and mismatched entries

### Manifest File Format

```json
{
  "version": 1,
  "generatedAt": "2025-01-15T10:30:00.000Z",
  "baselines": {
    "components-button--default": {
      "storyId": "components-button--default",
      "s3Key": "baselines/components-button--default.png",
      "contentHash": "a1b2c3d4...64 hex chars (SHA256)"
    }
  }
}
```

## CI Integration

- **MRs:** `test:changed` runs only tests matching changed components
- **Main:** `test:full` runs the complete suite with coverage
- **MRs:** `vrt` compares screenshots (manual `vrt:update-baselines` to refresh)
