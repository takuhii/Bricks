<template>
  <div class="image-gallery" :aria-label="ariaLabel">
    <!-- Main image -->
    <div class="image-gallery__main">
      <button
        v-if="images.length > 1"
        class="image-gallery__nav image-gallery__nav--prev"
        :disabled="!loop && activeIndex === 0"
        aria-label="Previous image"
        @click="prev"
      >
        <WIcons icon="mdi:chevron-left" size="medium" />
      </button>

      <WImage
        v-if="activeImage"
        :src="activeImage.src"
        :alt="activeImage.alt"
        :aspect-ratio="aspectRatio"
        fit="contain"
        loading="eager"
        class="image-gallery__image"
        @click="activeImage && $emit('imageClick', activeImage, activeIndex)"
      />

      <button
        v-if="images.length > 1"
        class="image-gallery__nav image-gallery__nav--next"
        :disabled="!loop && activeIndex === images.length - 1"
        aria-label="Next image"
        @click="next"
      >
        <WIcons icon="mdi:chevron-right" size="medium" />
      </button>
    </div>

    <!-- Thumbnails -->
    <div
      v-if="images.length > 1 && showThumbnails"
      class="image-gallery__thumbnails"
      role="tablist"
    >
      <button
        v-for="(image, index) in images"
        :key="index"
        class="image-gallery__thumb"
        :class="{ 'image-gallery__thumb--active': index === activeIndex }"
        role="tab"
        :aria-selected="index === activeIndex"
        :aria-label="`View ${image.alt || `image ${index + 1}`}`"
        @click="goTo(index)"
      >
        <img
          :src="image.thumbnail || image.src"
          :alt="''"
          class="image-gallery__thumb-img"
          loading="lazy"
        />
      </button>
    </div>

    <!-- Counter -->
    <div
      v-if="showCounter && images.length > 1"
      class="image-gallery__counter"
      aria-live="polite"
    >
      {{ activeIndex + 1 }} / {{ images.length }}
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';
import WImage from '../WImage/WImage.vue';

export interface GalleryImage {
  src: string;
  alt: string;
  thumbnail?: string;
}

export interface ImageGalleryProps {
  images: GalleryImage[];
  startIndex?: number;
  loop?: boolean;
  showThumbnails?: boolean;
  showCounter?: boolean;
  aspectRatio?: string;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<ImageGalleryProps>(), {
  startIndex: 0,
  loop: false,
  showThumbnails: true,
  showCounter: false,
  aspectRatio: '4/3',
  ariaLabel: 'Image gallery',
});

const emit = defineEmits<{
  imageClick: [image: GalleryImage, index: number];
  change: [index: number];
}>();

const activeIndex = ref(props.startIndex);

const activeImage = computed(
  () => props.images[activeIndex.value] ?? props.images[0]!
);

function goTo(index: number) {
  activeIndex.value = index;
  emit('change', index);
}

function next() {
  if (activeIndex.value < props.images.length - 1) {
    goTo(activeIndex.value + 1);
  } else if (props.loop) {
    goTo(0);
  }
}

function prev() {
  if (activeIndex.value > 0) {
    goTo(activeIndex.value - 1);
  } else if (props.loop) {
    goTo(props.images.length - 1);
  }
}
</script>
