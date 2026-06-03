<script setup lang="ts">
import { onMounted } from 'vue';

const props = defineProps<{
  message: string;
  variant: 'success' | 'error';
}>();

const emit = defineEmits<{
  dismiss: [];
}>();

onMounted(() => {
  setTimeout(() => emit('dismiss'), 4000);
});
</script>

<template>
  <div
    :class="[
      'px-4 py-3 rounded-lg shadow-lg text-sm font-medium transition-all',
      variant === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200',
    ]"
    role="alert"
  >
    <div class="flex items-center gap-2">
      <span>{{ message }}</span>
      <button
        class="ml-auto text-current opacity-50 hover:opacity-100"
        aria-label="Dismiss"
        @click="emit('dismiss')"
      >
        ✕
      </button>
    </div>
  </div>
</template>
