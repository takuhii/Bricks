<template>
  <div class="quantity-selector" :class="[`quantity-selector--${size}`]">
    <label v-if="label" :for="inputId" class="quantity-selector__label">{{
      label
    }}</label>
    <div class="quantity-selector__controls">
      <button
        type="button"
        class="quantity-selector__btn quantity-selector__btn--minus"
        :disabled="disabled || modelValue <= min"
        :aria-label="`Decrease quantity`"
        @click="decrement"
      >
        <WIcons icon="mdi:minus" :size="iconSize" />
      </button>

      <input
        :id="inputId"
        type="number"
        class="quantity-selector__input"
        :value="modelValue"
        :min="min"
        :max="max"
        :step="step"
        :disabled="disabled"
        :aria-label="label || 'Quantity'"
        @input="handleInput"
        @blur="handleBlur"
        @keydown.up.prevent="increment"
        @keydown.down.prevent="decrement"
      />

      <button
        type="button"
        class="quantity-selector__btn quantity-selector__btn--plus"
        :disabled="disabled || (max !== undefined && modelValue >= max)"
        :aria-label="`Increase quantity`"
        @click="increment"
      >
        <WIcons icon="mdi:plus" :size="iconSize" />
      </button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, useId } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type QuantitySelectorSize = 'small' | 'medium' | 'large';

export interface QuantitySelectorProps {
  modelValue: number;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  disabled?: boolean;
  size?: QuantitySelectorSize;
}

const props = withDefaults(defineProps<QuantitySelectorProps>(), {
  min: 1,
  max: undefined,
  step: 1,
  label: undefined,
  disabled: false,
  size: 'medium',
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
}>();

const inputId = useId();

const iconSize = computed(() => {
  const map = { small: 'small', medium: 'small', large: 'medium' } as const;
  return map[props.size];
});

function clamp(value: number): number {
  let clamped = Math.max(props.min, value);
  if (props.max !== undefined) clamped = Math.min(props.max, clamped);
  return clamped;
}

function increment() {
  emit('update:modelValue', clamp(props.modelValue + props.step));
}

function decrement() {
  emit('update:modelValue', clamp(props.modelValue - props.step));
}

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const parsed = parseInt(target.value, 10);
  if (!isNaN(parsed)) {
    emit('update:modelValue', clamp(parsed));
  }
}

function handleBlur(event: Event) {
  const target = event.target as HTMLInputElement;
  const parsed = parseInt(target.value, 10);
  if (isNaN(parsed) || parsed < props.min) {
    emit('update:modelValue', props.min);
  } else {
    emit('update:modelValue', clamp(parsed));
  }
}
</script>
