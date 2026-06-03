<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    class="content-panel"
    :class="[`content-panel--${variant}`, { 'content-panel--clickable': href }]"
  >
    <div v-if="$slots.badge" class="content-panel__badge">
      <slot name="badge" />
    </div>

    <div v-if="image" class="content-panel__image-wrap">
      <img
        :src="image"
        :alt="alt"
        class="content-panel__image"
        loading="lazy"
      />
      <div v-if="$slots.overlay" class="content-panel__overlay">
        <slot name="overlay" />
      </div>
    </div>

    <div class="content-panel__body">
      <div v-if="eyebrow" class="content-panel__eyebrow">{{ eyebrow }}</div>
      <div v-if="title" class="content-panel__title">{{ title }}</div>
      <div v-if="$slots.default" class="content-panel__content">
        <slot />
      </div>
      <div v-if="subtitle" class="content-panel__subtitle">{{ subtitle }}</div>
    </div>
  </component>
</template>

<script lang="ts" setup>
export type ContentPanelVariant = 'default' | 'primary' | 'dark' | 'light';

export interface ContentPanelProps {
  variant?: ContentPanelVariant;
  image?: string;
  /** Alt text for the panel image */
  alt?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  href?: string;
}

withDefaults(defineProps<ContentPanelProps>(), {
  variant: 'default',
  image: undefined,
  alt: '',
  eyebrow: undefined,
  title: undefined,
  subtitle: undefined,
  href: undefined,
});
</script>
