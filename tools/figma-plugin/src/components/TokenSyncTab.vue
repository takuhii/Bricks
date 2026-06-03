<script setup lang="ts">
import { ref } from 'vue';
import { usePluginMessage, sendMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';
import DiffView from './shared/DiffView.vue';
import type { SyncResult, TokenDiffEntry } from '../../modules/token-sync/types';

const { addToast } = useToast();

const loading = ref(false);
const syncResult = ref<SyncResult | null>(null);
const previewDiffs = ref<TokenDiffEntry[]>([]);
const showPreview = ref(false);

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'sync-pull-complete':
      loading.value = false;
      syncResult.value = msg.result;
      addToast('Token pull complete', 'success');
      break;
    case 'sync-push-complete':
      loading.value = false;
      syncResult.value = msg.result;
      addToast('Token push complete', 'success');
      break;
    case 'sync-preview-complete':
      loading.value = false;
      previewDiffs.value = msg.diffs;
      showPreview.value = true;
      break;
    case 'error':
      loading.value = false;
      addToast(msg.message, 'error');
      break;
  }
});

function pullTokens() {
  loading.value = true;
  syncResult.value = null;
  showPreview.value = false;
  sendMessage({ type: 'sync-tokens-pull' });
}

function pushTokens() {
  // Push is disabled for now — button shown but not functional
}

function previewSync() {
  loading.value = true;
  showPreview.value = false;
  sendMessage({ type: 'sync-preview' });
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Token Sync</h2>

    <div class="flex gap-2">
      <button
        class="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 disabled:opacity-50"
        :disabled="loading"
        @click="pullTokens"
      >
        Pull Tokens
      </button>
      <button
        class="px-3 py-1.5 bg-gray-400 text-white text-xs rounded cursor-not-allowed opacity-50"
        disabled
        @click="pushTokens"
      >
        Push Tokens
      </button>
      <button
        class="px-3 py-1.5 bg-purple-600 text-white text-xs rounded hover:bg-purple-700 disabled:opacity-50"
        :disabled="loading"
        @click="previewSync"
      >
        Preview
      </button>
    </div>

    <p v-if="loading" class="text-xs text-gray-500">Syncing...</p>

    <!-- Sync Results -->
    <div v-if="syncResult" class="space-y-2 p-3 bg-gray-50 rounded border border-gray-200">
      <h3 class="text-xs font-semibold text-gray-700">Sync Results</h3>
      <div class="grid grid-cols-3 gap-2 text-xs">
        <div class="text-center">
          <span class="block text-lg font-bold text-green-600">{{ syncResult.created }}</span>
          <span class="text-gray-500">Created</span>
        </div>
        <div class="text-center">
          <span class="block text-lg font-bold text-blue-600">{{ syncResult.updated }}</span>
          <span class="text-gray-500">Updated</span>
        </div>
        <div class="text-center">
          <span class="block text-lg font-bold text-gray-400">{{ syncResult.unchanged }}</span>
          <span class="text-gray-500">Unchanged</span>
        </div>
      </div>

      <!-- Warnings -->
      <div v-if="syncResult.warnings.length > 0" class="mt-2">
        <h4 class="text-xs font-medium text-orange-700">Warnings</h4>
        <ul class="list-disc list-inside text-xs text-orange-600 mt-1">
          <li v-for="(warning, i) in syncResult.warnings" :key="i">{{ warning }}</li>
        </ul>
      </div>
    </div>

    <!-- Preview Diff View -->
    <div v-if="showPreview && previewDiffs.length > 0" class="space-y-2">
      <h3 class="text-xs font-semibold text-gray-700">Preview ({{ previewDiffs.length }} tokens)</h3>
      <div class="max-h-64 overflow-y-auto border border-gray-200 rounded p-2">
        <DiffView :entries="previewDiffs" />
      </div>
    </div>

    <p v-if="showPreview && previewDiffs.length === 0" class="text-xs text-gray-500">
      No differences found — tokens are in sync.
    </p>
  </div>
</template>
