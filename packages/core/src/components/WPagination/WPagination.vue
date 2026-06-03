<template>
  <nav class="w-pagination" :class="paginationClasses" aria-label="Pagination">
    <ul class="w-pagination__list">
      <!-- First page button -->
      <li v-if="showFirstLast" class="w-pagination__item">
        <WIconButton
          icon="mdi:chevron-double-left"
          :disabled="currentPage === 1"
          ariaLabel="Go to first page"
          :size="buttonSize"
          variant="ghost"
          @click="goToPage(1)"
        />
      </li>

      <!-- Previous page button -->
      <li class="w-pagination__item">
        <WIconButton
          icon="mdi:chevron-left"
          :disabled="currentPage === 1"
          ariaLabel="Go to previous page"
          :size="buttonSize"
          variant="ghost"
          @click="goToPage(currentPage - 1)"
        />
      </li>

      <!-- Page numbers -->
      <li v-for="page in visiblePages" :key="page" class="w-pagination__item">
        <WButton
          v-if="page !== '...'"
          :variant="page === currentPage ? 'primary' : 'ghost'"
          :size="buttonSize"
          :aria-label="`Go to page ${page}`"
          :aria-current="page === currentPage ? 'page' : undefined"
          @click="goToPage(page as number)"
        >
          {{ page }}
        </WButton>
        <span v-else class="w-pagination__ellipsis" aria-hidden="true">
          ...
        </span>
      </li>

      <!-- Next page button -->
      <li class="w-pagination__item">
        <WIconButton
          icon="mdi:chevron-right"
          :disabled="currentPage === totalPages"
          ariaLabel="Go to next page"
          :size="buttonSize"
          variant="ghost"
          @click="goToPage(currentPage + 1)"
        />
      </li>

      <!-- Last page button -->
      <li v-if="showFirstLast" class="w-pagination__item">
        <WIconButton
          icon="mdi:chevron-double-right"
          :disabled="currentPage === totalPages"
          ariaLabel="Go to last page"
          :size="buttonSize"
          variant="ghost"
          @click="goToPage(totalPages)"
        />
      </li>
    </ul>
  </nav>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WButton from '../WButton/WButton.vue';
import WIconButton from '../WIconButton/WIconButton.vue';

export type PaginationSize = 'small' | 'medium' | 'large';

export interface PaginationProps {
  /**
   * Current page number
   */
  page: number;

  /**
   * Total number of items
   */
  totalItems: number;

  /**
   * Number of items per page
   */
  pageSize: number;

  /**
   * Number of sibling pages to show around current page
   */
  siblings?: number;

  /**
   * Number of boundary pages to show at start/end
   */
  boundaries?: number;

  /**
   * Show first/last page buttons
   */
  showFirstLast?: boolean;

  /**
   * Size variant
   */
  size?: PaginationSize;
}

const props = withDefaults(defineProps<PaginationProps>(), {
  siblings: 1,
  boundaries: 1,
  showFirstLast: false,
  size: 'medium',
});

const emit = defineEmits<{
  'page-change': [page: number];
}>();

const currentPage = computed(() => props.page);
const totalPages = computed(() => Math.ceil(props.totalItems / props.pageSize));

const paginationClasses = computed(() => [
  'w-pagination',
  `w-pagination--${props.size}`,
]);

const buttonSize = computed(() => {
  // Map pagination size to button size
  switch (props.size) {
    case 'small':
      return 'small';
    case 'large':
      return 'large';
    default:
      return 'medium';
  }
});

const visiblePages = computed(() => {
  const pages: (number | string)[] = [];
  const { siblings, boundaries } = props;
  const total = totalPages.value;
  const current = currentPage.value;

  if (total <= 7) {
    // Show all pages if total is small
    for (let i = 1; i <= total; i++) {
      pages.push(i);
    }
    return pages;
  }

  // Always show first boundary pages
  for (let i = 1; i <= boundaries; i++) {
    pages.push(i);
  }

  // Calculate start and end of sibling range
  const siblingStart = Math.max(current - siblings, boundaries + 1);
  const siblingEnd = Math.min(current + siblings, total - boundaries);

  // Add ellipsis before siblings if needed
  if (siblingStart > boundaries + 1) {
    pages.push('...');
  }

  // Add sibling pages
  for (let i = siblingStart; i <= siblingEnd; i++) {
    if (i > boundaries && i <= total - boundaries) {
      pages.push(i);
    }
  }

  // Add ellipsis after siblings if needed
  if (siblingEnd < total - boundaries) {
    pages.push('...');
  }

  // Always show last boundary pages
  for (let i = total - boundaries + 1; i <= total; i++) {
    if (i > boundaries) {
      pages.push(i);
    }
  }

  return pages;
});

const goToPage = (page: number) => {
  if (page >= 1 && page <= totalPages.value && page !== currentPage.value) {
    emit('page-change', page);
  }
};
</script>
