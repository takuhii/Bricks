<template>
  <div
    :class="[
      'w-textarea',
      `w-textarea--${size}`,
      {
        'w-textarea--disabled': disabled,
        'w-textarea--valid': state === 'valid',
        'w-textarea--invalid': state === 'invalid',
      },
    ]"
  >
    <label v-if="label" :for="inputId" class="w-textarea__label">
      {{ label }}
      <span v-if="required" class="w-textarea__required" aria-hidden="true"
        >*</span
      >
    </label>

    <div class="w-textarea__wrapper">
      <textarea
        :id="inputId"
        ref="textareaRef"
        v-model="inputValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :required="required"
        :readonly="readonly"
        :rows="rows"
        :maxlength="maxLength"
        :aria-describedby="describedBy"
        :aria-invalid="state === 'invalid' || undefined"
        :style="{ resize }"
        class="w-textarea__input"
        v-bind="$attrs"
        @focus="$emit('focus', $event)"
        @blur="$emit('blur', $event)"
      />
    </div>

    <div
      v-if="helperText || (maxLength && showCharCount)"
      class="w-textarea__footer"
    >
      <p
        v-if="helperText"
        :id="helperId"
        class="w-textarea__helper"
        :class="helperClass"
      >
        {{ helperText }}
      </p>
      <span
        v-if="maxLength && showCharCount"
        class="w-textarea__count"
        :aria-live="charCountLive"
      >
        {{ charCount }}/{{ maxLength }}
      </span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, useId } from 'vue';

export type TextareaSize = 'small' | 'medium' | 'large';
export type TextareaState = 'default' | 'valid' | 'invalid';
export type TextareaResize = 'none' | 'vertical' | 'horizontal' | 'both';

export interface TextareaProps {
  /** Current value (v-model) */
  modelValue?: string;
  /** Label text */
  label?: string;
  /** Placeholder text */
  placeholder?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Read-only state */
  readonly?: boolean;
  /** Required field */
  required?: boolean;
  /** Number of visible rows */
  rows?: number;
  /** Component size */
  size?: TextareaSize;
  /** Validation state */
  state?: TextareaState;
  /** Resize behaviour */
  resize?: TextareaResize;
  /** Maximum character count */
  maxLength?: number;
  /** Show character counter */
  showCharCount?: boolean;
  /** Helper or error text below the textarea */
  helperText?: string;
}

const props = withDefaults(defineProps<TextareaProps>(), {
  modelValue: '',
  size: 'medium',
  state: 'default',
  resize: 'vertical',
  rows: 3,
  showCharCount: false,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  focus: [event: FocusEvent];
  blur: [event: FocusEvent];
}>();

defineOptions({
  inheritAttrs: false,
});

const textareaRef = ref<HTMLTextAreaElement | null>(null);

const inputId = useId();
const helperId = `${inputId}-helper`;

const inputValue = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
});

const charCount = computed(() => props.modelValue.length);

const charCountLive = computed(() =>
  props.maxLength && charCount.value >= props.maxLength ? 'assertive' : 'polite'
);

const describedBy = computed(() => (props.helperText ? helperId : undefined));

const helperClass = computed(() => ({
  'w-textarea__helper--invalid': props.state === 'invalid',
  'w-textarea__helper--valid': props.state === 'valid',
}));

/** Expose focus method for programmatic use */
const focus = () => textareaRef.value?.focus();

defineExpose({ focus });
</script>
