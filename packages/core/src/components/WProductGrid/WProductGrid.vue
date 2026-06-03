<template>
  <section
    class="product-grid"
    :class="[`product-grid--${variant}`]"
    :aria-label="ariaLabel"
    :aria-busy="loading"
    style="display: block"
  >
    <header v-if="title || $slots.header" class="product-grid__header">
      <slot name="header">
        <div class="product-grid__header-text">
          <h2 v-if="title" class="product-grid__title">{{ title }}</h2>
          <p v-if="subtitle" class="product-grid__subtitle">{{ subtitle }}</p>
        </div>
      </slot>
      <div v-if="$slots.toolbar" class="product-grid__toolbar">
        <slot name="toolbar" />
      </div>
    </header>

    <!-- Loading state -->
    <div
      v-if="loading"
      class="product-grid__grid"
      :style="gridStyles"
      role="status"
      aria-label="Loading products"
    >
      <div
        v-for="n in skeletonCount"
        :key="`skeleton-${n}`"
        class="product-grid__skeleton"
        aria-hidden="true"
      >
        <div class="product-grid__skeleton-image" />
        <div class="product-grid__skeleton-body">
          <div
            class="product-grid__skeleton-line product-grid__skeleton-line--title"
          />
          <div
            class="product-grid__skeleton-line product-grid__skeleton-line--short"
          />
          <div
            class="product-grid__skeleton-line product-grid__skeleton-line--price"
          />
          <div
            class="product-grid__skeleton-line product-grid__skeleton-line--button"
          />
        </div>
      </div>
    </div>

    <!-- Empty state -->
    <div v-else-if="empty" class="product-grid__empty">
      <slot name="empty">
        <p class="product-grid__empty-text">{{ emptyText }}</p>
      </slot>
    </div>

    <!-- Product grid -->
    <div v-else class="product-grid__grid" :style="gridStyles">
      <slot />
    </div>

    <!-- Footer (pagination, load more, etc.) -->
    <footer v-if="$slots.footer" class="product-grid__footer">
      <slot name="footer" />
    </footer>
  </section>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

export type ProductGridVariant = 'default' | 'compact' | 'comfortable';

export interface ProductGridProps {
  /** Section title */
  title?: string;
  /** Section subtitle / result count */
  subtitle?: string;
  /** Accessible label for the grid region */
  ariaLabel?: string;
  /** Visual density variant */
  variant?: ProductGridVariant;
  /** Number of columns (responsive string or number) */
  columns?: number | string;
  /** Minimum column width for auto-fit (e.g. '250px') */
  minColumnWidth?: string;
  /** Gap between items */
  gap?: string;
  /** Show loading skeleton state */
  loading?: boolean;
  /** Number of skeleton placeholders to show */
  skeletonCount?: number;
  /** Show empty state (no products) */
  empty?: boolean;
  /** Empty state message */
  emptyText?: string;
}

const props = withDefaults(defineProps<ProductGridProps>(), {
  title: undefined,
  subtitle: undefined,
  ariaLabel: 'Product listing',
  variant: 'default',
  columns: undefined,
  minColumnWidth: '260px',
  gap: undefined,
  loading: false,
  skeletonCount: 8,
  empty: false,
  emptyText: 'No products found',
});

const gapValue = computed(() => {
  if (props.gap) return props.gap;
  switch (props.variant) {
    case 'compact':
      return '12px';
    case 'comfortable':
      return '24px';
    default:
      return '16px';
  }
});

const gridStyles = computed(() => {
  const styles: Record<string, string> = {
    display: 'grid',
    gap: gapValue.value,
  };

  if (props.columns) {
    styles.gridTemplateColumns =
      typeof props.columns === 'number'
        ? `repeat(${props.columns}, 1fr)`
        : props.columns;
  } else {
    styles.gridTemplateColumns = `repeat(auto-fill, minmax(${props.minColumnWidth}, 1fr))`;
  }

  return styles;
});
</script>
