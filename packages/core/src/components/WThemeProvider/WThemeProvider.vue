<template>
  <div :style="cssVars">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { defaultTheme } from '../../themes/index';
import type { BrandTheme } from '../../themes/index';

const props = withDefaults(defineProps<{ theme?: BrandTheme }>(), {
  theme: () => defaultTheme,
});

const cssVars = computed(() => ({
  '--brand-primary': props.theme.colorPrimary,
  '--brand-primary-dark': props.theme.colorPrimaryDark,
  '--brand-primary-light': props.theme.colorPrimaryLight,
  '--brand-primary-active': props.theme.colorPrimaryActive,
  '--brand-primary-light-bg': props.theme.colorPrimaryLightBg,
  '--brand-primary-a10': props.theme.colorPrimaryAlpha10,
  '--brand-primary-a15': props.theme.colorPrimaryAlpha15,
  '--brand-primary-a08': props.theme.colorPrimaryAlpha8,
  '--font-heading': props.theme.fontHeading,
  '--font-body': props.theme.fontBody,
}));
</script>
