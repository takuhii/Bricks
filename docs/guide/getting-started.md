# Getting Started

Bricks is a Vue 3 component library built with TypeScript, SCSS, and design tokens.

## Quick Install

```bash
# Install the branded package (includes core)
yarn add @takuhii/bricks-brand

# Or install core only (debranded)
yarn add @takuhii/bricks-core
```

## Usage

```vue
<script setup>
import { WButton, WCard } from '@takuhii/bricks-core';
</script>

<template>
  <WCard variant="elevated">
    <template #header>Welcome</template>
    <p>Get started with Bricks.</p>
    <template #actions>
      <WButton variant="primary">Learn More</WButton>
    </template>
  </WCard>
</template>
```

## Styles

Import the component styles in your app entry:

```ts
import '@takuhii/bricks-core/styles';
```

Or if you're using the tree-shakeable build, styles are automatically injected per component — no manual import needed.

## Tailwind CSS Users

If your app uses Tailwind CSS v4, import the Bricks theme preset:

```css
@import "tailwindcss";
@import "@takuhii/bricks-tailwind/css";
@import "@takuhii/bricks-tokens/css";
```

This gives you utility classes backed by Bricks design tokens (`bg-primary`, `p-4`, `rounded-md`, etc.).

## Next Steps

- Browse components in [Storybook](http://localhost:6006/)
- Read about [theming](/guide/theming)
- Understand the [architecture](/architecture/overview)
