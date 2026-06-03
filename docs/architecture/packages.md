# Package Structure

## Workspace Layout

```
bricks/
├── packages/
│   ├── core/          # @takuhii/bricks-core — debranded components
│   ├── brand/        # @takuhii/bricks-brand — branded layer
│   ├── tokens/        # @takuhii/bricks-tokens — design tokens
│   ├── tailwind/      # @takuhii/bricks-tailwind — Tailwind preset
│   └── vrt/           # @takuhii/bricks-vrt — visual regression testing (private)
├── tools/
│   └── figma-plugin/  # Figma integration tooling
├── stories/           # Storybook stories
├── tests/             # Unit tests
├── docs/              # This VitePress site
└── scripts/           # Utility scripts
```

## @takuhii/bricks-core

The main component library. Contains 70+ Vue 3 components, composables, SCSS styles, and theme definitions.

**Exports:**
- Components (named exports)
- Vue plugin (default export with `install()`)
- Composables (`useCarousel`, `usePrice`, `useCloudinaryConfig`)
- TypeScript types for all component props

**Build output:** ES modules with `preserveModules` — each component is a separate `.mjs` file with co-located CSS.

## @takuhii/bricks-brand

Thin branded layer that re-exports everything from core plus:
- `defaultTheme` / `solarTheme` — brand theme objects
- Data defaults (footer links, toolbar items, USP items, etc.)

## @takuhii/bricks-tokens

Design tokens compiled from JSON source via Style Dictionary v5:
- `dist/scss/_tokens.scss` — SCSS variables
- `dist/css/tokens.css` — CSS custom properties
- `dist/ts/tokens.ts` — TypeScript constants

## @takuhii/bricks-tailwind

Tailwind CSS v4 theme preset. Maps token CSS variables to Tailwind's `@theme` system so consumers get utility classes like `bg-primary`, `p-4`, `rounded-md`.

## @takuhii/bricks-vrt (private)

Custom visual regression testing tool:
- Discovers Storybook stories
- Captures screenshots via Playwright
- Compares against S3-stored baselines using pixelmatch
- Generates HTML diff reports
