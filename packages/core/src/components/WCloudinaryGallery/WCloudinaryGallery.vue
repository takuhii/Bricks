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

      <WCloudinary
        v-if="activeImage"
        :cloud-name="resolvedCloudName"
        :public-id="activeImage.publicId"
        :alt="activeImage.alt"
        :format="resolvedFormat"
        :quality="resolvedQuality"
        :width="width"
        :height="height"
        :crop="crop"
        :transformations="transformations"
        resource-type="image"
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
        <WCloudinary
          :cloud-name="resolvedCloudName"
          :public-id="image.thumbnailPublicId || image.publicId"
          :alt="''"
          :format="resolvedFormat"
          :quality="'auto:eco'"
          :width="80"
          :height="80"
          crop="fill"
          resource-type="image"
          loading="lazy"
          class="image-gallery__thumb-img"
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
import { useCloudinaryConfig } from '../../composables/useCloudinaryProvider';
import WCloudinary from '../WCloudinary/WCloudinary.vue';
import WIcons from '../WIcons/WIcons.vue';
import type {
  CloudinaryFormat,
  CloudinaryQuality,
} from '../WCloudinary/WCloudinary.vue';

export interface CloudinaryGalleryImage {
  publicId: string;
  alt: string;
  thumbnailPublicId?: string;
}

export interface CloudinaryGalleryProps {
  images: CloudinaryGalleryImage[];
  cloudName?: string;
  format?: CloudinaryFormat;
  quality?: CloudinaryQuality;
  width?: number;
  height?: number;
  crop?: string;
  transformations?: string;
  startIndex?: number;
  loop?: boolean;
  showThumbnails?: boolean;
  showCounter?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<CloudinaryGalleryProps>(), {
  cloudName: undefined,
  format: undefined,
  quality: undefined,
  width: undefined,
  height: undefined,
  crop: undefined,
  transformations: undefined,
  startIndex: 0,
  loop: false,
  showThumbnails: true,
  showCounter: false,
  ariaLabel: 'Image gallery',
});

const emit = defineEmits<{
  imageClick: [image: CloudinaryGalleryImage, index: number];
  change: [index: number];
}>();

const globalConfig = useCloudinaryConfig();

const resolvedCloudName = computed(
  () => props.cloudName || globalConfig?.cloudName || ''
);
const resolvedFormat = computed(
  () => props.format ?? globalConfig?.defaultFormat ?? 'auto'
);
const resolvedQuality = computed(
  () => props.quality ?? globalConfig?.defaultQuality ?? 'auto'
);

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
