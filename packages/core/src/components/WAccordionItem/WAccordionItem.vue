<template>
  <div
    class="accordion-item"
    :class="{ 'accordion-item--expanded': isItemExpanded }"
  >
    <button
      class="accordion-item__header"
      :aria-expanded="isItemExpanded"
      :aria-controls="contentId"
      @click="toggle"
      @keydown="handleKeydown"
    >
      <span class="accordion-item__label">{{ label }}</span>
      <span
        class="accordion-item__icon"
        :class="{ 'accordion-item__icon--expanded': isItemExpanded }"
      >
        <WIcons icon="mdi:chevron-down" size="small" />
      </span>
    </button>
    <div
      :id="contentId"
      ref="contentWrapper"
      class="accordion-item__content"
      :aria-hidden="!isItemExpanded"
    >
      <div class="accordion-item__content-inner">
        <slot />
      </div>
    </div>
  </div>
</template>

<script lang="ts">
let accordionItemUid = 0;
</script>

<script lang="ts" setup>
import {
  ref,
  nextTick,
  onMounted,
  watch,
  inject,
  computed,
  type ComputedRef,
} from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export interface Props {
  label: string;
  id?: string;
  expanded?: boolean;
}

interface AccordionGroupContext {
  toggleItem: (itemId: string) => void;
  isExpanded: (itemId: string) => boolean;
  variant: ComputedRef<string>;
}

const props = withDefaults(defineProps<Props>(), {
  expanded: false,
});

const emit = defineEmits<{
  toggle: [id: string, expanded: boolean];
}>();

const contentWrapper = ref<HTMLElement>();
const itemId = props.id || `accordion-item-${++accordionItemUid}`;
const contentId = `accordion-content-${itemId}`;

// Internal state for standalone mode
const internalExpanded = ref(props.expanded);

// Inject accordion group context
const accordionGroup = inject<AccordionGroupContext | null>(
  'accordionGroup',
  null
);

// Determine if this item is expanded
const isItemExpanded = computed(() => {
  if (accordionGroup) {
    return accordionGroup.isExpanded(itemId);
  }
  return internalExpanded.value;
});

const animateHeight = async (expand: boolean) => {
  if (!contentWrapper.value) return;

  const element = contentWrapper.value;
  const inner = element.querySelector(
    '.accordion-item__content-inner'
  ) as HTMLElement;

  if (expand) {
    // Expanding
    element.style.height = '0px';
    element.style.overflow = 'hidden';

    await nextTick();

    const targetHeight = inner.scrollHeight;
    element.style.transition = 'height 0.25s ease-out';
    element.style.height = `${targetHeight}px`;

    // Clean up after animation
    setTimeout(() => {
      element.style.height = 'auto';
      element.style.overflow = 'visible';
    }, 250);
  } else {
    // Collapsing
    const currentHeight = inner.scrollHeight;
    element.style.height = `${currentHeight}px`;
    element.style.overflow = 'hidden';
    element.style.transition = 'height 0.25s ease-out';

    await nextTick();

    element.style.height = '0px';
  }
};

const toggle = async () => {
  const wasExpanded = isItemExpanded.value;

  if (accordionGroup) {
    accordionGroup.toggleItem(itemId);
  } else {
    internalExpanded.value = !internalExpanded.value;
  }

  emit('toggle', itemId, !wasExpanded);

  // Animate after state change
  await nextTick();
  animateHeight(!wasExpanded);
};

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggle();
  }
};

// Watch for external prop changes in standalone mode
watch(
  () => props.expanded,
  (newValue) => {
    if (!accordionGroup) {
      const wasExpanded = internalExpanded.value;
      internalExpanded.value = newValue;
      if (wasExpanded !== newValue) {
        nextTick(() => animateHeight(newValue));
      }
    }
  }
);

// Watch for group state changes
watch(isItemExpanded, (newValue, oldValue) => {
  if (newValue !== oldValue) {
    animateHeight(newValue);
  }
});

onMounted(() => {
  if (contentWrapper.value) {
    // Set initial state without animation
    if (isItemExpanded.value) {
      contentWrapper.value.style.height = 'auto';
    } else {
      contentWrapper.value.style.height = '0px';
      contentWrapper.value.style.overflow = 'hidden';
    }
  }
});
</script>
