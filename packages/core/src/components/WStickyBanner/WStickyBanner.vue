<template>
  <div
    v-if="visible"
    ref="bannerRef"
    class="sticky-banner"
    :class="[`sticky-banner--${variant}`, { 'sticky-banner--stuck': isStuck }]"
    :style="bgStyle"
    role="banner"
    :aria-label="ariaLabel"
  >
    <div class="sticky-banner__inner">
      <slot>
        <a v-if="href" :href="href" class="sticky-banner__link">
          <span v-if="text" class="sticky-banner__text">{{ text }}</span>
          <WIcons
            v-if="showArrow"
            icon="mdi:chevron-right"
            size="small"
            class="sticky-banner__arrow"
          />
        </a>
        <span v-else class="sticky-banner__text">{{ text }}</span>
      </slot>
    </div>

    <button
      v-if="dismissible"
      class="sticky-banner__close"
      aria-label="Dismiss banner"
      @click="dismiss"
    >
      <WIcons icon="mdi:close" size="small" />
    </button>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type StickyBannerVariant = 'primary' | 'dark' | 'custom';

export interface StickyBannerProps {
  text?: string;
  href?: string;
  showArrow?: boolean;
  variant?: StickyBannerVariant;
  bgColor?: string;
  textColor?: string;
  bgImage?: string;
  dismissible?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<StickyBannerProps>(), {
  text: undefined,
  href: undefined,
  showArrow: true,
  variant: 'primary',
  bgColor: undefined,
  textColor: undefined,
  bgImage: undefined,
  dismissible: false,
  ariaLabel: 'Promotional banner',
});

const emit = defineEmits<{
  dismiss: [];
}>();

const visible = ref(true);
const isStuck = ref(false);
const bannerRef = ref<HTMLElement | null>(null);

const bgStyle = computed(() => {
  if (props.variant !== 'custom') return undefined;
  const styles: Record<string, string> = {};
  if (props.bgColor) styles.backgroundColor = props.bgColor;
  if (props.textColor) styles.color = props.textColor;
  if (props.bgImage) {
    styles.backgroundImage = `url(${props.bgImage})`;
    styles.backgroundSize = 'cover';
    styles.backgroundPosition = 'center';
  }
  return Object.keys(styles).length > 0 ? styles : undefined;
});

function dismiss() {
  visible.value = false;
  emit('dismiss');
}

let observer: IntersectionObserver | null = null;
let sentinel: HTMLElement | null = null;

onMounted(() => {
  if (!bannerRef.value || typeof IntersectionObserver === 'undefined') return;

  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (entry) isStuck.value = !entry.isIntersecting;
    },
    { threshold: 0 }
  );

  // Create a sentinel div at the banner's position
  sentinel = document.createElement('div');
  sentinel.style.height = '1px';
  sentinel.style.position = 'absolute';
  sentinel.style.top = '0';
  sentinel.style.left = '0';
  sentinel.style.width = '100%';
  sentinel.style.pointerEvents = 'none';
  bannerRef.value.parentElement?.insertBefore(sentinel, bannerRef.value);
  observer.observe(sentinel);
});

onUnmounted(() => {
  observer?.disconnect();
  sentinel?.remove();
});
</script>
