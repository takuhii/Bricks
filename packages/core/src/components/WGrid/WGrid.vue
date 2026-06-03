<template>
  <div
    class="grid"
    :class="[
      `grid--${variant}`,
      { [`grid--cols-${getBaseColumns()}`]: typeof columns === 'number' },
    ]"
    :style="gridStyles"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

type GridVariant = 'default' | 'compact' | 'comfortable';

// Simplified responsive columns - just breakpoint numbers
type ResponsiveColumns =
  | number
  | {
      xs?: number;
      sm?: number;
      md?: number;
      lg?: number;
      xl?: number;
    };

interface Props {
  columns?: ResponsiveColumns;
  variant?: GridVariant;
  gap?: string | number;
  rowGap?: string | number;
  columnGap?: string | number;
}

const props = withDefaults(defineProps<Props>(), {
  columns: 1,
  variant: 'default',
});

const getBaseColumns = (): number => {
  if (typeof props.columns === 'number') {
    return props.columns;
  }

  // For responsive objects, return the first available value
  const responsive = props.columns as {
    xs?: number;
    sm?: number;
    md?: number;
    lg?: number;
    xl?: number;
  };
  return (
    responsive.xs ||
    responsive.sm ||
    responsive.md ||
    responsive.lg ||
    responsive.xl ||
    1
  );
};

const gridStyles = computed(() => {
  const styles: Record<string, string> = {};

  // Handle columns - always use repeat() for equal columns
  const baseColumns = getBaseColumns();
  styles.gridTemplateColumns = `repeat(${baseColumns}, 1fr)`;

  // When a non-default variant is active and no explicit gap was provided,
  // let the CSS class control the gap. Otherwise honour the prop.
  const hasExplicitGap = props.gap !== undefined;
  const variantControlsGap = props.variant !== 'default' && !hasExplicitGap;

  if (!variantControlsGap) {
    const gap = props.gap ?? '1rem';
    styles.gap = typeof gap === 'number' ? `${gap}px` : gap;
  }

  if (props.rowGap) {
    styles.rowGap =
      typeof props.rowGap === 'number' ? `${props.rowGap}px` : props.rowGap;
  }

  if (props.columnGap) {
    styles.columnGap =
      typeof props.columnGap === 'number'
        ? `${props.columnGap}px`
        : props.columnGap;
  }

  return styles;
});
</script>
