# Dependency Rules

## Core Stack
- **Vue 3** (^3.5.0) — component framework
- **Vite** (^7.x) — build tool
- **TypeScript** (^5.9) — type system
- **Vitest** (^4.x) — test runner
- **Storybook** (^10.x) — component documentation
- **Turborepo** (^2.x) — monorepo orchestration
- **Yarn 4** — package manager (PnP disabled, node_modules mode)

## Key Libraries
- **@iconify/vue** — icon rendering (NOT FontAwesome)
- **Style Dictionary v5** — token compilation
- **fast-check** — property-based testing
- **Playwright** — VRT screenshot capture
- **pixelmatch / pngjs** — image comparison
- **@aws-sdk/client-s3** — VRT baseline storage

## Adding Dependencies
- Check if the functionality already exists in the monorepo before adding a new package.
- Add to the most specific package that needs it (not the root unless it's a dev tool).
- Use exact versions for critical dependencies, ranges for dev tools.
- Document why a dependency was added if it's not obvious.

## Forbidden
- No jQuery, Lodash, or Moment.js — use native APIs.
- No CSS-in-JS libraries (styled-components, emotion) — use SCSS + tokens.
- No FontAwesome — use Iconify.
- No runtime CSS framework in component internals — SCSS only.
