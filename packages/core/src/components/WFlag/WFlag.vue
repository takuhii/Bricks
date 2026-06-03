<template>
  <span
    class="flag"
    :class="[
      `flag--${variant}`,
      `flag--${size}`,
      { 'flag--disabled': disabled },
    ]"
  >
    <slot />
  </span>
</template>

<script lang="ts" setup>
type FlagVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';
type FlagSize = 'small' | 'medium' | 'large';

interface Props {
  variant?: FlagVariant;
  size?: FlagSize;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'medium',
  disabled: false,
});
</script>
