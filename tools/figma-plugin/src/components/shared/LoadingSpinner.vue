<script setup lang="ts">
defineProps<{
  size?: 'sm' | 'md' | 'lg';
}>();
</script>

<template>
  <div
    :class="[
      'animate-spin rounded-full border-2 border-gray-200 border-t-blue-600',
      size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-8 h-8' : 'w-6 h-6',
    ]"
    role="status"
    aria-label="Loading"
  />
</template>
