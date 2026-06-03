<template>
  <div
    class="grid-layout"
    :class="[
      `grid-layout--${variant}`,
      { 'grid-layout--auto-fit': autoFit },
      { 'grid-layout--auto-fill': autoFill },
    ]"
    :style="gridStyles"
  >
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

type GridVariant = 'default' | 'compact' | 'comfortable';

interface Props {
  // Template definitions (more flexible than simple columns)
  columns?: string;
  rows?: string;

  // Auto-sizing options
  minColumnWidth?: string;
  maxColumnWidth?: string;
  autoFit?: boolean;
  autoFill?: boolean;

  // Spacing
  gap?: string | number;
  columnGap?: string | number;
  rowGap?: string | number;
  variant?: GridVariant;

  // Named areas for complex layouts
  areas?: string[];

  // Alignment options
  justifyItems?: 'start' | 'end' | 'center' | 'stretch';
  alignItems?: 'start' | 'end' | 'center' | 'stretch';
  justifyContent?:
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly';
  alignContent?:
    | 'start'
    | 'end'
    | 'center'
    | 'stretch'
    | 'space-around'
    | 'space-between'
    | 'space-evenly';

  // Advanced options
  dense?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  columns: 'repeat(auto-fit, minmax(250px, 1fr))',
  variant: 'default',
  justifyItems: 'stretch',
  alignItems: 'stretch',
});

const getColumnStyles = () => {
  if (props.autoFit && props.minColumnWidth) {
    return `repeat(auto-fit, minmax(${props.minColumnWidth}, ${props.maxColumnWidth || '1fr'}))`;
  }
  if (props.autoFill && props.minColumnWidth) {
    return `repeat(auto-fill, minmax(${props.minColumnWidth}, ${props.maxColumnWidth || '1fr'}))`;
  }
  return props.columns;
};

const getSpacingStyles = () => {
  const spacing: Record<string, string> = {};

  if (props.columnGap) {
    spacing.columnGap =
      typeof props.columnGap === 'number'
        ? `${props.columnGap}px`
        : props.columnGap;
  }
  if (props.rowGap) {
    spacing.rowGap =
      typeof props.rowGap === 'number' ? `${props.rowGap}px` : props.rowGap;
  }

  // When a non-default variant is active and no explicit gap was provided,
  // let the CSS class control the gap. Otherwise honour the prop.
  const hasExplicitGap = props.gap !== undefined;
  const variantControlsGap = props.variant !== 'default' && !hasExplicitGap;

  if (!variantControlsGap) {
    const gap = props.gap ?? '1rem';
    spacing.gap = typeof gap === 'number' ? `${gap}px` : gap;
  }

  return spacing;
};

const getAlignmentStyles = () => {
  const alignment: Record<string, string> = {};

  if (props.justifyItems) alignment.justifyItems = props.justifyItems;
  if (props.alignItems) alignment.alignItems = props.alignItems;
  if (props.justifyContent) alignment.justifyContent = props.justifyContent;
  if (props.alignContent) alignment.alignContent = props.alignContent;

  return alignment;
};

const gridStyles = computed(() => {
  const styles: Record<string, string> = {
    gridTemplateColumns: getColumnStyles(),
    ...getSpacingStyles(),
    ...getAlignmentStyles(),
  };

  if (props.rows) {
    styles.gridTemplateRows = props.rows;
  }

  if (props.areas?.length) {
    styles.gridTemplateAreas = props.areas.map((area) => `"${area}"`).join(' ');
  }

  if (props.dense) {
    styles.gridAutoFlow = 'dense';
  }

  return styles;
});
</script>
