<template>
  <form
    class="form"
    :class="[`form--${spacing}`, { 'form--disabled': disabled }]"
    @submit="handleSubmit"
    @reset="handleReset"
  >
    <slot />
  </form>
</template>

<script lang="ts" setup>
type FormSpacing = 'compact' | 'default' | 'comfortable';

interface Props {
  spacing?: FormSpacing;
  disabled?: boolean;
}

withDefaults(defineProps<Props>(), {
  spacing: 'default',
  disabled: false,
});

const emit = defineEmits<{
  submit: [event: Event];
  reset: [event: Event];
}>();

const handleSubmit = (event: Event) => {
  emit('submit', event);
};

const handleReset = (event: Event) => {
  emit('reset', event);
};
</script>
