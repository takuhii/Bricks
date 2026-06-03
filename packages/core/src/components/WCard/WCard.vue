<template>
  <div
    class="card"
    :class="[`card--${variant}`, { 'card--interactive': interactive }]"
    :role="interactive ? 'button' : undefined"
    :tabindex="interactive ? 0 : undefined"
    @click="handleClick"
    @keydown="handleKeydown"
  >
    <div v-if="$slots.media" class="card__media">
      <slot name="media" />
    </div>

    <div class="card__content">
      <div v-if="$slots.header" class="card__header">
        <slot name="header" />
      </div>

      <div class="card__body">
        <slot />
      </div>

      <div v-if="$slots.actions" class="card__actions">
        <slot name="actions" />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
type CardVariant = 'elevated' | 'outlined' | 'filled';

interface Props {
  variant?: CardVariant;
  interactive?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'elevated',
  interactive: false,
});

const emit = defineEmits<{
  click: [event: Event];
}>();

const handleClick = (event: Event) => {
  if (props.interactive) {
    emit('click', event);
  }
};

const handleKeydown = (event: KeyboardEvent) => {
  if (props.interactive && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    emit('click', event);
  }
};
</script>
