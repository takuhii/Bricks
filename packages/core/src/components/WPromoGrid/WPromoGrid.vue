<template>
  <section
    class="promo-grid"
    :class="[`promo-grid--${layout}`]"
    :aria-label="ariaLabel"
  >
    <h2 v-if="title" class="promo-grid__title">{{ title }}</h2>
    <div class="promo-grid__grid">
      <slot />
    </div>
  </section>
</template>

<script lang="ts" setup>
export type PromoGridLayout = '2-col' | '1-2' | '2-1' | 'full' | '3-col';

export interface PromoGridProps {
  layout?: PromoGridLayout;
  title?: string;
  ariaLabel?: string;
}

withDefaults(defineProps<PromoGridProps>(), {
  layout: '2-col',
  title: undefined,
  ariaLabel: 'Promotional content',
});
</script>
