# Architecture Rules

## Package Boundaries
- `packages/tokens` is the source of truth for all design values. Never hardcode colors, spacing, or typography values in components.
- `packages/core` must not import from `packages/brand` (the brand layer). The dependency flows one way: brand → core → tokens.
- `packages/tailwind` only depends on tokens. It must not import Vue or component code.
- `tools/figma-plugin` is isolated. It depends on tokens for type definitions but runs in Figma's sandbox.

## Component Patterns
- All components use Vue 3 Composition API with `<script setup>`.
- Props use TypeScript interfaces, not runtime prop validation.
- Components are prefixed with `W` (e.g., `WButton.vue`, `WModal.vue`).
- Each component has a corresponding Storybook story and unit test.
- SCSS styling uses `$token-*` variables from `@takuhii/bricks-tokens/scss`.

## Token Usage
- Always reference tokens via SCSS variables (`$token-color-primary`) or CSS custom properties (`var(--token-color-primary)`).
- Brand-swappable values use the CSS var indirection pattern: `var(--brand-primary, #004e9b)`.
- Never use raw hex/rgb values in component styles — always go through the token layer.

## Testing
- Unit tests live in `tests/` at the monorepo root (not inside packages).
- Property-based tests use `fast-check` and live alongside the module they test.
- VRT baselines are in S3, not git. Run `yarn vrt --update-baselines` to refresh.
- Test files follow the pattern `{ComponentName}.test.ts`.

## VRT Baseline Manifest
- `vrt-baselines.json` at the repo root is a git-tracked manifest recording the S3 key and SHA256 content hash of every VRT baseline.
- The manifest is automatically regenerated when running `--update-baselines` with S3 configured. Commit it alongside your code changes.
- To restore baselines from S3 matching the manifest (e.g. after cloning or switching branches), run `pnpm vrt:restore`.
- To restore baselines from a specific git ref: `pnpm vrt:restore --ref <commit-or-branch>`.
- The `ManifestManager` class in `packages/vrt/src/manifest-manager.ts` handles generation, parsing, and hash verification.
- The `restoreBaselines()` function in `packages/vrt/src/restore.ts` implements the restore workflow.
