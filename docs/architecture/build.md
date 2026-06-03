# Build Pipeline

## Overview

Builds are orchestrated by Turborepo with topological dependency ordering:

```
tokens → core → brand
tokens → tailwind
```

Run all builds:
```bash
yarn build
```

## Core Package Build

The core package uses Vite in library mode with:

- **`preserveModules: true`** — each component outputs as a separate `.mjs` file
- **`vite-plugin-lib-inject-css`** — CSS is co-located with each component module
- **`cssCodeSplit: true`** — consumers only load CSS for components they import
- **ES-only output** — no CJS or UMD (modern consumers only)
- **Externals:** `vue`, `@iconify/vue`

### Output Structure

```
packages/core/dist/
├── index.mjs                    # Re-exports + Vue plugin
├── components/
│   ├── WButton.vue.mjs          # Component module
│   ├── WButton.vue2.mjs         # CSS injection sidecar
│   ├── WCard.vue.mjs
│   └── ...
├── composables/
│   ├── useCarousel.mjs
│   └── usePrice.mjs
├── styles/
│   ├── reset.css
│   └── styleguide.css
└── types/
    ├── index.d.ts
    └── ...
```

## Tokens Build

Style Dictionary v5 compiles JSON token definitions to three formats:
- SCSS variables (`$token-color-primary`)
- CSS custom properties (`--token-color-primary`)
- TypeScript constants

## Tailwind Build

Simple `tsc` compilation — the package is just TypeScript metadata. The real work is in `theme.css` which maps token CSS vars to Tailwind's `@theme` system.

## Turbo Caching

Tasks define `inputs` for fine-grained cache invalidation:
- `build`: `src/**`, `package.json`, `tsconfig.json`, `vite.config.ts`
- `type:check`: `src/**`, `package.json`, `tsconfig.json`
- `lint`: `src/**`, `package.json`

Global dependencies (`tsconfig.base.json`, `eslint.config.js`, `vitest.config.ts`) invalidate all caches when changed.
