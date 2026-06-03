# Bricks

A comprehensive Vue 3 component library — 71 production-ready components with TypeScript, design tokens, and swappable brand theming.

## Features

- **72+ Components** — forms, navigation, commerce, layout, promotional, and utility
- **Vue 3** with Composition API and TypeScript
- **Monorepo** — core components (`@takuhii/bricks-core`) + brand layer (`@takuhii/bricks-brand`)
- **Swappable brand theming** via `WThemeProvider` (default theme or custom)
- **Design tokens** — SCSS variables backed by CSS custom properties
- **Tree-shakeable** — import only what you need
- **Accessible** — ARIA attributes, keyboard navigation, focus-visible indicators
- **Responsive** — mobile-first with viewport testing
- **Tested** — Vitest unit tests + Storybook interaction tests + Playwright visual regression
- **Turborepo** — fast, cached builds across packages

## Packages

| Package | Name | Description |
|---|---|---|
| `packages/tokens` | `@takuhii/bricks-tokens` | Design tokens compiled via Style Dictionary (SCSS, CSS, TS) |
| `packages/core` | `@takuhii/bricks-core` | Components, composables, styles, types |
| `packages/brand` | `@takuhii/bricks-brand` | Default theme, data defaults, assets + re-exports core |
| `packages/nuxt` | `@takuhii/bricks-nuxt` | Nuxt 3 module — zero-config SSR-safe integration |
| `packages/tailwind` | `@takuhii/bricks-tailwind` | Tailwind CSS v4 theme preset backed by tokens |

```
@takuhii/bricks-brand (packages/brand)
  └── depends on → @takuhii/bricks-core (packages/core)
                      └── depends on → @takuhii/bricks-tokens (packages/tokens)
```

## Installation

```bash
pnpm add @takuhii/bricks-brand
```

### Core only (no default data/theme)

```bash
pnpm add @takuhii/bricks-core
```

## Quick Start

```ts
// Import everything (disables tree-shaking)
import { createApp } from 'vue'
import Bricks from '@takuhii/bricks-brand'
import '@takuhii/bricks-brand/styles'

app.use(Bricks)
```

```ts
// Import individual components (tree-shakeable)
import { WButton, WHeader, WProductCard } from '@takuhii/bricks-brand'
import '@takuhii/bricks-brand/styles'
```

```ts
// Core only — no default themes or data
import { WButton, WHeader, WProductCard } from '@takuhii/bricks-core'
import '@takuhii/bricks-core/styles'
```

### Nuxt 3

```bash
pnpm add @takuhii/bricks-nuxt @takuhii/bricks-core
```

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['@takuhii/bricks-nuxt'],
  bricks: {
    theme: 'default',
  },
})
```

All `W*` components are available globally — no imports needed. SSR works out of the box.

## Page Composition

```vue
<template>
  <WToolbar :items="toolbarItems" />
  <WStickyBanner text="Spring sale now on" href="/sale" />
  <WHeader
    :nav-items="navItems"
    :actions="headerActions"
    :usp-items="uspItems"
    @search="handleSearch"
  />
  <WHomepageHero :columns="4">
    <WProductCard v-for="p in products" :key="p.id" v-bind="p" />
  </WHomepageHero>
  <WContentStrip :columns="3" title="Don't miss">
    <WContentPanel variant="primary" title="50% off kitchens" href="/kitchens" />
    <WContentPanel image="/worktops.jpg" title="10% off worktops" href="/worktops" />
    <WContentPanel image="/bathrooms.jpg" title="15% off bathrooms" href="/bathrooms" />
  </WContentStrip>
  <WFooter :columns="footerColumns" :social-links="socialLinks" copyright="© 2026 Your Company." />
  <WBackToTop />
</template>
```

See Storybook for full component API docs and composition patterns.

## Theming

Wrap any section in `WThemeProvider` to swap brand colours and fonts at runtime:

```vue
<script setup>
import { WThemeProvider } from '@takuhii/bricks-core'
import type { BrandTheme } from '@takuhii/bricks-core'

const customTheme: BrandTheme = {
  colorPrimary: '#1a7f37',
  colorPrimaryDark: '#116329',
  colorPrimaryLight: '#2da44e',
  colorPrimaryActive: '#0d4620',
  colorPrimaryLightBg: '#dafbe1',
  colorPrimaryAlpha10: 'rgba(26, 127, 55, 0.10)',
  colorPrimaryAlpha15: 'rgba(26, 127, 55, 0.15)',
  colorPrimaryAlpha8: 'rgba(26, 127, 55, 0.08)',
  fontHeading: '"Inter", "Helvetica Neue", Arial, sans-serif',
  fontBody: '"Inter", "Helvetica Neue", Arial, sans-serif',
}
</script>

<template>
  <WThemeProvider :theme="customTheme">
    <!-- All child components use your custom theme -->
  </WThemeProvider>
</template>
```

Create custom themes by implementing the `BrandTheme` interface.

## Composables

```ts
import { useCarousel, usePrice, provideCloudinaryConfig } from '@takuhii/bricks-core'
```

- **`useCarousel`** — shared scroll-snap logic (activeIndex, prev/next/goTo, scroll sync)
- **`usePrice`** — price formatting, VAT priority, "From" pricing
- **`provideCloudinaryConfig`** — global Cloudinary settings for all WCloudinary instances

## Data Defaults

```ts
import {
  defaultFooterColumns,
  defaultSocialLinks,
  defaultToolbarItems,
  defaultHeaderActions,
  defaultUSPItems,
} from '@takuhii/bricks-brand'
```

Import and override as needed — sensible defaults for common page shell data. These are only available from `@takuhii/bricks-brand`, not the core.

## Performance

- **Tree-shaking** — use named imports (`import { WButton }`) instead of `app.use(Bricks)`
- **`v-memo`** — add to WProductCard lists for large PLPs: `v-memo="[product.price, product.inStock]"`
- **Lazy images** — all image components default to `loading="lazy"`

## Development

```bash
pnpm dev                # Launch Storybook
pnpm test               # Run unit tests
pnpm turbo type:check   # TypeScript check (both packages)
pnpm turbo lint         # ESLint (both packages)
pnpm turbo build        # Production build (both packages)
pnpm new:component      # Scaffold a new component
pnpm remove:component   # Remove a component and all files
pnpm rename:component   # Rename a component
pnpm new:theme          # Scaffold a new brand theme
```

### Prerequisites

- Node.js 24+
- pnpm 11+
- Copy `.env.example` to `.env` and fill in AWS credentials (needed for VRT)

### Project Structure

```
bricks/
├── packages/
│   ├── tokens/             ← @takuhii/bricks-tokens (design tokens, Style Dictionary)
│   ├── core/               ← @takuhii/bricks-core (components, composables, styles)
│   ├── brand/             ← @takuhii/bricks-brand (default theme, data, assets)
│   └── nuxt/              ← @takuhii/bricks-nuxt (Nuxt 3 module)
├── stories/                ← Storybook stories
├── tests/                  ← Unit tests
├── .storybook/             ← Storybook config
├── turbo.json              ← Task orchestration
└── package.json            ← Workspace root
```

### Pre-commit Hooks

1. **lint-staged** — ESLint fix + Prettier on source files
2. **vue-tsc --noEmit** — full type check

## Contributing

1. Create a feature branch from `main`
2. Make your changes — add tests and stories
3. Run `pnpm changeset` to describe your change
4. Commit, push, and submit a pull request

## Versioning

Uses [Changesets](https://github.com/changesets/changesets). On merge to main, CI automatically:
1. Consumes changeset files and bumps the version
2. Commits, tags, and pushes back to main
3. Builds and publishes packages

After a release, pull main before branching: `git checkout main && git pull`

## License

MIT
