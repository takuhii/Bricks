<template>
  <label class="w-switch" :class="switchClasses">
    <input
      ref="inputRef"
      type="checkbox"
      role="switch"
      class="w-switch__input"
      :checked="modelValue"
      :disabled="disabled"
      :aria-checked="modelValue"
      :aria-describedby="describedBy"
      @change="handleChange"
    />
    <span class="w-switch__track">
      <span class="w-switch__thumb" />
    </span>
    <span v-if="$slots.default || label" class="w-switch__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';

export type SwitchSize = 'small' | 'medium' | 'large';

export interface SwitchProps {
  /** v-model binding */
  modelValue?: boolean;
  /** Label text */
  label?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Size variant */
  size?: SwitchSize;
  /** ID for aria-describedby */
  describedBy?: string;
}

const props = withDefaults(defineProps<SwitchProps>(), {
  modelValue: false,
  disabled: false,
  size: 'medium',
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  change: [value: boolean, event: Event];
}>();

const inputRef = ref<HTMLInputElement>();

const switchClasses = computed(() => [
  `w-switch--${props.size}`,
  {
    'w-switch--checked': props.modelValue,
    'w-switch--disabled': props.disabled,
  },
]);

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.checked;
  emit('update:modelValue', value);
  emit('change', value, event);
};
</script>
