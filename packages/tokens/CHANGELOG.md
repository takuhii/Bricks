# @takuhii/bricks-tokens

## 2.1.2

### Patch Changes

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

## 2.1.1

### Patch Changes

- 57fa810: Added PlayWright

## 2.1.0

### Minor Changes

- b178e52: Add Style Dictionary token package (`@takuhii/bricks-tokens`)
  - New `packages/tokens` package compiles W3C DTCG-format JSON token sources into SCSS variables, CSS custom properties, and TypeScript constants via Style Dictionary v5
  - Brand-swappable tokens emit `var()` references with fallbacks for runtime theming
  - `packages/core` now imports generated SCSS from `@takuhii/bricks-tokens/scss` instead of hand-written `_tokens.scss`
  - Component-level tokens extracted to `_component-tokens.scss` partial
  - Full test coverage: property-based tests, schema validation, completeness checks, and build integration tests
