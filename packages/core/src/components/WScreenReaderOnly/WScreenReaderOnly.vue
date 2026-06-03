<template>
  <span :id="id" class="w-screen-reader-only">
    <slot />
  </span>
</template>

<script lang="ts" setup>
export interface ScreenReaderOnlyProps {
  /**
   * Element ID
   */
  id?: string;
}

defineProps<ScreenReaderOnlyProps>();
</script>
