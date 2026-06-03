<template>
  <fieldset :class="radioGroupClasses">
    <legend v-if="legend" class="w-radio-group__legend">
      {{ legend }}
    </legend>
    <div class="w-radio-group__options">
      <slot />
    </div>
  </fieldset>
</template>

<script lang="ts" setup>
import { computed, provide } from 'vue';

export type RadioGroupOrientation = 'horizontal' | 'vertical';
export type RadioGroupSize = 'small' | 'medium' | 'large';

export interface RadioGroupProps {
  /**
   * v-model binding for selected value
   */
  modelValue?: string | number;

  /**
   * Group name for radio inputs
   */
  name: string;

  /**
   * Fieldset legend
   */
  legend?: string;

  /**
   * Layout orientation
   */
  orientation?: RadioGroupOrientation;

  /**
   * Size variant
   */
  size?: RadioGroupSize;

  /**
   * Disabled state for all radios
   */
  disabled?: boolean;

  /**
   * Required field
   */
  required?: boolean;
}

const props = withDefaults(defineProps<RadioGroupProps>(), {
  orientation: 'vertical',
  size: 'medium',
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [event: Event];
}>();

const radioGroupClasses = computed(() => [
  'w-radio-group',
  `w-radio-group--${props.orientation}`,
  `w-radio-group--${props.size}`,
  {
    'w-radio-group--disabled': props.disabled,
  },
]);

// Provide context to child radio components
provide('radioGroup', {
  name: computed(() => props.name),
  modelValue: computed(() => props.modelValue),
  size: computed(() => props.size),
  disabled: computed(() => props.disabled),
  required: computed(() => props.required),
  updateValue: (value: string | number, event: Event) => {
    emit('update:modelValue', value);
    emit('change', event);
  },
});
</script>
