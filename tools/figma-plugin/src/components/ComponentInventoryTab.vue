<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { usePluginMessage, sendMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';
import type { AuditResult } from '../../modules/component-audit/types';

const { addToast } = useToast();

const loading = ref(false);
const auditResult = ref<AuditResult | null>(null);

const coverageLabel = computed(() => {
  if (!auditResult.value) return '';
  return `${auditResult.value.coveragePercent.toFixed(0)}%`;
});

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'audit-complete':
      loading.value = false;
      auditResult.value = msg.result;
      addToast('Component audit complete', 'success');
      break;
    case 'mappings-loaded':
      // Mappings loaded — could be used for future editing
      break;
    case 'error':
      loading.value = false;
      addToast(msg.message, 'error');
      break;
  }
});

onMounted(() => {
  sendMessage({ type: 'get-mappings' });
});

function runAudit() {
  loading.value = true;
  auditResult.value = null;
  sendMessage({ type: 'audit-components' });
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Component Inventory</h2>

    <button
      class="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 disabled:opacity-50"
      :disabled="loading"
      @click="runAudit"
    >
      Run Audit
    </button>

    <p v-if="loading" class="text-xs text-gray-500">Auditing components...</p>

    <div v-if="auditResult" class="space-y-3">
      <!-- Coverage -->
      <div class="flex items-center gap-2">
        <span class="text-xs font-medium text-gray-700">Coverage:</span>
        <span class="text-sm font-bold text-blue-600">{{ coverageLabel }}</span>
      </div>

      <!-- Matched -->
      <div v-if="auditResult.matched.length > 0">
        <h3 class="text-xs font-semibold text-green-700 mb-1">
          Matched ({{ auditResult.matched.length }})
        </h3>
        <ul class="text-xs space-y-0.5 max-h-32 overflow-y-auto">
          <li
            v-for="item in auditResult.matched"
            :key="item.figmaName"
            class="flex gap-2 px-2 py-0.5 bg-green-50 rounded"
          >
            <span class="text-green-800">{{ item.figmaName }}</span>
            <span class="text-gray-400">→</span>
            <span class="text-green-600">{{ item.vueName }}</span>
          </li>
        </ul>
      </div>

      <!-- Code Only -->
      <div v-if="auditResult.codeOnly.length > 0">
        <h3 class="text-xs font-semibold text-gray-700 mb-1">
          Code Only ({{ auditResult.codeOnly.length }})
        </h3>
        <ul class="text-xs space-y-0.5 max-h-32 overflow-y-auto">
          <li
            v-for="name in auditResult.codeOnly"
            :key="name"
            class="px-2 py-0.5 bg-gray-50 rounded text-gray-600"
          >
            {{ name }}
          </li>
        </ul>
      </div>

      <!-- Figma Only -->
      <div v-if="auditResult.figmaOnly.length > 0">
        <h3 class="text-xs font-semibold text-purple-700 mb-1">
          Figma Only ({{ auditResult.figmaOnly.length }})
        </h3>
        <ul class="text-xs space-y-0.5 max-h-32 overflow-y-auto">
          <li
            v-for="name in auditResult.figmaOnly"
            :key="name"
            class="px-2 py-0.5 bg-purple-50 rounded text-purple-600"
          >
            {{ name }}
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
