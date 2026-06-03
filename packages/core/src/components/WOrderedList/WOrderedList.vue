<template>
  <ol
    class="ordered-list"
    :class="[`ordered-list--${variant}`, `ordered-list--${size}`]"
  >
    <li v-for="(item, index) in items" :key="index" class="ordered-list__item">
      <slot name="item" :item="item" :index="index">
        {{ item }}
      </slot>
    </li>
  </ol>
</template>

<script lang="ts" setup>
type OrderedListVariant = 'default' | 'compact' | 'comfortable';
type OrderedListSize = 'small' | 'medium' | 'large';

interface Props {
  items?: (string | number)[];
  variant?: OrderedListVariant;
  size?: OrderedListSize;
}

withDefaults(defineProps<Props>(), {
  items: () => [],
  variant: 'default',
  size: 'medium',
});
</script>
