# Theming

Bricks supports multiple brand themes via CSS custom properties.

## How It Works

Components reference CSS variables (e.g. `var(--token-color-primary)`) rather than hardcoded values. Swapping the theme means overriding these variables at the root level.

## Using WThemeProvider

Wrap your app (or a section) in `WThemeProvider` to apply a theme:

```vue
<script setup>
import { WThemeProvider, WButton } from '@takuhii/bricks-core';
import { defaultTheme } from '@takuhii/bricks-brand';
</script>

<template>
  <WThemeProvider :theme="defaultTheme">
    <WButton variant="primary">Bricks Branded</WButton>
  </WThemeProvider>
</template>
```

## Available Themes

| Theme | Package | Description |
|-------|---------|-------------|
| `defaultTheme` | `@takuhii/bricks-brand` | Standard Bricks branding |
| `solarTheme` | `@takuhii/bricks-brand` | Solar sub-brand |

## Creating a Custom Theme

A theme is an object mapping token names to CSS values:

```ts
import type { BrandTheme } from '@takuhii/bricks-core';

const myTheme: BrandTheme = {
  'color-primary': '#1a73e8',
  'color-primary-hover': '#1557b0',
  'color-primary-active': '#0d47a1',
  // ... other token overrides
};
```

Pass it to `WThemeProvider` and all child components will use your values.

## Token Reference

See [Design Tokens](/tokens/) for the full list of available token variables.
