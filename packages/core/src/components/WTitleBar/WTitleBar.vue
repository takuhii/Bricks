<template>
  <div :class="componentClasses">
    <component :is="headingAs" class="w-title-bar__heading">
      <slot />
    </component>
    <div v-if="$slots.action" class="w-title-bar__action">
      <slot name="action" />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

export type TitleBarHeadingLevel =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'span';
export type TitleBarSize = 'small' | 'medium' | 'large';

export interface TitleBarProps {
  /** HTML element for the heading */
  headingAs?: TitleBarHeadingLevel;
  /** Size variant */
  size?: TitleBarSize;
  /** Visually divide from content below */
  divider?: boolean;
}

const props = withDefaults(defineProps<TitleBarProps>(), {
  headingAs: 'h3',
  size: 'medium',
  divider: false,
});

const componentClasses = computed(() => [
  'w-title-bar',
  `w-title-bar--${props.size}`,
  {
    'w-title-bar--divider': props.divider,
  },
]);
</script>
