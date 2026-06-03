# Architecture Overview

Bricks is a Yarn 4 monorepo orchestrated by Turborepo.

## Package Dependency Flow

```
@takuhii/bricks-brand (branded layer)
  └── @takuhii/bricks-core (components)
        └── @takuhii/bricks-tokens (design tokens)

@takuhii/bricks-tailwind (Tailwind preset)
  └── @takuhii/bricks-tokens
```

Dependencies flow one way: `bricks → core → tokens`. The branded package never imports from core's internals — only its public API.

## Packages

| Package | Published | Purpose |
|---------|-----------|---------|
| `@takuhii/bricks-core` | ✅ | 70+ debranded Vue 3 components |
| `@takuhii/bricks-brand` | ✅ | Branded themes and data defaults |
| `@takuhii/bricks-tokens` | ✅ | Design tokens (SCSS, CSS, TypeScript) |
| `@takuhii/bricks-tailwind` | ✅ | Tailwind CSS v4 theme preset |
| `@takuhii/bricks-vrt` | ❌ (private) | Visual regression testing tool |

## Key Design Decisions

- **SCSS over Tailwind internally** — Components ship self-contained CSS. Consumers don't need Tailwind.
- **preserveModules build** — Each component is its own ES module for tree-shaking.
- **CSS custom properties for theming** — Brand-swappable without rebuilding.
- **S3-backed VRT baselines** — Screenshots stored in S3, not git.
- **Changesets for versioning** — Automated release pipeline on merge to main.

## Tools

| Tool | Purpose |
|------|---------|
| Storybook | Interactive component playground and docs |
| VitePress | Architecture docs and guides (this site) |
| Vitest | Unit and interaction testing |
| Playwright | VRT screenshot capture |
| Style Dictionary | Token compilation |
| Plop | Component scaffolding |
