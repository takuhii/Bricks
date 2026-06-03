<script setup lang="ts">
import { ref, computed } from 'vue';
import { usePluginMessage, sendMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';
import type { NestedComponentNode, ExportedStructure } from '../../modules/structure-export/types';

const { addToast } = useToast();

type Step = 'idle' | 'preparing' | 'prepared' | 'exporting' | 'exported';

const step = ref<Step>('idle');
const components = ref<DisplayComp[]>([]);
const exportedStructure = ref<ExportedStructure | null>(null);
const exportedJson = ref('');
const generatedSfc = ref('');
const sfcComponentName = ref('');

interface DisplayComp {
  node: NestedComponentNode;
  depth: number;
  inline: boolean;
  skip: boolean;
  comment: string;
  commentOpen: boolean;
}

// Flatten the tree into a display list (only show children when parent is inline)
const displayList = computed(() => {
  const result: DisplayComp[] = [];
  function walk(nodes: NestedComponentNode[], depth: number) {
    for (const node of nodes) {
      const existing = components.value.find(
        (c) => c.node.componentId === node.componentId
      );
      const comp: DisplayComp = existing ?? {
        node,
        depth,
        inline: false,
        skip: false,
        comment: '',
        commentOpen: false,
      };
      comp.depth = depth;
      result.push(comp);

      // Only show children if parent is inline and not skipped
      if (comp.inline && !comp.skip && node.children.length > 0) {
        walk(node.children, depth + 1);
      }
    }
  }
  walk(
    components.value.map((c) => c.node),
    0
  );
  return result;
});

// Can export when all visible items are handled
const canExport = computed(() => {
  if (step.value !== 'prepared') return false;
  return displayList.value.every(
    (item) => item.node.isImplemented || item.inline || item.skip
  );
});

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'prepare-complete':
      step.value = 'prepared';
      components.value = flattenTree(msg.components as NestedComponentNode[], 0);
      addToast(`Found ${components.value.length} sub-components`, 'success');
      break;

    case 'prepare-error':
      step.value = 'idle';
      addToast(msg.message, 'error');
      break;

    case 'export-complete':
      step.value = 'exported';
      exportedStructure.value = msg.structure as ExportedStructure;
      exportedJson.value = JSON.stringify(msg.structure, null, 2);
      addToast('Export complete', 'success');
      break;

    case 'export-error':
      step.value = 'prepared';
      addToast(msg.message, 'error');
      break;

    case 'sfc-complete':
      generatedSfc.value = (msg as any).sfc;
      addToast('Vue SFC generated', 'success');
      break;

    case 'sfc-error':
      addToast((msg as any).message, 'error');
      break;
  }
});

function flattenTree(nodes: NestedComponentNode[], depth: number): DisplayComp[] {
  const result: DisplayComp[] = [];
  for (const node of nodes) {
    result.push({
      node,
      depth,
      inline: false,
      skip: false,
      comment: '',
      commentOpen: false,
    });
  }
  return result;
}

function handlePrepare() {
  step.value = 'preparing';
  sendMessage({ type: 'prepare-export' });
}

function handleExport() {
  step.value = 'exporting';

  const inlineComponents = components.value
    .filter((c) => c.inline)
    .map((c) => toKebabCase(c.node.figmaName));

  const skipComponents = components.value
    .filter((c) => c.skip)
    .map((c) => toKebabCase(c.node.figmaName));

  const componentComments: Record<string, string> = {};
  for (const comp of components.value) {
    if (comp.comment.trim()) {
      componentComments[toKebabCase(comp.node.figmaName)] = comp.comment.trim();
    }
  }

  sendMessage({
    type: 'export-structure',
    inlineComponents,
    skipComponents,
    componentComments,
  });
}

function handleView(comp: DisplayComp) {
  sendMessage({
    type: 'scroll-to-node',
    nodeId: comp.node.componentId,
    instanceId: comp.node.instanceId,
  });
}

function toggleInline(comp: DisplayComp) {
  comp.inline = !comp.inline;
  if (comp.inline) comp.skip = false;
}

function toggleSkip(comp: DisplayComp) {
  comp.skip = !comp.skip;
  if (comp.skip) comp.inline = false;
}

function handleCopy() {
  navigator.clipboard.writeText(exportedJson.value);
  addToast('Copied to clipboard', 'success');
}

function handleCopySfc() {
  navigator.clipboard.writeText(generatedSfc.value);
  addToast('SFC copied to clipboard', 'success');
}

function handleGenerateSfc() {
  if (!sfcComponentName.value.trim()) {
    addToast('Enter a component name first', 'error');
    return;
  }

  const inlineComponents = components.value
    .filter((c) => c.inline)
    .map((c) => toKebabCase(c.node.figmaName));

  const skipComponents = components.value
    .filter((c) => c.skip)
    .map((c) => toKebabCase(c.node.figmaName));

  const componentComments: Record<string, string> = {};
  for (const comp of components.value) {
    if (comp.comment.trim()) {
      componentComments[toKebabCase(comp.node.figmaName)] = comp.comment.trim();
    }
  }

  sendMessage({
    type: 'generate-sfc',
    componentName: sfcComponentName.value.trim(),
    inlineComponents,
    skipComponents,
    componentComments,
  });
}

function handleReset() {
  step.value = 'idle';
  components.value = [];
  exportedStructure.value = null;
  exportedJson.value = '';
}

function toKebabCase(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/gi, '')
    .toLowerCase();
}
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Export Component Structure</h2>
    <p class="text-xs text-gray-500">
      Select a COMPONENT or COMPONENT_SET in Figma, then export its structure as JSON.
    </p>

    <!-- Idle state -->
    <div v-if="step === 'idle' || step === 'preparing'">
      <button
        class="px-3 py-1.5 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 disabled:opacity-50"
        :disabled="step === 'preparing'"
        @click="handlePrepare"
      >
        {{ step === 'preparing' ? 'Scanning...' : 'Prepare to Export' }}
      </button>
    </div>

    <!-- Prepared state: dependency checklist -->
    <div v-if="step === 'prepared' || step === 'exporting'" class="space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-semibold text-gray-700">
          Sub-components ({{ components.length }})
        </h3>
        <button
          class="text-xs text-gray-400 hover:text-gray-600"
          @click="handleReset"
        >
          Reset
        </button>
      </div>

      <p class="text-xs text-gray-500">
        Mark unimplemented components as <strong>inline</strong> (expand in place) or <strong>skip</strong> (omit).
      </p>

      <!-- Component list -->
      <ul class="space-y-1 max-h-64 overflow-y-auto">
        <li
          v-for="(item, index) in displayList"
          :key="item.node.componentId + '-' + index"
          class="rounded border px-2 py-1.5"
          :class="[
            item.node.isImplemented
              ? 'border-green-200 bg-green-50'
              : item.skip
                ? 'border-gray-200 bg-gray-50 opacity-60'
                : 'border-amber-200 bg-amber-50',
          ]"
          :style="{ marginLeft: `${item.depth * 16}px` }"
        >
          <div class="flex items-center gap-2">
            <!-- Status icon -->
            <span
              class="text-xs font-bold"
              :class="item.node.isImplemented ? 'text-green-600' : 'text-amber-600'"
            >
              {{ item.node.isImplemented ? '✓' : '⚠' }}
            </span>

            <!-- Name -->
            <span class="text-xs font-medium flex-1 truncate">
              {{ item.node.figmaName }}
              <span v-if="item.node.vueName" class="text-gray-400 font-normal">
                → {{ item.node.vueName }}
              </span>
            </span>

            <!-- Actions -->
            <button
              class="text-xs text-blue-600 hover:text-blue-800"
              title="View in Figma"
              @click="handleView(item)"
            >
              👁
            </button>

            <template v-if="!item.node.isImplemented">
              <button
                class="text-xs px-1.5 py-0.5 rounded"
                :class="item.inline ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600 hover:bg-blue-50'"
                title="Include inline"
                @click="toggleInline(item)"
              >
                inline
              </button>
              <button
                class="text-xs px-1.5 py-0.5 rounded"
                :class="item.skip ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-600 hover:bg-red-50'"
                title="Skip this component"
                @click="toggleSkip(item)"
              >
                skip
              </button>
            </template>

            <button
              class="text-xs text-gray-400 hover:text-gray-600"
              title="Add comment"
              @click="item.commentOpen = !item.commentOpen"
            >
              💬
            </button>
          </div>

          <!-- Comment textarea -->
          <div v-if="item.commentOpen" class="mt-1.5">
            <textarea
              v-model="item.comment"
              class="w-full text-xs border border-gray-200 rounded p-1.5 resize-none"
              rows="2"
              placeholder="Add a note about this component..."
            />
          </div>
        </li>
      </ul>

      <!-- Export button -->
      <button
        class="px-3 py-1.5 bg-green-600 text-white text-xs rounded hover:bg-green-700 disabled:opacity-50"
        :disabled="!canExport || step === 'exporting'"
        @click="handleExport"
      >
        {{ step === 'exporting' ? 'Exporting...' : 'Export Structure' }}
      </button>

      <p v-if="!canExport && step === 'prepared'" class="text-xs text-amber-600">
        Handle all ⚠ components before exporting (inline or skip).
      </p>
    </div>

    <!-- Exported state: JSON output -->
    <div v-if="step === 'exported'" class="space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-xs font-semibold text-green-700">Export Complete</h3>
        <div class="flex gap-2">
          <button
            class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            @click="handleCopy"
          >
            Copy JSON
          </button>
          <button
            class="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
            @click="handleReset"
          >
            New Export
          </button>
        </div>
      </div>

      <!-- SFC Generator -->
      <div class="border border-purple-200 bg-purple-50 rounded p-3 space-y-2">
        <h4 class="text-xs font-semibold text-purple-700">Generate Vue SFC</h4>
        <p class="text-xs text-purple-600">
          Enter a name (without W prefix) to generate a ready-to-use component file.
        </p>
        <div class="flex gap-2">
          <input
            v-model="sfcComponentName"
            class="flex-1 text-xs border border-purple-200 rounded px-2 py-1"
            placeholder="e.g. SortDropdown"
            @keyup.enter="handleGenerateSfc"
          />
          <button
            class="text-xs px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
            :disabled="!sfcComponentName.trim()"
            @click="handleGenerateSfc"
          >
            Generate
          </button>
        </div>

        <div v-if="generatedSfc" class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="text-xs text-purple-700 font-medium">
              W{{ sfcComponentName }}.vue
            </span>
            <button
              class="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded hover:bg-purple-200"
              @click="handleCopySfc"
            >
              Copy SFC
            </button>
          </div>
          <pre class="text-xs bg-gray-900 text-purple-300 p-3 rounded overflow-auto max-h-64 font-mono">{{ generatedSfc }}</pre>
        </div>
      </div>

      <!-- JSON output -->
      <details class="group">
        <summary class="text-xs text-gray-500 cursor-pointer hover:text-gray-700">
          View raw JSON
        </summary>
        <pre class="text-xs bg-gray-900 text-green-400 p-3 rounded overflow-auto max-h-80 font-mono mt-2">{{ exportedJson }}</pre>
      </details>
    </div>
  </div>
</template>
