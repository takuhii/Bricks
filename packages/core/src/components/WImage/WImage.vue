<template>
  <div
    :class="[
      'image',
      `image--${fit}`,
      { 'image--loading': isLoading },
      { 'image--error': hasError },
    ]"
    :style="containerStyles"
  >
    <img
      v-if="!hasError"
      :src="src"
      :alt="alt"
      :loading="loading"
      :class="imageClasses"
      @load="handleLoad"
      @error="handleError"
    />

    <div v-if="hasError" class="image__error">
      <slot name="error">
        <span class="image__error-text">Failed to load image</span>
      </slot>
    </div>

    <div v-if="isLoading && !hasError" class="image__loading">
      <slot name="loading">
        <span class="image__loading-text">Loading...</span>
      </slot>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';

type ImageFit = 'fill' | 'contain' | 'cover' | 'none' | 'scale-down';
type ImageLoading = 'eager' | 'lazy';

interface Props {
  src: string;
  alt: string;
  fit?: ImageFit;
  loading?: ImageLoading;
  width?: string | number;
  height?: string | number;
  aspectRatio?: string;
}

const props = withDefaults(defineProps<Props>(), {
  fit: 'cover',
  loading: 'lazy',
});

const emit = defineEmits<{
  load: [event: Event];
  error: [event: Event];
}>();

const isLoading = ref(true);
const hasError = ref(false);

const containerStyles = computed(() => {
  const styles: Record<string, string> = {};

  if (props.width) {
    styles.width =
      typeof props.width === 'number' ? `${props.width}px` : props.width;
  }
  if (props.height) {
    styles.height =
      typeof props.height === 'number' ? `${props.height}px` : props.height;
  }
  if (props.aspectRatio) {
    styles.aspectRatio = props.aspectRatio;
  }

  return Object.keys(styles).length > 0 ? styles : undefined;
});

const imageClasses = computed(() => ['image__img', `image__img--${props.fit}`]);

const handleLoad = (event: Event) => {
  isLoading.value = false;
  hasError.value = false;
  emit('load', event);
};

const handleError = (event: Event) => {
  isLoading.value = false;
  hasError.value = true;
  emit('error', event);
};
</script>
