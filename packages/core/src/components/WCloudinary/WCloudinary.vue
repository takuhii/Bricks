<template>
  <!-- Image -->
  <img
    v-if="src && resourceType === 'image'"
    :src="transformedUrl"
    :alt="alt"
    :class="componentClasses"
    :loading="loading"
    @load="handleLoad"
    @error="handleError"
  />

  <!-- Video -->
  <video
    v-else-if="src && resourceType === 'video'"
    :src="transformedUrl"
    :alt="alt"
    :class="componentClasses"
    controls
    :autoplay="autoplay"
    :muted="muted"
    :loop="loop"
    :poster="posterUrl"
    @loadeddata="handleLoad"
    @error="handleError"
  />

  <!-- Document / PDF -->
  <div
    v-else-if="src && resourceType === 'raw'"
    :class="[...componentClasses, 'w-cloudinary__document']"
  >
    <object
      :data="transformedUrl"
      :type="documentMimeType"
      class="w-cloudinary__viewer"
      :aria-label="alt"
    >
      <div class="w-cloudinary__fallback">
        <p class="w-cloudinary__fallback-text">
          <slot name="fallback"> Unable to display this document inline. </slot>
        </p>
        <a
          :href="transformedUrl"
          :download="downloadFilename"
          class="w-cloudinary__download"
          role="link"
        >
          <slot name="download-label">Download document</slot>
        </a>
      </div>
    </object>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import { useCloudinaryConfig } from '../../composables/useCloudinaryProvider';

export type CloudinaryFormat =
  | 'auto'
  | 'webp'
  | 'jpg'
  | 'png'
  | 'gif'
  | 'svg'
  | 'mp4'
  | 'webm'
  | 'pdf';
export type CloudinaryQuality =
  | 'auto'
  | 'auto:best'
  | 'auto:good'
  | 'auto:eco'
  | 'auto:low'
  | number;
export type CloudinaryResourceType = 'image' | 'video' | 'raw';

export interface CloudinaryProps {
  /** Cloudinary cloud name — falls back to global config if not provided */
  cloudName?: string;
  /** Public ID of the resource in Cloudinary */
  publicId: string;
  /** Alternative text for accessibility */
  alt: string;
  /** Resource type */
  resourceType?: CloudinaryResourceType;
  /** Resource width */
  width?: number;
  /** Resource height */
  height?: number;
  /** Crop mode */
  crop?: string;
  /** Resource format — falls back to global config defaultFormat */
  format?: CloudinaryFormat;
  /** Resource quality — falls back to global config defaultQuality */
  quality?: CloudinaryQuality;
  /** Loading strategy (images only) */
  loading?: 'eager' | 'lazy';
  /** Additional transformations */
  transformations?: string;
  /** Autoplay video */
  autoplay?: boolean;
  /** Mute video */
  muted?: boolean;
  /** Loop video */
  loop?: boolean;
  /** Video poster image public ID */
  posterPublicId?: string;
  /** MIME type for documents (default: application/pdf) */
  documentType?: string;
  /** Filename used for the download link */
  downloadFilename?: string;
}

const props = withDefaults(defineProps<CloudinaryProps>(), {
  resourceType: 'image',
  loading: 'lazy',
  autoplay: false,
  muted: false,
  loop: false,
  documentType: 'application/pdf',
});

const emit = defineEmits<{
  load: [event: Event];
  error: [event: Event];
}>();

const globalConfig = useCloudinaryConfig();

/** Resolved cloud name: prop wins, then global config */
const resolvedCloudName = computed(
  () => props.cloudName || globalConfig?.cloudName || ''
);

/** Resolved format: prop wins, then global config, then 'auto' */
const resolvedFormat = computed(
  () => props.format ?? globalConfig?.defaultFormat ?? 'auto'
);

/** Resolved quality: prop wins, then global config, then 'auto' */
const resolvedQuality = computed(
  () => props.quality ?? globalConfig?.defaultQuality ?? 'auto'
);

const src = computed(() => {
  if (!resolvedCloudName.value || !props.publicId) return '';
  return `https://res.cloudinary.com/${resolvedCloudName.value}/${props.resourceType}/upload/${props.publicId}`;
});

const buildUrl = (
  resourceType: string,
  publicId: string,
  extraTransforms?: string[]
) => {
  const transforms: string[] = [];

  if (props.width) transforms.push(`w_${props.width}`);
  if (props.height) transforms.push(`h_${props.height}`);
  if (props.crop) transforms.push(`c_${props.crop}`);
  if (resolvedFormat.value) transforms.push(`f_${resolvedFormat.value}`);
  if (resolvedQuality.value) transforms.push(`q_${resolvedQuality.value}`);
  if (props.transformations) transforms.push(props.transformations);
  if (extraTransforms) transforms.push(...extraTransforms);

  const transformString =
    transforms.length > 0 ? `${transforms.join(',')}/` : '';
  return `https://res.cloudinary.com/${resolvedCloudName.value}/${resourceType}/upload/${transformString}${publicId}`;
};

const transformedUrl = computed(() => {
  if (!src.value) return '';
  return buildUrl(props.resourceType, props.publicId);
});

const posterUrl = computed(() => {
  if (!props.posterPublicId || !resolvedCloudName.value) return undefined;
  return `https://res.cloudinary.com/${resolvedCloudName.value}/image/upload/f_auto,q_auto/${props.posterPublicId}`;
});

const documentMimeType = computed(() => props.documentType);

const componentClasses = computed(() => [
  'w-cloudinary',
  `w-cloudinary--${props.resourceType}`,
]);

const handleLoad = (event: Event) => {
  emit('load', event);
};

const handleError = (event: Event) => {
  emit('error', event);
};
</script>
