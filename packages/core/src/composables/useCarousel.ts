import { ref, onMounted, onUnmounted, type Ref } from 'vue';

export interface UseCarouselOptions {
  /** Total number of items */
  totalItems: number;
  /** Enable infinite loop */
  loop?: boolean;
  /** Starting index */
  startIndex?: number;
  /** Debounce delay for scroll sync (ms) */
  scrollDebounce?: number;
  /** Scroll offset in px (e.g. padding compensation) */
  scrollOffset?: number;
}

export interface UseCarouselReturn {
  /** Ref to bind to the scrollable track element */
  trackRef: Ref<HTMLElement | null>;
  /** Current active index */
  activeIndex: Ref<number>;
  /** Navigate to the next item */
  next: () => void;
  /** Navigate to the previous item */
  prev: () => void;
  /** Navigate to a specific index */
  goTo: (index: number) => void;
  /** Whether the previous button should be disabled */
  canGoPrev: () => boolean;
  /** Whether the next button should be disabled */
  canGoNext: () => boolean;
  /** Bind scroll listeners to the track element (called automatically on mount) */
  bindScroll: () => void;
  /** Unbind scroll listeners (called automatically on unmount) */
  unbindScroll: () => void;
}

export function useCarousel(options: UseCarouselOptions): UseCarouselReturn {
  const {
    loop = false,
    startIndex = 0,
    scrollDebounce = 100,
    scrollOffset = 0,
  } = options;

  const trackRef = ref<HTMLElement | null>(null);
  const activeIndex = ref(startIndex);

  function scrollToIndex(index: number) {
    if (!trackRef.value) return;
    const children = trackRef.value.children;
    if (index < 0 || index >= children.length) return;

    activeIndex.value = index;
    const target = children[index] as HTMLElement;

    if (typeof trackRef.value.scrollTo === 'function') {
      trackRef.value.scrollTo({
        left: target.offsetLeft - scrollOffset,
        behavior: 'smooth',
      });
    }
  }

  function next() {
    if (activeIndex.value < options.totalItems - 1) {
      scrollToIndex(activeIndex.value + 1);
    } else if (loop) {
      scrollToIndex(0);
    }
  }

  function prev() {
    if (activeIndex.value > 0) {
      scrollToIndex(activeIndex.value - 1);
    } else if (loop) {
      scrollToIndex(options.totalItems - 1);
    }
  }

  function goTo(index: number) {
    scrollToIndex(index);
  }

  function canGoPrev(): boolean {
    return loop || activeIndex.value > 0;
  }

  function canGoNext(): boolean {
    return loop || activeIndex.value < options.totalItems - 1;
  }

  // Sync activeIndex on manual scroll/swipe
  function handleScroll() {
    if (!trackRef.value) return;
    const children = trackRef.value.children;
    if (children.length === 0) return;

    const scrollLeft = trackRef.value.scrollLeft;
    let closest = 0;
    let closestDist = Infinity;

    for (let i = 0; i < children.length; i++) {
      const child = children[i] as HTMLElement;
      const dist = Math.abs(child.offsetLeft - scrollOffset - scrollLeft);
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
    scrollTimeout = setTimeout(handleScroll, scrollDebounce);
  }

  function bindScroll() {
    trackRef.value?.addEventListener('scroll', debouncedScroll, {
      passive: true,
    });
  }

  function unbindScroll() {
    trackRef.value?.removeEventListener('scroll', debouncedScroll);
    clearTimeout(scrollTimeout);
  }

  onMounted(bindScroll);
  onUnmounted(unbindScroll);

  return {
    trackRef,
    activeIndex,
    next,
    prev,
    goTo,
    canGoPrev,
    canGoNext,
    bindScroll,
    unbindScroll,
  };
}
