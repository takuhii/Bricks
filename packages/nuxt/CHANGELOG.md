# @takuhii/bricks-nuxt

## 1.2.5

### Patch Changes

- 58ba4c1: Fix component import paths to use subfolder structure matching bricks-core dist output (components/WButton/WButton.vue.mjs).

## 1.2.4

### Patch Changes

- 686f040: Publish bricks-core with explicit exports for components/, composables/, and styles/ paths. Publish bricks-nuxt with matching clean import paths.
- Updated dependencies [686f040]
  - @takuhii/bricks-core@2.4.2

## 1.2.3

### Patch Changes

- 0678cbe: Use cleaner import paths via explicit package exports (components/, composables/, styles/) instead of dist/ prefix.

## 1.2.2

### Patch Changes

- 777a93c: Fix component import paths to use flat dist structure (WAccordion.vue.mjs not WAccordion/WAccordion.vue.mjs) matching the published package layout.

## 1.2.1

### Patch Changes

- b33c7bd: Fix createResolver paths in module setup — use ./runtime/ instead of ../runtime/ so paths resolve correctly from the built dist/module.mjs.

## 1.2.0

### Minor Changes

- 4afa441: Verson bump to enabled new packages

## 1.1.2

### Patch Changes

- 83bfc71: Add publishConfig to all packages to ensure they publish to the GitLab registry.

## 1.1.1

### Patch Changes

- 88269cb: Bump @takuhii/bricks-tailwind to 1.1.0. Publish @takuhii/bricks-nuxt to GitLab registry (fixes publishConfig from previous failed release).

## 1.1.0

### Minor Changes

- 432fe2c: Add @takuhii/bricks-nuxt — Nuxt 3 module for zero-config SSR-safe integration of the Bricks design system. Registers all components globally, injects CSS, provides theme variables, and auto-imports composables.
