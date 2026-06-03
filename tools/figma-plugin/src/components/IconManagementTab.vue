<script setup lang="ts">
import { ref } from 'vue';
import { usePluginMessage, sendMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';
import type { IconifyIconResult, BulkUpdateProgress } from '../../modules/icon-manager/types';

const { addToast } = useToast();

const query = ref('');
const prefix = ref('');
const results = ref<IconifyIconResult[]>([]);
const searching = ref(false);
const bulkProgress = ref<BulkUpdateProgress | null>(null);

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'icons-search-complete':
      searching.value = false;
      results.value = msg.icons;
      break;
    case 'icon-created':
      addToast(`Icon "${msg.name}" created`, 'success');
      break;
    case 'bulk-update-progress':
      bulkProgress.value = msg.progress;
      break;
    case 'bulk-update-complete':
      bulkProgress.value = msg.progress;
      addToast(`Bulk update complete: ${msg.progress.successes} icons`, 'success');
      break;
    case 'error':
      searching.value = false;
      addToast(msg.message, 'error');
      break;
  }
});

function searchIcons() {
  if (!query.value.trim()) return;
  searching.value = true;
  results.value = [];
  sendMessage({
    type: 'search-icons',
    query: query.value.trim(),
    ...(prefix.value.trim() ? { prefix: prefix.value.trim() } : {}),
  });
}

function createIcon(icon: IconifyIconResult) {
  sendMessage({ type: 'create-icon', icon });
}

function bulkUpdate() {
  bulkProgress.value = { current: 0, total: 0, currentIcon: '', successes: 0, failures: [] };
  sendMessage({ type: 'bulk-update-icons' });
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Icon Management</h2>

    <!-- Search -->
    <div class="space-y-2">
      <div class="flex gap-2">
        <input
          v-model="query"
          type="text"
          placeholder="Search icons..."
          class="flex-1 px-3 py-1.5 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
          @keyup.enter="searchIcons"
        />
        <button
          class="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 disabled:opacity-50"
          :disabled="searching || !query.trim()"
          @click="searchIcons"
        >
          {{ searching ? 'Searching...' : 'Search' }}
        </button>
      </div>

      <div class="flex gap-2 text-xs">
        <input
          v-model="prefix"
          type="text"
          placeholder="Collection prefix (optional, e.g. mdi, lucide)"
          class="flex-1 px-2 py-1 border border-gray-300 rounded text-xs"
        />
      </div>
    </div>

    <!-- Results grid -->
    <div v-if="results.length > 0" class="space-y-2">
      <p class="text-xs text-gray-500">{{ results.length }} icons found</p>
      <div class="grid grid-cols-6 gap-2">
        <button
          v-for="icon in results"
          :key="`${icon.prefix}:${icon.name}`"
          class="flex flex-col items-center gap-1 p-2 border border-gray-200 rounded hover:border-blue-400 hover:bg-blue-50 transition-colors"
          :title="`${icon.prefix}:${icon.name}`"
          @click="createIcon(icon)"
        >
          <svg
            class="w-5 h-5"
            :viewBox="`0 0 ${icon.width || 24} ${icon.height || 24}`"
            xmlns="http://www.w3.org/2000/svg"
            v-html="icon.body"
          />
          <span class="text-[10px] text-gray-500 truncate w-full text-center">{{ icon.name }}</span>
        </button>
      </div>
    </div>

    <!-- Bulk update -->
    <div class="pt-2 border-t border-gray-200">
      <button
        class="px-3 py-1.5 bg-gray-600 text-white text-xs rounded hover:bg-gray-700"
        @click="bulkUpdate"
      >
        Bulk Update Icons
      </button>
    </div>

    <!-- Bulk progress -->
    <div v-if="bulkProgress" class="text-xs text-gray-600">
      Bulk update: {{ bulkProgress.current }}/{{ bulkProgress.total }} — {{ bulkProgress.currentIcon }}
    </div>
  </div>
</template>
