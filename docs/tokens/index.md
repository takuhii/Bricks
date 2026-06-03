# Design Tokens

Design tokens are the single source of truth for all visual values in Bricks.

## What Are Tokens?

Tokens are named design decisions — colours, spacing, typography, shadows, etc. — stored as JSON and compiled to multiple formats:

| Format | File | Usage |
|--------|------|-------|
| SCSS | `@takuhii/bricks-tokens/scss` | Component styles (`$token-color-primary`) |
| CSS | `@takuhii/bricks-tokens/css` | Custom properties (`--token-color-primary`) |
| TypeScript | `@takuhii/bricks-tokens` | Runtime access (`tokens.colorPrimary`) |

## Using Tokens

### In SCSS (component internals)

```scss
@import '@takuhii/bricks-tokens/scss';

.my-element {
  color: $token-color-primary;
  padding: $token-space-4;
  border-radius: $token-radius-md;
}
```

### In CSS (consumer apps)

```css
@import '@takuhii/bricks-tokens/css';

.my-element {
  color: var(--token-color-primary);
  padding: var(--token-space-4);
}
```

### In TypeScript

```ts
import { tokens } from '@takuhii/bricks-tokens';

console.log(tokens.colorPrimary); // '#004e9b'
```

## Token Categories

- [Colours](/tokens/colours) — brand, semantic, neutral, and utility colours
- [Spacing](/tokens/spacing) — consistent spacing scale (0–8)
- [Typography](/tokens/typography) — font families, sizes, weights, line heights

## Modifying Tokens

Token source files live in `packages/tokens/src/`. After editing, rebuild:

```bash
yarn workspace @takuhii/bricks-tokens build
```

This regenerates all output formats via Style Dictionary v5.
