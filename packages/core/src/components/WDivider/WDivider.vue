<template>
  <hr
    class="divider"
    :class="[
      `divider--${variant}`,
      `divider--${size}`,
      { 'divider--vertical': vertical },
    ]"
    :role="vertical ? 'separator' : undefined"
    :aria-orientation="vertical ? 'vertical' : 'horizontal'"
  />
</template>

<script lang="ts" setup>
type DividerVariant = 'solid' | 'dashed' | 'dotted';
type DividerSize = 'small' | 'medium' | 'large';

interface Props {
  variant?: DividerVariant;
  size?: DividerSize;
  vertical?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'solid',
  size: 'medium',
  vertical: false,
});
</script>
