<template>
  <div
    class="toolbar"
    :class="[`toolbar--${variant}`]"
    role="toolbar"
    :aria-label="ariaLabel"
  >
    <div class="toolbar__inner">
      <div v-if="$slots.start" class="toolbar__left">
        <slot name="start" />
      </div>
      <div class="toolbar__right">
        <slot>
          <WIconLink
            v-for="(item, index) in items"
            :key="index"
            :icon="item.icon"
            :label="item.label"
            :href="item.href"
            :to="item.to"
            icon-position="left"
            size="small"
          />
        </slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import WIconLink from '../WIconLink/WIconLink.vue';

export type ToolbarVariant = 'dark' | 'light' | 'primary';

export interface ToolbarItem {
  icon: string;
  label: string;
  href?: string;
  to?: string | object;
}

export interface ToolbarProps {
  items?: ToolbarItem[];
  variant?: ToolbarVariant;
  ariaLabel?: string;
}

withDefaults(defineProps<ToolbarProps>(), {
  items: () => [],
  variant: 'dark',
  ariaLabel: 'Utility toolbar',
});
</script>
