<template>
  <section
    class="content-strip"
    :class="[`content-strip--${columns}-col`]"
    :aria-label="ariaLabel"
  >
    <div class="content-strip__inner">
      <h2 v-if="title" class="content-strip__title">{{ title }}</h2>

      <div class="content-strip__grid">
        <slot />
      </div>

      <div v-if="$slots.cta" class="content-strip__cta">
        <slot name="cta" />
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
export type ContentStripColumns = 1 | 2 | 3 | 4;

export interface ContentStripProps {
  columns?: ContentStripColumns;
  title?: string;
  ariaLabel?: string;
}

withDefaults(defineProps<ContentStripProps>(), {
  columns: 3,
  title: undefined,
  ariaLabel: 'Featured content',
});
</script>
