<template>
  <component
    :is="headingLevel"
    :class="['page-title', `page-title--${variant}`]"
  >
    <slot />
  </component>
</template>

<script lang="ts" setup>
type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
type TitleVariant = 'default' | 'display' | 'section';

interface Props {
  headingLevel?: HeadingLevel;
  variant?: TitleVariant;
}

withDefaults(defineProps<Props>(), {
  headingLevel: 'h1',
  variant: 'default',
});
</script>
