<template>
  <Transition name="back-to-top">
    <button
      v-show="isVisible"
      class="back-to-top"
      :class="[`back-to-top--${size}`, `back-to-top--${variant}`]"
      type="button"
      :aria-label="ariaLabel"
      @click="scrollToTop"
    >
      <slot>
        <WIcons icon="mdi:chevron-up" :size="iconSize" />
      </slot>
    </button>
  </Transition>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type BackToTopSize = 'small' | 'medium' | 'large';
export type BackToTopVariant = 'primary' | 'dark' | 'light';

export interface BackToTopProps {
  /** Scroll distance in pixels before the button appears */
  threshold?: number;
  /** Smooth or instant scroll behaviour */
  behavior?: ScrollBehavior;
  /** Button size */
  size?: BackToTopSize;
  /** Visual variant */
  variant?: BackToTopVariant;
  /** Accessible label */
  ariaLabel?: string;
}

const props = withDefaults(defineProps<BackToTopProps>(), {
  threshold: 400,
  behavior: 'smooth',
  size: 'medium',
  variant: 'primary',
  ariaLabel: 'Back to top',
});

const isVisible = ref(false);

const iconSize = computed(() => {
  const map = { small: 'small', medium: 'medium', large: 'large' } as const;
  return map[props.size];
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: props.behavior });
}

function handleScroll() {
  isVisible.value = window.scrollY > props.threshold;
}

let ticking = false;

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      handleScroll();
      ticking = false;
    });
    ticking = true;
  }
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  handleScroll();
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>
