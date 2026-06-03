<template>
  <aside
    class="filter-sidebar"
    :class="[`filter-sidebar--${variant}`]"
    aria-label="Filter products"
  >
    <div class="filter-sidebar__header">
      <div class="filter-sidebar__title-row">
        <h2 class="filter-sidebar__title">{{ title }}</h2>
        <WLink
          v-if="showClear"
          class="filter-sidebar__clear"
          @click="handleClear"
        >
          {{ clearLabel }}
        </WLink>
      </div>
      <p v-if="resultCount !== undefined" class="filter-sidebar__count">
        {{ resultCount.toLocaleString() }} {{ resultLabel }}
      </p>
    </div>

    <WAccordionGroup class="filter-sidebar__groups">
      <WAccordionItem
        v-for="group in filters"
        :key="group.id"
        :label="group.label"
        :id="group.id"
      >
        <div class="filter-sidebar__options">
          <WCheckbox
            v-for="option in group.options"
            :key="option.id"
            :label="formatOptionLabel(option)"
            :modelValue="isSelected(group.id, option.id)"
            @update:modelValue="toggleOption(group.id, option.id, $event)"
          />
        </div>
      </WAccordionItem>
    </WAccordionGroup>

    <slot />
  </aside>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WAccordionGroup from '../WAccordionGroup/WAccordionGroup.vue';
import WAccordionItem from '../WAccordionItem/WAccordionItem.vue';
import WCheckbox from '../WCheckbox/WCheckbox.vue';
import WLink from '../WLink/WLink.vue';

export type FilterSidebarVariant = 'default' | 'compact';

export interface FilterOption {
  /** Unique identifier for this option */
  id: string;
  /** Display label */
  label: string;
  /** Optional result count for this option */
  count?: number;
}

export interface FilterGroup {
  /** Unique identifier for this filter group */
  id: string;
  /** Display label for the group header */
  label: string;
  /** Available options within this group */
  options: FilterOption[];
}

export interface FilterSidebarProps {
  /** Array of filter groups to display */
  filters: FilterGroup[];
  /** Currently selected values — keyed by group ID, values are arrays of option IDs */
  modelValue?: Record<string, string[]>;
  /** Total result count to display */
  resultCount?: number;
  /** Sidebar title */
  title?: string;
  /** Label for the clear button */
  clearLabel?: string;
  /** Label for results (e.g. "results", "products") */
  resultLabel?: string;
  /** Whether to show the clear all button */
  showClear?: boolean;
  /** Visual variant */
  variant?: FilterSidebarVariant;
}

const props = withDefaults(defineProps<FilterSidebarProps>(), {
  modelValue: () => ({}),
  title: 'Filter by',
  clearLabel: 'Clear all',
  resultLabel: 'results',
  showClear: true,
  variant: 'default',
});

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, string[]>];
  clear: [];
}>();

const selectedValues = computed(() => props.modelValue);

function isSelected(groupId: string, optionId: string): boolean {
  return selectedValues.value[groupId]?.includes(optionId) ?? false;
}

function toggleOption(groupId: string, optionId: string, checked: boolean) {
  const current = { ...selectedValues.value };
  const groupValues = [...(current[groupId] ?? [])];

  if (checked) {
    groupValues.push(optionId);
  } else {
    const index = groupValues.indexOf(optionId);
    if (index > -1) groupValues.splice(index, 1);
  }

  if (groupValues.length > 0) {
    current[groupId] = groupValues;
  } else {
    delete current[groupId];
  }

  emit('update:modelValue', current);
}

function handleClear() {
  emit('update:modelValue', {});
  emit('clear');
}

function formatOptionLabel(option: FilterOption): string {
  if (option.count !== undefined) {
    return `${option.label} (${option.count})`;
  }
  return option.label;
}
</script>

<style scoped lang="scss">
@use '@takuhii/bricks-tokens/scss' as *;

.filter-sidebar {
  display: block;

  &__header {
    margin-bottom: $token-space-4;
  }

  &__title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__title {
    font-family: $token-font-family-heading;
    font-size: $token-font-size-lg;
    font-weight: $token-font-weight-bold;
    margin: 0;
  }

  &__count {
    font-size: $token-font-size-sm;
    color: $token-color-text-muted;
    margin: $token-space-1 0 0;
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: $token-space-3;
  }

  &--compact &__title {
    font-size: $token-font-size-base;
  }

  &--compact &__options {
    gap: $token-space-2;
  }
}
</style>
