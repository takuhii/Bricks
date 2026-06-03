<script setup lang="ts">
import type { TokenDiffEntry } from '../../../modules/token-sync/types';

defineProps<{
  entries: TokenDiffEntry[];
}>();

const categoryLabels: Record<string, string> = {
  'matching': 'Matching',
  'figma-differs': 'Figma Differs',
  'code-differs': 'Code Differs',
  'figma-only': 'Figma Only',
  'code-only': 'Code Only',
};

const categoryColors: Record<string, string> = {
  'matching': 'text-green-700 bg-green-50',
  'figma-differs': 'text-orange-700 bg-orange-50',
  'code-differs': 'text-blue-700 bg-blue-50',
  'figma-only': 'text-purple-700 bg-purple-50',
  'code-only': 'text-gray-700 bg-gray-50',
};
</script>

<template>
  <div class="space-y-1">
    <div
      v-for="entry in entries"
      :key="entry.tokenPath"
      class="flex items-center gap-2 px-2 py-1 rounded text-xs font-mono"
    >
      <span
        :class="['px-1.5 py-0.5 rounded text-[10px] font-sans font-medium', categoryColors[entry.category]]"
      >
        {{ categoryLabels[entry.category] }}
      </span>
      <span class="flex-1 truncate">{{ entry.tokenPath }}</span>
      <span v-if="entry.figmaValue" class="text-orange-600 truncate max-w-24">{{ entry.figmaValue }}</span>
      <span v-if="entry.figmaValue && entry.codeValue" class="text-gray-400">→</span>
      <span v-if="entry.codeValue" class="text-blue-600 truncate max-w-24">{{ entry.codeValue }}</span>
    </div>
  </div>
</template>
