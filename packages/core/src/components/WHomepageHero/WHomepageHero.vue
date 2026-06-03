<template>
  <section
    class="homepage-hero"
    :class="[`homepage-hero--${columns}-col`]"
    :style="heroStyle"
    :aria-label="ariaLabel"
  >
    <div class="homepage-hero__content">
      <slot name="banner" />
    </div>

    <!-- Desktop grid -->
    <section class="homepage-hero__cards" aria-label="Featured products">
      <slot />
    </section>

    <!-- Mobile carousel -->
    <section
      class="homepage-hero__carousel"
      aria-label="Featured products"
      aria-roledescription="carousel"
    >
      <div ref="track" class="homepage-hero__carousel-track">
        <slot />
      </div>
      <div class="homepage-hero__carousel-nav">
        <button
          class="homepage-hero__carousel-btn"
          :disabled="activeIndex === 0"
          aria-label="Previous"
          @click="prev"
        >
          <WIcons icon="mdi:chevron-left" size="medium" />
        </button>
        <span class="homepage-hero__carousel-dots">
          <button
            v-for="i in totalCards"
            :key="i"
            type="button"
            class="homepage-hero__carousel-dot"
            :class="{
              'homepage-hero__carousel-dot--active': i - 1 === activeIndex,
            }"
            :aria-label="`Go to card ${i}`"
            @click="goTo(i - 1)"
          />
        </span>
        <button
          class="homepage-hero__carousel-btn"
          :disabled="activeIndex >= totalCards - 1"
          aria-label="Next"
          @click="next"
        >
          <WIcons icon="mdi:chevron-right" size="medium" />
        </button>
      </div>
    </section>
  </section>
</template>

<script lang="ts" setup>
import {
  computed,
  ref,
  onMounted,
  onUnmounted,
  useSlots,
  type VNode,
} from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type HeroColumns = 2 | 3 | 4;

export interface HomepageHeroProps {
  backgroundImage?: string;
  columns?: HeroColumns;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<HomepageHeroProps>(), {
  backgroundImage: undefined,
  columns: 4,
  ariaLabel: 'Homepage hero',
});

const heroStyle = computed(() => {
  if (!props.backgroundImage) return undefined;
  return {
    '--hero-bg-image': `url(${props.backgroundImage})`,
  };
});

const slots = useSlots();
const track = ref<HTMLElement | null>(null);
const activeIndex = ref(0);

const totalCards = computed(() => {
  const children = slots.default?.({});
  if (!children) return 0;
  return children.reduce((count: number, vnode: VNode) => {
    if (Array.isArray(vnode.children)) return count + vnode.children.length;
    return count + 1;
  }, 0);
});

function scrollToCard(index: number) {
  if (!track.value) return;
  const cards = track.value.children;
  if (index < 0 || index >= cards.length) return;
  activeIndex.value = index;
  const card = cards[index] as HTMLElement;
  if (typeof track.value.scrollTo === 'function') {
    track.value.scrollTo({ left: card.offsetLeft - 12, behavior: 'smooth' });
  }
}

function prev() {
  scrollToCard(activeIndex.value - 1);
}

function next() {
  scrollToCard(activeIndex.value + 1);
}

function goTo(index: number) {
  scrollToCard(index);
}

// Sync activeIndex when user swipes manually
function handleScroll() {
  if (!track.value) return;
  const cards = track.value.children;
  const scrollLeft = track.value.scrollLeft;
  let closest = 0;
  let closestDist = Infinity;
  for (let i = 0; i < cards.length; i++) {
    const card = cards[i] as HTMLElement;
    const dist = Math.abs(card.offsetLeft - 12 - scrollLeft);
    if (dist < closestDist) {
      closestDist = dist;
      closest = i;
    }
  }
  activeIndex.value = closest;
}

let scrollTimeout: ReturnType<typeof setTimeout>;
function debouncedScroll() {
  clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(handleScroll, 100);
}

onMounted(() => {
  track.value?.addEventListener('scroll', debouncedScroll, { passive: true });
});

onUnmounted(() => {
  track.value?.removeEventListener('scroll', debouncedScroll);
  clearTimeout(scrollTimeout);
});
</script>
