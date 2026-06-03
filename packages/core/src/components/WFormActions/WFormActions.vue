<template>
  <div class="form-actions" :class="[`form-actions--${alignment}`]">
    <slot />
  </div>
</template>

<script lang="ts" setup>
type ActionAlignment = 'left' | 'right' | 'center' | 'space-between';

interface Props {
  alignment?: ActionAlignment;
}

withDefaults(defineProps<Props>(), {
  alignment: 'left',
});
</script>
