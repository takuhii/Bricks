<script setup lang="ts">
import { computed } from 'vue';

const props = defineProps<{
  current: number;
  total: number;
  label?: string;
}>();

const percent = computed(() => {
  if (props.total === 0) return 0;
  return Math.round((props.current / props.total) * 100);
});
</script>

<template>
  <div class="space-y-1">
    <div class="flex justify-between text-xs text-gray-600">
      <span>{{ label || 'Progress' }}</span>
      <span>{{ current }}/{{ total }} ({{ percent }}%)</span>
    </div>
    <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
      <div
        class="h-full bg-blue-600 rounded-full transition-all duration-300"
        :style="{ width: `${percent}%` }"
      />
    </div>
  </div>
</template>
