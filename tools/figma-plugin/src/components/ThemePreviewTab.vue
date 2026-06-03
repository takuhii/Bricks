<script setup lang="ts">
import { ref } from 'vue';
import { usePluginMessage, sendMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';

const { addToast } = useToast();

const currentTheme = ref<string>('default');
const switching = ref(false);
const warnings = ref<string[]>([]);

const themes = [
  { id: default, label: 'Bricks' },
  { id: 'solar', label: 'Solar' },
];

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'theme-switched':
      switching.value = false;
      currentTheme.value = msg.themeId;
      addToast(`Switched to ${msg.themeId}`, 'success');
      break;
    case 'theme-warning':
      warnings.value.push(msg.message);
      break;
    case 'error':
      switching.value = false;
      addToast(msg.message, 'error');
      break;
  }
});

function switchTheme(themeId: string) {
  if (themeId === currentTheme.value) return;
  switching.value = true;
  warnings.value = [];
  sendMessage({ type: 'switch-theme', themeId });
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Theme Preview</h2>

    <!-- Theme selector -->
    <div class="flex gap-2">
      <button
        v-for="theme in themes"
        :key="theme.id"
        class="px-3 py-1.5 text-xs rounded border transition-colors"
        :class="
          currentTheme === theme.id
            ? 'bg-blue-600 text-white border-blue-600'
            : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
        "
        :disabled="switching"
        @click="switchTheme(theme.id)"
      >
        {{ theme.label }}
      </button>
    </div>

    <p v-if="switching" class="text-xs text-gray-500">Switching theme...</p>

    <!-- Current theme indicator -->
    <div class="flex items-center gap-2 p-2 bg-gray-50 rounded border border-gray-200">
      <span class="w-3 h-3 rounded-full bg-blue-500"></span>
      <span class="text-xs text-gray-700">
        Current theme: <strong>{{ currentTheme }}</strong>
      </span>
    </div>

    <!-- Font warnings -->
    <div v-if="warnings.length > 0" class="space-y-1">
      <h3 class="text-xs font-medium text-orange-700">Font Warnings</h3>
      <ul class="list-disc list-inside text-xs text-orange-600">
        <li v-for="(warning, i) in warnings" :key="i">{{ warning }}</li>
      </ul>
    </div>
  </div>
</template>
