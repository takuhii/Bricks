<template>
  <div
    :class="[
      'w-input',
      `w-input--${size}`,
      {
        'w-input--disabled': disabled,
        'w-input--valid': state === 'valid',
        'w-input--invalid': state === 'invalid',
      },
    ]"
  >
    <label v-if="label && !hideLabel" :for="inputId" class="w-input__label">
      {{ label }}
      <span v-if="required" class="w-input__required" aria-hidden="true"
        >*</span
      >
    </label>

    <div class="w-input__wrapper">
      <span v-if="$slots.icon" class="w-input__icon">
        <slot name="icon" />
      </span>
      <input
        :id="inputId"
        ref="inputRef"
        v-model="inputValue"
        :type="type"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :aria-label="hideLabel ? label : undefined"
        :aria-describedby="describedBy"
        :aria-invalid="state === 'invalid' || undefined"
        class="w-input__field"
        :class="{ 'w-input__field--has-icon': $slots.icon }"
        v-bind="$attrs"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      />
    </div>

    <p
      v-if="assistiveText"
      :id="assistiveId"
      class="w-input__assistive"
      :class="assistiveClass"
      :role="state === 'invalid' ? 'alert' : undefined"
      :aria-live="state === 'invalid' ? 'polite' : undefined"
    >
      {{ assistiveText }}
    </p>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, useId } from 'vue';

export type InputType =
  | 'text'
  | 'email'
  | 'password'
  | 'tel'
  | 'url'
  | 'search'
  | 'number';
export type InputSize = 'small' | 'medium' | 'large';
export type InputState = 'default' | 'valid' | 'invalid';

export interface InputProps {
  /** Current value (v-model) */
  modelValue?: string | number;
  /** Input type */
  type?: InputType;
  /** Label text */
  label?: string;
  /** Visually hide the label (still accessible via aria-label) */
  hideLabel?: boolean;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Read-only state */
  readonly?: boolean;
  /** Required field */
  required?: boolean;
  /** Component size */
  size?: InputSize;
  /** Validation state */
  state?: InputState;
  /** Helper or error text below the input */
  assistiveText?: string;
}

const props = withDefaults(defineProps<InputProps>(), {
  type: 'text',
  size: 'medium',
  state: 'default',
  hideLabel: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
}>();

defineOptions({ inheritAttrs: false });

const inputRef = ref<HTMLInputElement | null>(null);
const inputId = useId();
const assistiveId = `${inputId}-assistive`;

const inputValue = computed({
  get: () => props.modelValue ?? '',
  set: (value) => emit('update:modelValue', value),
});

const describedBy = computed(() =>
  props.assistiveText ? assistiveId : undefined
);

const assistiveClass = computed(() => ({
  'w-input__assistive--valid': props.state === 'valid',
  'w-input__assistive--invalid': props.state === 'invalid',
}));

const focus = () => inputRef.value?.focus();

defineExpose({ focus });
</script>
