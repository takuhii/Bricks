<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    class="promo-item"
    :class="[
      { 'promo-item--image-only': !title && !$slots.default },
      { 'promo-item--horizontal': horizontal },
      { 'promo-item--link': href },
    ]"
    :style="bgStyle"
  >
    <div v-if="image" class="promo-item__image-wrap">
      <img
        :src="image"
        :alt="alt || title || ''"
        class="promo-item__image"
        loading="lazy"
      />
    </div>

    <div v-if="title || $slots.default || ctaText" class="promo-item__body">
      <span v-if="eyebrow" class="promo-item__eyebrow">{{ eyebrow }}</span>
      <h3 v-if="title" class="promo-item__title">{{ title }}</h3>
      <div v-if="$slots.default" class="promo-item__content">
        <slot />
      </div>
      <span v-if="ctaText" class="promo-item__cta">{{ ctaText }}</span>
    </div>
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

export interface PromoItemProps {
  image?: string;
  /** Alt text for the promo image */
  alt?: string;
  title?: string;
  eyebrow?: string;
  ctaText?: string;
  href?: string;
  bgColor?: string;
  textColor?: string;
  horizontal?: boolean;
}

const props = withDefaults(defineProps<PromoItemProps>(), {
  image: undefined,
  alt: undefined,
  title: undefined,
  eyebrow: undefined,
  ctaText: undefined,
  href: undefined,
  bgColor: undefined,
  textColor: undefined,
  horizontal: false,
});

const bgStyle = computed(() => {
  const styles: Record<string, string> = {};
  if (props.bgColor) styles.backgroundColor = props.bgColor;
  if (props.textColor) styles.color = props.textColor;
  return Object.keys(styles).length > 0 ? styles : undefined;
});
</script>
