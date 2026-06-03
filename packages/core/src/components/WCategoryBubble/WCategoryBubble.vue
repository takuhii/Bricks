<template>
  <component
    :is="href ? 'a' : 'div'"
    :href="href"
    class="category-bubble"
    :class="[`category-bubble--${size}`]"
    @click="href ? $emit('click', $event) : undefined"
  >
    <div class="category-bubble__image-wrap">
      <img
        :src="image"
        :alt="label"
        class="category-bubble__image"
        loading="lazy"
      />
    </div>
    <span class="category-bubble__label">{{ label }}</span>
  </component>
</template>

<script lang="ts" setup>
export type CategoryBubbleSize = 'small' | 'medium' | 'large';

export interface CategoryBubbleProps {
  image: string;
  label: string;
  href?: string;
  size?: CategoryBubbleSize;
}

withDefaults(defineProps<CategoryBubbleProps>(), {
  href: undefined,
  size: 'medium',
});

defineEmits<{
  click: [event: MouseEvent];
}>();
</script>
