<template>
  <component
    :is="tag"
    :class="[
      'icon-button',
      `icon-button--${variant}`,
      `icon-button--${size}`,
      { 'icon-button--loading': loading },
    ]"
    :disabled="disabled || loading"
    :aria-label="ariaLabel"
    v-bind="$attrs"
  >
    <div v-if="loading" class="icon-button__spinner" />
    <WIcons v-else :icon="icon" class="icon-button__icon" />
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

type IconButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'danger';
type IconButtonSize = 'small' | 'medium' | 'large';

interface Props {
  icon: string;
  ariaLabel: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  disabled?: boolean;
  loading?: boolean;
  href?: string;
  to?: string | object;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  disabled: false,
  loading: false,
});

const tag = computed(() => {
  if (props.href) return 'a';
  if (props.to) return 'router-link';
  return 'button';
});

defineOptions({
  inheritAttrs: false,
});
</script>
