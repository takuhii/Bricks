<template>
  <fieldset
    class="fieldset"
    :class="[`fieldset--${size}`, { 'fieldset--disabled': disabled }]"
    :disabled="disabled"
  >
    <legend v-if="legend || $slots.legend" class="fieldset__legend">
      <slot name="legend">
        {{ legend }}
      </slot>
    </legend>

    <div class="fieldset__content">
      <slot />
    </div>
  </fieldset>
</template>

<script lang="ts" setup>
type FieldsetSize = 'small' | 'medium' | 'large';

interface Props {
  legend?: string;
  size?: FieldsetSize;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  size: 'medium',
  disabled: false,
});
</script>
