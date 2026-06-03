<template>
  <label
    class="checkbox"
    :class="[
      `checkbox--${size}`,
      {
        'checkbox--disabled': disabled,
        'checkbox--invalid': invalid,
        'checkbox--indeterminate': indeterminate,
        'checkbox--label-start': labelPosition === 'start',
      },
    ]"
  >
    <input
      ref="inputRef"
      type="checkbox"
      class="checkbox__input"
      :checked="modelValue"
      :disabled="disabled"
      :aria-invalid="invalid"
      :aria-describedby="describedBy"
      @change="handleChange"
    />
    <span class="checkbox__box">
      <span
        v-if="indeterminate"
        class="checkbox__indicator checkbox__indicator--indeterminate"
      />
    </span>
    <span v-if="$slots.default || label" class="checkbox__label">
      <slot>{{ label }}</slot>
    </span>
  </label>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue';

export type CheckboxSize = 'small' | 'medium' | 'large';
export type CheckboxLabelPosition = 'start' | 'end';

interface Props {
  modelValue?: boolean;
  label?: string;
  disabled?: boolean;
  invalid?: boolean;
  indeterminate?: boolean;
  describedBy?: string;
  size?: CheckboxSize;
  /** Position of the label relative to the checkbox */
  labelPosition?: CheckboxLabelPosition;
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  disabled: false,
  invalid: false,
  indeterminate: false,
  size: 'medium',
  labelPosition: 'end',
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  change: [value: boolean, event: Event];
}>();

const inputRef = ref<HTMLInputElement>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  const value = target.checked;
  emit('update:modelValue', value);
  emit('change', value, event);
};

watch(
  () => props.indeterminate,
  (newValue) => {
    if (inputRef.value) {
      inputRef.value.indeterminate = newValue;
    }
  }
);
</script>
