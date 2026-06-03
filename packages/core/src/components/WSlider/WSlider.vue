<template>
  <div class="w-slider" :class="sliderClasses">
    <div class="w-slider__header" v-if="label || showMinMax">
      <label v-if="label" :id="labelId" :for="inputId" class="w-slider__label">
        {{ label }}
      </label>
      <output v-if="showValue" class="w-slider__value" :for="inputId">
        {{ formattedValue }}
      </output>
    </div>

    <div class="w-slider__track-container">
      <div class="w-slider__track" ref="trackRef" @mousedown="handleTrackClick">
        <div class="w-slider__track-fill" :style="fillStyle" />
        <input
          type="range"
          class="w-slider__thumb"
          :style="thumbStyle"
          :id="inputId"
          :min="min"
          :max="max"
          :step="step"
          :value="currentValue"
          :aria-valuetext="formattedValue"
          :aria-labelledby="label ? labelId : undefined"
          :aria-label="!label ? ariaLabel : undefined"
          :disabled="disabled"
          @mousedown="handleThumbMouseDown"
          @keydown="handleKeydown"
          @input="handleNativeInput"
        />
      </div>
    </div>

    <div v-if="showMinMax" class="w-slider__min-max">
      <span class="w-slider__min">{{ min }}</span>
      <span class="w-slider__max">{{ max }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, useId, onUnmounted } from 'vue';

export type SliderSize = 'small' | 'medium' | 'large';

export interface SliderProps {
  /** v-model binding for slider value */
  modelValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step increment */
  step?: number;
  /** Label text */
  label?: string;
  /** Aria label when no visible label */
  ariaLabel?: string;
  /** Disabled state */
  disabled?: boolean;
  /** Show current value output */
  showValue?: boolean;
  /** Show min/max labels */
  showMinMax?: boolean;
  /** Size variant */
  size?: SliderSize;
  /** Custom value formatter */
  valueFormatter?: (value: number) => string;
}

const props = withDefaults(defineProps<SliderProps>(), {
  modelValue: 0,
  min: 0,
  max: 100,
  step: 1,
  disabled: false,
  showValue: false,
  showMinMax: false,
  size: 'medium',
});

const emit = defineEmits<{
  'update:modelValue': [value: number];
  change: [value: number];
}>();

const generatedId = useId();
const inputId = `slider-${generatedId}`;
const labelId = `slider-label-${generatedId}`;
const trackRef = ref<HTMLDivElement>();

const currentValue = computed(() =>
  Math.min(Math.max(props.modelValue, props.min), props.max)
);

const percentage = computed(
  () => ((currentValue.value - props.min) / (props.max - props.min)) * 100
);

const formattedValue = computed(() =>
  props.valueFormatter
    ? props.valueFormatter(currentValue.value)
    : String(currentValue.value)
);

const sliderClasses = computed(() => [
  `w-slider--${props.size}`,
  { 'w-slider--disabled': props.disabled },
]);

const fillStyle = computed(() => ({
  width: `${percentage.value}%`,
}));

const thumbStyle = computed(() => ({
  left: `${percentage.value}%`,
}));

const clampAndStep = (value: number): number => {
  const stepped =
    Math.round((value - props.min) / props.step) * props.step + props.min;
  return Math.min(Math.max(stepped, props.min), props.max);
};

const updateValue = (newValue: number) => {
  if (props.disabled) return;
  const clamped = clampAndStep(newValue);
  if (clamped !== currentValue.value) {
    emit('update:modelValue', clamped);
    emit('change', clamped);
  }
};

const getValueFromPosition = (clientX: number): number => {
  if (!trackRef.value) return props.min;
  const rect = trackRef.value.getBoundingClientRect();
  const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
  return props.min + ratio * (props.max - props.min);
};

const handleTrackClick = (event: MouseEvent) => {
  if (props.disabled) return;
  updateValue(getValueFromPosition(event.clientX));
};

let isDragging = false;

const handleMouseMove = (event: MouseEvent) => {
  if (!isDragging || props.disabled) return;
  event.preventDefault();
  updateValue(getValueFromPosition(event.clientX));
};

const handleMouseUp = () => {
  isDragging = false;
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', handleMouseUp);
};

const handleThumbMouseDown = (event: MouseEvent) => {
  if (props.disabled) return;
  event.preventDefault();
  event.stopPropagation();
  isDragging = true;
  document.addEventListener('mousemove', handleMouseMove);
  document.addEventListener('mouseup', handleMouseUp);
};

const handleNativeInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  updateValue(Number(target.value));
};

const handleKeydown = (event: KeyboardEvent) => {
  if (props.disabled) return;

  const largeStep = props.step * 10;

  switch (event.key) {
    case 'ArrowRight':
    case 'ArrowUp':
      event.preventDefault();
      updateValue(currentValue.value + props.step);
      break;
    case 'ArrowLeft':
    case 'ArrowDown':
      event.preventDefault();
      updateValue(currentValue.value - props.step);
      break;
    case 'PageUp':
      event.preventDefault();
      updateValue(currentValue.value + largeStep);
      break;
    case 'PageDown':
      event.preventDefault();
      updateValue(currentValue.value - largeStep);
      break;
    case 'Home':
      event.preventDefault();
      updateValue(props.min);
      break;
    case 'End':
      event.preventDefault();
      updateValue(props.max);
      break;
  }
};

onUnmounted(() => {
  document.removeEventListener('mousemove', handleMouseMove);
  document.removeEventListener('mouseup', handleMouseUp);
});
</script>
