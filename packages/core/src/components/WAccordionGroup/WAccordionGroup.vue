<template>
  <div class="accordion-group" :class="`accordion-group--${variant}`">
    <slot />
  </div>
</template>

<script lang="ts" setup>
import { provide, ref, computed, watch } from 'vue';

type ExpansionMode = 'single' | 'multiple' | 'toggle';
type AccordionVariant = 'default' | 'bordered' | 'filled';

interface Props {
  mode?: ExpansionMode;
  variant?: AccordionVariant;
  expanded?: string[];
}

const props = withDefaults(defineProps<Props>(), {
  mode: 'multiple',
  variant: 'default',
  expanded: () => [],
});

const emit = defineEmits<{
  change: [expanded: string[]];
}>();

const expandedItems = ref<string[]>([...props.expanded]);

// Watch for external changes to expanded prop
watch(
  () => props.expanded,
  (newExpanded) => {
    expandedItems.value = [...newExpanded];
  },
  { deep: true }
);

const toggleItem = (itemId: string) => {
  const currentIndex = expandedItems.value.indexOf(itemId);

  if (props.mode === 'single' || props.mode === 'toggle') {
    // Single/Toggle mode: only one item can be open
    expandedItems.value = currentIndex === -1 ? [itemId] : [];
  } else if (currentIndex === -1) {
    // Multiple mode: add item to expanded list
    expandedItems.value.push(itemId);
  } else {
    // Multiple mode: remove item from expanded list
    expandedItems.value.splice(currentIndex, 1);
  }

  emit('change', [...expandedItems.value]);
};

const isExpanded = (itemId: string) => {
  return expandedItems.value.includes(itemId);
};

// Provide context to child accordion items
provide('accordionGroup', {
  toggleItem,
  isExpanded,
  variant: computed(() => props.variant),
});
</script>
