<template>
  <label :class="radioClasses">
    <input
      :id="id"
      :checked="currentValue === value"
      type="radio"
      :name="currentName"
      :value="value"
      :disabled="currentDisabled"
      :required="currentRequired"
      class="w-radio__input"
      @change="handleChange"
    />
    <span class="w-radio__indicator">
      <span class="w-radio__dot"></span>
    </span>
    <span v-if="label" class="w-radio__label">
      {{ label }}
    </span>
    <slot v-else />
  </label>
</template>

<script lang="ts" setup>
import { computed, inject } from 'vue';

export type RadioSize = 'small' | 'medium' | 'large';

export interface RadioProps {
  /**
   * Radio button label
   */
  label?: string;

  /**
   * Radio button value
   */
  value: string | number;

  /**
   * v-model binding (when used standalone)
   */
  modelValue?: string | number;

  /**
   * Input name attribute (when used standalone)
   */
  name?: string;

  /**
   * Input id attribute
   */
  id?: string;

  /**
   * Disabled state
   */
  disabled?: boolean;

  /**
   * Required field
   */
  required?: boolean;

  /**
   * Size variant
   */
  size?: RadioSize;
}

const props = withDefaults(defineProps<RadioProps>(), {
  size: 'medium',
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  change: [event: Event];
}>();

// Inject radio group context if available
const radioGroup = inject('radioGroup', null) as any;

const currentValue = computed(
  () => radioGroup?.modelValue?.value ?? props.modelValue
);

const currentName = computed(() => radioGroup?.name?.value ?? props.name);
const currentDisabled = computed(
  () => radioGroup?.disabled?.value ?? props.disabled
);
const currentRequired = computed(
  () => radioGroup?.required?.value ?? props.required
);
const currentSize = computed(() => radioGroup?.size?.value ?? props.size);

const radioClasses = computed(() => [
  'w-radio',
  `w-radio--${currentSize.value}`,
  {
    'w-radio--disabled': currentDisabled.value,
    'w-radio--checked': currentValue.value === props.value,
  },
]);

const handleChange = (event: Event) => {
  if (radioGroup) {
    radioGroup.updateValue(props.value, event);
  } else {
    emit('update:modelValue', props.value);
    emit('change', event);
  }
};
</script>
