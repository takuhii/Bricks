# WProductGrid

Responsive product listing grid with loading states and empty state. Designed to contain `WProductCard` instances.

## Usage

```vue
<script setup>
import { WProductGrid, WProductCard } from '@takuhii/bricks-core';

const products = ref([]);
const loading = ref(true);

onMounted(async () => {
  products.value = await fetchProducts();
  loading.value = false;
});
</script>

<template>
  <WProductGrid
    title="Paint & Decorating"
    :subtitle="`${products.length} products`"
    :loading="loading"
    :empty="!loading && products.length === 0"
  >
    <WProductCard
      v-for="product in products"
      :key="product.id"
      v-bind="product"
      @addToBasket="handleAdd(product)"
    />
    <template #footer>
      <WButton variant="outline" @click="loadMore">Load more</WButton>
    </template>
  </WProductGrid>
</template>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `title` | `string` | — | Section heading |
| `subtitle` | `string` | — | Subtitle / result count |
| `ariaLabel` | `string` | `'Product listing'` | Accessible label for the grid region |
| `variant` | `'default' \| 'compact' \| 'comfortable'` | `'default'` | Visual density |
| `columns` | `number \| string` | — | Fixed column count or CSS grid-template-columns |
| `minColumnWidth` | `string` | `'260px'` | Minimum column width for auto-fill |
| `gap` | `string` | — | Gap between items (overrides variant default) |
| `loading` | `boolean` | `false` | Show skeleton loading state |
| `skeletonCount` | `number` | `8` | Number of skeleton placeholders |
| `empty` | `boolean` | `false` | Show empty state |
| `emptyText` | `string` | `'No products found'` | Empty state message |

## Slots

| Slot | Description |
|------|-------------|
| `default` | Product cards |
| `header` | Override the entire header (replaces title/subtitle) |
| `toolbar` | Toolbar content (sort dropdown, view toggle, filters) |
| `empty` | Custom empty state content |
| `footer` | Footer content (pagination, load more button) |

## Accessibility

- Uses `<section>` with `aria-label` for landmark navigation
- Sets `aria-busy="true"` during loading
- Loading skeleton has `role="status"` and descriptive `aria-label`
- Skeleton items are `aria-hidden="true"`

## Storybook

[View interactive examples →](http://localhost:6006/?path=/docs/components-productgrid--docs)
