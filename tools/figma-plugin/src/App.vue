<script setup lang="ts">
import { ref } from 'vue';
import TokenSyncTab from './components/TokenSyncTab.vue';
import ComponentInventoryTab from './components/ComponentInventoryTab.vue';
import IconManagementTab from './components/IconManagementTab.vue';
import ThemePreviewTab from './components/ThemePreviewTab.vue';
import ExportTab from './components/ExportTab.vue';
import SettingsTab from './components/SettingsTab.vue';
import Toast from './components/shared/Toast.vue';
import { useToast } from './composables/useToast';

const tabs = [
  { id: 'tokens', label: 'Tokens' },
  { id: 'components', label: 'Components' },
  { id: 'export', label: 'Export' },
  { id: 'icons', label: 'Icons' },
  { id: 'themes', label: 'Themes' },
  { id: 'settings', label: 'Settings' },
] as const;

type TabId = (typeof tabs)[number]['id'];

const activeTab = ref<TabId>('tokens');
const { toasts, removeToast } = useToast();
</script>

<template>
  <div class="flex flex-col h-screen bg-white text-gray-900 text-sm">
    <!-- Tab navigation -->
    <nav class="flex border-b border-gray-200 px-2 pt-2 shrink-0">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="[
          'px-3 py-2 text-xs font-medium rounded-t transition-colors',
          activeTab === tab.id
            ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600'
            : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50',
        ]"
        @click="activeTab = tab.id"
      >
        {{ tab.label }}
      </button>
    </nav>

    <!-- Tab content -->
    <main class="flex-1 overflow-y-auto p-4">
      <TokenSyncTab v-if="activeTab === 'tokens'" />
      <ComponentInventoryTab v-if="activeTab === 'components'" />
      <ExportTab v-if="activeTab === 'export'" />
      <IconManagementTab v-if="activeTab === 'icons'" />
      <ThemePreviewTab v-if="activeTab === 'themes'" />
      <SettingsTab v-if="activeTab === 'settings'" />
    </main>

    <!-- Toast notifications -->
    <div class="fixed bottom-4 right-4 flex flex-col gap-2 z-50">
      <Toast
        v-for="toast in toasts"
        :key="toast.id"
        :message="toast.message"
        :variant="toast.variant"
        @dismiss="removeToast(toast.id)"
      />
    </div>
  </div>
</template>
