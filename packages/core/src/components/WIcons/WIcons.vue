<template>
  <Icon
    :icon="icon"
    :class="['icons', `icons--${size}`]"
    :style="{ color }"
    :width="width || sizeMap[size]"
    :height="height || sizeMap[size]"
    :rotate="rotate"
    :flip="flip"
    :inline="inline"
    :aria-label="ariaLabel"
    :aria-hidden="ariaHidden"
  />
</template>

<script lang="ts" setup>
import { Icon } from '@iconify/vue';

type IconSize = 'small' | 'medium' | 'large' | 'xlarge';

interface Props {
  icon: string;
  size?: IconSize;
  color?: string;
  width?: string | number;
  height?: string | number;
  inline?: boolean;
  rotate?: number;
  flip?: 'horizontal' | 'vertical' | 'both';
  ariaLabel?: string;
  ariaHidden?: boolean;
}

withDefaults(defineProps<Props>(), {
  size: 'medium',
  inline: false,
  ariaHidden: true,
});

const sizeMap: Record<IconSize, string> = {
  small: '16px',
  medium: '24px',
  large: '32px',
  xlarge: '48px',
};
</script>
