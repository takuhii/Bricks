# @takuhii/bricks-brand

## 2.4.2

### Patch Changes

- Updated dependencies [686f040]
  - @takuhii/bricks-core@2.4.2

## 2.4.1

### Patch Changes

- Updated dependencies [b5d1a23]
  - @takuhii/bricks-core@2.4.1

## 2.4.0

### Minor Changes

- cee8a37: DX improvements and build modernisation

  **Breaking changes:**
  - `@takuhii/bricks-tokens` externalized from core build — consumers need it as a dependency (installed transitively via `@takuhii/bricks-core`)
  - `imageAlt` prop renamed to `alt` on WContentPanel and WPromoItem
  - `imageAlt` removed from `MegaNavFeatured` interface (decorative image, uses `alt=""`)
  - `@iconify/vue` externalized from core build

  **Improvements:**
  - Sourcemaps included in library build
  - `moduleResolution` upgraded to `"Bundler"`
  - `@vue/test-utils` upgraded to stable 2.4.6
  - `useId()` replaces `Math.random()` in WQuantitySelector
  - Email validation uses native `checkValidity()` in WNewsletter
  - ESLint upgraded to `flat/recommended` with `eslint-plugin-import-x`
  - Turbo tasks have `inputs` and `globalDependencies` for better caching
  - VitePress documentation site added (`yarn docs`)
  - Secret detection, lint job, and a11y enforcement added to CI
  - Coverage thresholds raised (89/87/88/91%)
  - `verbatimModuleSyntax` enabled
  - knip configured for dead code detection

### Patch Changes

- Updated dependencies [cee8a37]
  - @takuhii/bricks-core@2.4.0

## 2.3.0

### Minor Changes

- 38e5fb3: DX improvements and build modernisation

  **Breaking changes:**
  - Build output switched to `preserveModules` with per-component CSS injection (ES-only, CJS dropped)
  - `@takuhii/bricks-tokens` externalized — consumers importing tokens directly no longer get duplicated code
  - `imageAlt` prop renamed to `alt` on WContentPanel and WPromoItem
  - `imageAlt` removed from `MegaNavFeatured` interface (image is decorative, uses `alt=""`)
  - `@iconify/vue` externalized — must be installed as a dependency by consumers

  **Improvements:**
  - Sourcemaps included in library build
  - `moduleResolution` upgraded to `"Bundler"`
  - `@vue/test-utils` upgraded to stable 2.4.6
  - `useId()` replaces `Math.random()` in WQuantitySelector
  - Email validation uses native `checkValidity()` instead of regex in WNewsletter
  - ESLint upgraded to `flat/recommended` with `eslint-plugin-import-x` for import ordering
  - Turbo tasks now have `inputs` and `globalDependencies` for better caching
  - VitePress documentation site added
  - Secret detection, lint job, and a11y enforcement added to CI
  - Coverage thresholds raised (89/87/88/91%)

### Patch Changes

- Updated dependencies [38e5fb3]
  - @takuhii/bricks-core@2.3.0

## 2.2.0

### Minor Changes

- 9368a8d: Switch to preserveModules build output with per-component CSS injection
  - Build output now emits individual ES modules per component instead of a single bundle
  - Added `vite-plugin-lib-inject-css` for automatic per-component CSS co-location
  - Consumers importing individual components get proper tree-shaking for both JS and CSS
  - Dropped CJS output (ES-only, aligns with `"type": "module"`)
  - Added `sideEffects: ["**/*.css"]` to package.json for bundler optimisation
  - CSS entrypoint changed from `bricks-core.css` to `style.css` (exports map `./styles` still works)
  - `@iconify/vue` is now externalised rather than bundled

### Patch Changes

- Updated dependencies [9368a8d]
  - @takuhii/bricks-core@2.2.0

## 2.1.1

### Patch Changes

- 57fa810: Added PlayWright
- Updated dependencies [57fa810]
  - @takuhii/bricks-core@2.1.1

## 2.1.0

### Minor Changes

- b178e52: Add Style Dictionary token package (`@takuhii/bricks-tokens`)
  - New `packages/tokens` package compiles W3C DTCG-format JSON token sources into SCSS variables, CSS custom properties, and TypeScript constants via Style Dictionary v5
  - Brand-swappable tokens emit `var()` references with fallbacks for runtime theming
  - `packages/core` now imports generated SCSS from `@takuhii/bricks-tokens/scss` instead of hand-written `_tokens.scss`
  - Component-level tokens extracted to `_component-tokens.scss` partial
  - Full test coverage: property-based tests, schema validation, completeness checks, and build integration tests

### Patch Changes

- Updated dependencies [b178e52]
  - @takuhii/bricks-core@2.1.0

## 2.0.0

### Major Changes

- 0f04847: ## Monorepo restructure

  Bricks is now a Yarn 4 workspace monorepo with two packages:
  - **`@takuhii/bricks-core`** — debranded component library (71 components, composables, styles, types)
  - **`@takuhii/bricks-brand`** — Bricks brand layer (themes, data defaults, assets) that re-exports everything from core

  ### What's new
  - Turborepo for cached, dependency-aware builds
  - `@takuhii/bricks-core` available as a standalone debranded package
  - `BrandTheme` type exported from core — bring your own theme without the brand package
  - `WThemeProvider` default changed from `defaultTheme` to a generic theme (pass `defaultTheme` explicitly for Bricks branding)

  ### Breaking changes
  - `WThemeProvider` no longer defaults to default blue — consumers should pass `:theme="defaultTheme"` if they rely on the default
  - Internal import paths changed (`src/` → `packages/core/src/`) — no effect on consumers importing from `@takuhii/bricks-brand`

  ### No action required for most consumers

  If you import from `@takuhii/bricks-brand`, everything continues to work unchanged. The brand package re-exports all components, composables, types, themes, and data from core.

### Patch Changes

- Updated dependencies [0f04847]
  - @takuhii/bricks-core@2.0.0
