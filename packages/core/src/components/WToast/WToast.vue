<template>
  <div
    v-if="visible"
    :class="componentClasses"
    :role="role"
    :aria-live="ariaLive"
  >
    <div v-if="$slots.icon" class="w-toast__icon" aria-hidden="true">
      <slot name="icon" />
    </div>

    <div class="w-toast__content">
      <p v-if="title" class="w-toast__title">{{ title }}</p>
      <div class="w-toast__message">
        <slot />
      </div>
    </div>

    <div v-if="$slots.action" class="w-toast__actions">
      <slot name="action" />
    </div>

    <button
      v-if="dismissible"
      class="w-toast__close"
      aria-label="Dismiss"
      @click="dismiss"
    >
      <slot name="closeIcon">&times;</slot>
    </button>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

export type ToastIntent = 'informative' | 'positive' | 'negative' | 'notice';

export interface ToastProps {
  /** Visual intent / severity */
  intent?: ToastIntent;
  /** Optional title */
  title?: string;
  /** Show close button */
  dismissible?: boolean;
  /** Auto-hide after N milliseconds (0 = no auto-hide) */
  autoHideDuration?: number;
  /** ARIA role */
  role?: 'status' | 'alert';
  /** ARIA live region behaviour */
  ariaLive?: 'polite' | 'assertive' | 'off';
}

const props = withDefaults(defineProps<ToastProps>(), {
  intent: 'informative',
  dismissible: true,
  autoHideDuration: 6000,
  role: 'status',
  ariaLive: 'polite',
});

const emit = defineEmits<{
  dismiss: [];
}>();

const visible = ref(true);
let timer: ReturnType<typeof setTimeout> | undefined;

const componentClasses = computed(() => [
  'w-toast',
  `w-toast--${props.intent}`,
]);

const dismiss = () => {
  visible.value = false;
  clearTimeout(timer);
  emit('dismiss');
};

onMounted(() => {
  if (props.autoHideDuration > 0) {
    timer = setTimeout(dismiss, props.autoHideDuration);
  }
});

onUnmounted(() => {
  clearTimeout(timer);
});

defineExpose({ dismiss });
</script>
