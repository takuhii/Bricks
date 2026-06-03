<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="drawer-overlay"
      :class="{ 'drawer-overlay--visible': isVisible }"
      @click="handleOverlayClick"
    >
      <dialog
        ref="drawerRef"
        class="drawer"
        :class="[
          `drawer--${placement}`,
          `drawer--${size}`,
          { 'drawer--visible': isVisible },
        ]"
        :open="open || undefined"
        :aria-labelledby="ariaLabelledby"
        :aria-describedby="ariaDescribedby"
        @click.stop
        @keydown.tab="handleTab"
      >
        <div v-if="showHeader" class="drawer__header">
          <div class="drawer__title">
            <slot name="header">
              {{ title }}
            </slot>
          </div>
          <button
            v-if="showCloseButton"
            class="drawer__close"
            type="button"
            :aria-label="closeAriaLabel"
            @click="handleClose"
          >
            ✕
          </button>
        </div>

        <div class="drawer__content">
          <slot />
        </div>

        <div v-if="$slots.footer" class="drawer__footer">
          <slot name="footer" />
        </div>
      </dialog>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { ref, nextTick, watch, onMounted, onUnmounted } from 'vue';

type DrawerPlacement = 'left' | 'right' | 'top' | 'bottom';
type DrawerSize = 'small' | 'medium' | 'large' | 'full';

interface Props {
  open?: boolean;
  placement?: DrawerPlacement;
  size?: DrawerSize;
  title?: string;
  showHeader?: boolean;
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  ariaLabelledby?: string;
  ariaDescribedby?: string;
  closeAriaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  open: false,
  placement: 'right',
  size: 'medium',
  showHeader: true,
  showCloseButton: true,
  closeOnOverlayClick: true,
  closeOnEscape: true,
  closeAriaLabel: 'Close drawer',
});

const emit = defineEmits<{
  'update:open': [value: boolean];
  close: [];
  opened: [];
  closed: [];
}>();

const isVisible = ref(false);

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
const drawerRef = ref<HTMLElement | null>(null);
let previouslyFocused: HTMLElement | null = null;

const handleClose = () => {
  emit('update:open', false);
  emit('close');
};

const handleOverlayClick = () => {
  if (props.closeOnOverlayClick) {
    handleClose();
  }
};

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnEscape && props.open) {
    handleClose();
  }
};

const handleTab = (event: KeyboardEvent) => {
  if (!drawerRef.value) return;
  const focusable = Array.from(
    drawerRef.value.querySelectorAll<HTMLElement>(FOCUSABLE)
  );
  if (focusable.length === 0) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last?.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first?.focus();
  }
};

// Handle visibility animation
watch(
  () => props.open,
  async (newValue) => {
    if (newValue) {
      previouslyFocused = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      await nextTick();
      isVisible.value = true;

      await nextTick();
      if (drawerRef.value) {
        const first = drawerRef.value.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus();
      }

      emit('opened');
    } else {
      isVisible.value = false;
      document.body.style.overflow = '';

      setTimeout(() => {
        previouslyFocused?.focus();
        previouslyFocused = null;
        emit('closed');
      }, 300);
    }
  }
);

onMounted(() => {
  document.addEventListener('keydown', handleEscapeKey);

  // Set initial visibility if drawer is open
  if (props.open) {
    nextTick(() => {
      isVisible.value = true;
    });
  }
});

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscapeKey);
  document.body.style.overflow = '';
});
</script>
