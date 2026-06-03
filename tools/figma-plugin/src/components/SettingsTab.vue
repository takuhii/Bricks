<script setup lang="ts">
import { usePluginMessage } from '../composables/usePluginMessage';
import { useToast } from '../composables/useToast';

const { addToast } = useToast();

usePluginMessage((msg) => {
  switch (msg.type) {
    case 'toast':
      addToast(msg.message, msg.variant);
      break;
  }
});
</script>

<template>
  <div class="space-y-4">
    <h2 class="text-base font-semibold">Settings</h2>

    <div class="space-y-2">
      <h3 class="text-xs font-medium text-gray-700">Icon Provider</h3>
      <div class="p-3 bg-green-50 border border-green-200 rounded">
        <p class="text-xs text-green-800 font-medium">Iconify (active)</p>
        <p class="text-xs text-green-600 mt-1">
          Icons are sourced from the Iconify API which provides access to 200,000+ open-source icons
          from 150+ collections. No API token or configuration required.
        </p>
      </div>
    </div>
  </div>
</template>
