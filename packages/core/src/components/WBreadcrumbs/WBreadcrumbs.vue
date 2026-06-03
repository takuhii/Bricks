<template>
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <ol class="breadcrumbs__list">
      <li v-for="(item, index) in items" :key="index" class="breadcrumbs__item">
        <component
          :is="item.href ? 'a' : 'span'"
          :href="item.href"
          class="breadcrumbs__link"
          :class="{ 'breadcrumbs__link--current': index === items.length - 1 }"
          :aria-current="index === items.length - 1 ? 'page' : undefined"
          @click="handleClick(item, index, $event)"
        >
          {{ item.label }}
        </component>
        <span
          v-if="index < items.length - 1"
          class="breadcrumbs__separator"
          aria-hidden="true"
        >
          <svg
            class="breadcrumbs__arrow"
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 4L10 8L6 12"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </li>
    </ol>
  </nav>
</template>

<script lang="ts" setup>
interface BreadcrumbItem {
  label: string;
  href?: string;
  data?: Record<string, unknown>;
}

interface Props {
  items: BreadcrumbItem[];
}

defineProps<Props>();

const emit = defineEmits<{
  click: [item: BreadcrumbItem, index: number, event: Event];
}>();

const handleClick = (item: BreadcrumbItem, index: number, event: Event) => {
  emit('click', item, index, event);
};
</script>
