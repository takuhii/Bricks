# @takuhii/bricks-tailwind

## 0.3.1

### Patch Changes

- 83bfc71: Add publishConfig to all packages to ensure they publish to the GitLab registry.

## 0.3.0

### Minor Changes

- 88269cb: Bump @takuhii/bricks-tailwind to 1.1.0. Publish @takuhii/bricks-nuxt to GitLab registry (fixes publishConfig from previous failed release).

## 0.2.1

### Patch Changes

- Updated dependencies [cee8a37]
  - @takuhii/bricks-tokens@2.1.2

## 0.2.0

### Minor Changes

- 2ec0d1c: Initial release of the Tailwind CSS v4 preset backed by Bricks design tokens.

  Consumers can now use utility classes (`bg-primary`, `p-4`, `rounded-md`, etc.) that are automatically backed by `@takuhii/bricks-tokens` CSS custom properties. Brand theming works out of the box via CSS variable overrides.
