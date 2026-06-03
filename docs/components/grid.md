# WGrid

A responsive CSS grid container that provides a consistent column layout across breakpoints.

## Usage

```vue
<script setup>
import { WGrid, WGridItem } from '@takuhii/bricks-core';
</script>

<template>
  <WGrid columns="3" gap="4">
    <WGridItem>Column 1</WGridItem>
    <WGridItem>Column 2</WGridItem>
    <WGridItem>Column 3</WGridItem>
  </WGrid>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `number \| string` | `12` | Number of grid columns |
| `gap` | `string` | `'4'` | Gap between items (token scale) |
| `rowGap` | `string` | — | Override row gap separately |
| `alignItems` | `string` | — | CSS align-items |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Grid items (typically `WGridItem` components) |

## Storybook

[View interactive examples →](https://localhost:6006/?path=/docs/components-grid--docs)
