<template>
  <component :is="as" :class="componentClasses" :style="componentStyles">
    <slot />
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

export type TextBlockElement =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'p'
  | 'div'
  | 'span'
  | 'label'
  | 'legend';
export type TextBlockSize =
  | 'xs'
  | 'small'
  | 'medium'
  | 'large'
  | 'xl'
  | '2xl'
  | '3xl';
export type TextBlockWeight = 'regular' | 'medium' | 'semibold' | 'bold';
export type TextBlockAlign = 'left' | 'center' | 'right';
export type TextBlockTransform =
  | 'none'
  | 'uppercase'
  | 'lowercase'
  | 'capitalize';

export interface TextBlockProps {
  /** HTML element to render */
  as?: TextBlockElement;
  /** Text size preset */
  size?: TextBlockSize;
  /** Font weight */
  weight?: TextBlockWeight;
  /** Text alignment */
  align?: TextBlockAlign;
  /** Text transform */
  transform?: TextBlockTransform;
  /** Truncate text with ellipsis after N lines (0 = no truncation) */
  maxLines?: number;
  /** Remove default margins */
  noCrop?: boolean;
}

const props = withDefaults(defineProps<TextBlockProps>(), {
  as: 'p',
  size: 'medium',
  weight: 'regular',
  align: 'left',
  transform: 'none',
  maxLines: 0,
  noCrop: false,
});

const componentClasses = computed(() => [
  'w-text-block',
  `w-text-block--size-${props.size}`,
  `w-text-block--weight-${props.weight}`,
  `w-text-block--align-${props.align}`,
  {
    'w-text-block--no-crop': props.noCrop,
    'w-text-block--truncate': props.maxLines > 0,
    [`w-text-block--${props.transform}`]: props.transform !== 'none',
  },
]);

const componentStyles = computed(() => {
  if (props.maxLines <= 0) return undefined;
  return `display: -webkit-box; -webkit-line-clamp: ${props.maxLines}; -webkit-box-orient: vertical; overflow: hidden;`;
});
</script>
