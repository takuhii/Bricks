<template>
  <ul
    class="unordered-list"
    :class="[`unordered-list--${variant}`, `unordered-list--${size}`]"
  >
    <li
      v-for="(item, index) in items"
      :key="index"
      class="unordered-list__item"
    >
      <slot name="item" :item="item" :index="index">
        {{ item }}
      </slot>
    </li>
  </ul>
</template>

<script lang="ts" setup>
type UnorderedListVariant = 'default' | 'compact' | 'comfortable';
type UnorderedListSize = 'small' | 'medium' | 'large';

interface Props {
  items?: (string | number)[];
  variant?: UnorderedListVariant;
  size?: UnorderedListSize;
}

withDefaults(defineProps<Props>(), {
  items: () => [],
  variant: 'default',
  size: 'medium',
});
</script>
