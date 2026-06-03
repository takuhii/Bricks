<template>
  <section
    class="carousel"
    :aria-label="ariaLabel"
    aria-roledescription="carousel"
  >
    <h2 v-if="title" class="carousel__title">{{ title }}</h2>

    <div class="carousel__viewport">
      <button
        v-if="showArrows && totalPages > 1"
        class="carousel__arrow carousel__arrow--prev"
        :disabled="!loop && currentPage === 0"
        aria-label="Previous"
        @click="prevPage"
      >
        <WIcons icon="mdi:chevron-left" size="medium" />
      </button>

      <div
        ref="track"
        class="carousel__track"
        :class="[`carousel__track--${perView}-view`]"
        @scroll="handleScroll"
      >
        <slot />
      </div>

      <button
        v-if="showArrows && totalPages > 1"
        class="carousel__arrow carousel__arrow--next"
        :disabled="!loop && currentPage >= totalPages - 1"
        aria-label="Next"
        @click="nextPage"
      >
        <WIcons icon="mdi:chevron-right" size="medium" />
      </button>
    </div>

    <div v-if="showDots && totalPages > 1" class="carousel__dots">
      <button
        v-for="i in totalPages"
        :key="i"
        type="button"
        class="carousel__dot"
        :class="{ 'carousel__dot--active': i - 1 === currentPage }"
        :aria-label="`Go to page ${i}`"
        @click="goToPage(i - 1)"
      />
    </div>

    <div v-if="$slots.cta" class="carousel__cta">
      <slot name="cta" />
    </div>
  </section>
</template>

<script lang="ts" setup>
import {
  ref,
  computed,
  onMounted,
  onUnmounted,
  useSlots,
  type VNode,
} from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type CarouselPerView = 1 | 2 | 3 | 4;

export interface CarouselProps {
  title?: string;
  perView?: CarouselPerView;
  loop?: boolean;
  showArrows?: boolean;
  showDots?: boolean;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<CarouselProps>(), {
  title: undefined,
  perView: 3,
  loop: false,
  showArrows: true,
  showDots: true,
  ariaLabel: 'Content carousel',
});

const slots = useSlots();
const track = ref<HTMLElement | null>(null);
const currentPage = ref(0);

const totalItems = computed(() => {
  const children = slots.default?.({});
  if (!children) return 0;
  return children.reduce((count: number, vnode: VNode) => {
    if (Array.isArray(vnode.children)) return count + vnode.children.length;
    return count + 1;
  }, 0);
});

const totalPages = computed(() => {
  if (totalItems.value <= props.perView) return 1;
  return Math.ceil(totalItems.value / props.perView);
});

function scrollToPage(page: number) {
  if (!track.value) return;
  const children = track.value.children;
  if (children.length === 0) return;

  const itemsPerPage = props.perView;
  const targetIndex = Math.min(page * itemsPerPage, children.length - 1);
  const targetEl = children[targetIndex] as HTMLElement;

  currentPage.value = page;
  if (typeof track.value.scrollTo === 'function') {
    track.value.scrollTo({ left: targetEl.offsetLeft, behavior: 'smooth' });
  }
}

function nextPage() {
  if (currentPage.value < totalPages.value - 1) {
    scrollToPage(currentPage.value + 1);
  } else if (props.loop) {
    scrollToPage(0);
  }
}

function prevPage() {
  if (currentPage.value > 0) {
    scrollToPage(currentPage.value - 1);
  } else if (props.loop) {
    scrollToPage(totalPages.value - 1);
  }
}

function goToPage(page: number) {
  scrollToPage(page);
}

// Sync currentPage on manual scroll
function handleScroll() {
  if (!track.value) return;
  const children = track.value.children;
  if (children.length === 0) return;

  const scrollLeft = track.value.scrollLeft;
  const itemWidth = (children[0] as HTMLElement).offsetWidth;
  const itemsPerPage = props.perView;
  const page = Math.round(scrollLeft / (itemWidth * itemsPerPage));
  currentPage.value = Math.min(page, totalPages.value - 1);
}

let scrollTimeout: ReturnType<typeof setTimeout>;
function debouncedScroll() {
  if (typeof clearTimeout === 'function') clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(handleScroll, 100);
}

onMounted(() => {
  track.value?.addEventListener('scroll', debouncedScroll, { passive: true });
});

onUnmounted(() => {
  track.value?.removeEventListener('scroll', debouncedScroll);
  if (typeof clearTimeout === 'function') clearTimeout(scrollTimeout);
});
</script>
