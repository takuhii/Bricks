<template>
  <div class="grid-item" :style="itemStyles">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

type ResponsiveValue =
  | string
  | number
  | {
      xs?: string | number;
      sm?: string | number;
      md?: string | number;
      lg?: string | number;
      xl?: string | number;
    };

interface Props {
  column?: ResponsiveValue;
  row?: ResponsiveValue;
  columnStart?: ResponsiveValue;
  columnEnd?: ResponsiveValue;
  rowStart?: ResponsiveValue;
  rowEnd?: ResponsiveValue;
  area?: string;
  justifySelf?: 'start' | 'end' | 'center' | 'stretch';
  alignSelf?: 'start' | 'end' | 'center' | 'stretch';
  order?: number;
}

const props = defineProps<Props>();

const getResponsiveValue = (value: ResponsiveValue): string => {
  if (typeof value === 'string' || typeof value === 'number') {
    return String(value);
  }

  return String(
    value.xs || value.sm || value.md || value.lg || value.xl || 'auto'
  );
};

const itemStyles = computed(() => {
  const styles: Record<string, string> = {};

  if (props.column) {
    styles.gridColumn = getResponsiveValue(props.column);
  }

  if (props.row) {
    styles.gridRow = getResponsiveValue(props.row);
  }

  if (props.columnStart) {
    styles.gridColumnStart = getResponsiveValue(props.columnStart);
  }

  if (props.columnEnd) {
    styles.gridColumnEnd = getResponsiveValue(props.columnEnd);
  }

  if (props.rowStart) {
    styles.gridRowStart = getResponsiveValue(props.rowStart);
  }

  if (props.rowEnd) {
    styles.gridRowEnd = getResponsiveValue(props.rowEnd);
  }

  if (props.area) {
    styles.gridArea = props.area;
  }

  if (props.justifySelf) {
    styles.justifySelf = props.justifySelf;
  }

  if (props.alignSelf) {
    styles.alignSelf = props.alignSelf;
  }

  if (props.order !== undefined) {
    styles.order = String(props.order);
  }

  return styles;
});
</script>
