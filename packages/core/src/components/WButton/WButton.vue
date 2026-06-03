<template>
  <button
    class="button"
    :class="[
      `button--${variant}`,
      `button--${size}`,
      { 'button--loading': loading },
    ]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
    :type="type"
    v-bind="$attrs"
  >
    <span v-if="loading" class="button__spinner" aria-hidden="true"> ⟳ </span>
    <span
      class="button__content"
      :class="{ 'button__content--hidden': loading }"
    >
      <slot>{{ label }}</slot>
    </span>
  </button>
</template>

<script lang="ts" setup>
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'small' | 'medium' | 'large';
type ButtonType = 'button' | 'submit' | 'reset';

interface Props {
  variant?: ButtonVariant;
  size?: ButtonSize;
  type?: ButtonType;
  disabled?: boolean;
  loading?: boolean;
  label?: string;
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'medium',
  type: 'button',
  disabled: false,
  loading: false,
});

defineOptions({
  inheritAttrs: false,
});
</script>
