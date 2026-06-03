<template>
  <WAccordionItem
    :label="label"
    :expanded="expanded"
    :id="id"
    @toggle="handleToggle"
  >
    <slot />
  </WAccordionItem>
</template>

<script lang="ts" setup>
import WAccordionItem from '../WAccordionItem/WAccordionItem.vue';

interface Props {
  label: string;
  expanded?: boolean;
  id?: string;
}

defineProps<Props>();

const emit = defineEmits<{
  toggle: [expanded: boolean];
}>();

const handleToggle = (id: string, expanded: boolean) => {
  emit('toggle', expanded);
};
</script>
