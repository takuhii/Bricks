<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="modal-overlay"
      :class="{ 'modal-overlay--visible': isVisible }"
      @click="handleOverlayClick"
    >
      <dialog
        ref="modalRef"
        class="modal"
        :class="[`modal--${size}`, { 'modal--visible': isVisible }]"
        :open="open || undefined"
        :aria-labelledby="ariaLabelledby"
        :aria-describedby="ariaDescribedby"
        @click.stop
        @keydown.tab="handleTab"
      >
        <div
          v-if="showHeader"
          class="modal__header"
          :class="{ 'modal__header--close-left': closePosition === 'left' }"
        >
          <button
            v-if="showCloseButton && closePosition === 'left'"
            class="modal__close"
            type="button"
            :aria-label="closeAriaLabel"
            @click="handleClose"
          >
            ✕
          </button>

          <div class="modal__title">
            <slot name="header">{{ title }}</slot>
          </div>

          <button
            v-if="showCloseButton && closePosition === 'right'"
            class="modal__close"
            type="button"
            :aria-label="closeAriaLabel"
            @click="handleClose"
          >
            ✕
          </button>
        </div>

        <div class="modal__content">
          <slot />
        </div>

        <div v-if="$slots.footer" class="modal__footer">
          <slot name="footer" />
        </div>
      </dialog>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { ref, nextTick, watch, onMounted, onUnmounted } from 'vue';

export type ModalSize = 'small' | 'medium' | 'large' | 'full';
export type ModalClosePosition = 'left' | 'right' | 'none';

export interface ModalProps {
  /** Whether the modal is open */
  open?: boolean;
  /** Size variant */
  size?: ModalSize;
  /** Header title text */
  title?: string;
  /** Show the header */
  showHeader?: boolean;
  /** Show the close button */
  showCloseButton?: boolean;
  /** Position of the close button */
  closePosition?: ModalClosePosition;
  /** Close when clicking the overlay */
  closeOnOverlayClick?: boolean;
  /** Close when pressing Escape */
  closeOnEscape?: boolean;
  /** Disable the focus trap */
  disableFocusTrap?: boolean;
  /** aria-labelledby */
  ariaLabelledby?: string;
  /** aria-describedby */
  ariaDescribedby?: string;
  /** Close button aria-label */
  closeAriaLabel?: string;
}

const props = withDefaults(defineProps<ModalProps>(), {
  open: false,
  size: 'medium',
  showHeader: true,
  showCloseButton: true,
  closePosition: 'right',
  closeOnOverlayClick: true,
  closeOnEscape: true,
  disableFocusTrap: false,
  closeAriaLabel: 'Close modal',
});

const emit = defineEmits<{
  'update:open': [value: boolean];
  close: [];
  opened: [];
  closed: [];
}>();

const modalRef = ref<HTMLElement | null>(null);
const isVisible = ref(false);
let previouslyFocused: HTMLElement | null = null;

const FOCUSABLE =
  'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

const handleClose = () => {
  emit('update:open', false);
  emit('close');
};

const handleOverlayClick = () => {
  if (props.closeOnOverlayClick) handleClose();
};

const handleEscapeKey = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && props.closeOnEscape && props.open)
    handleClose();
};

const handleTab = (event: KeyboardEvent) => {
  if (props.disableFocusTrap || !modalRef.value) return;

  const focusable = Array.from(
    modalRef.value.querySelectorAll<HTMLElement>(FOCUSABLE)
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

watch(
  () => props.open,
  async (newValue) => {
    if (newValue) {
      previouslyFocused = document.activeElement as HTMLElement;
      document.body.style.overflow = 'hidden';
      await nextTick();
      isVisible.value = true;

      // Auto-focus first focusable element inside modal
      await nextTick();
      if (!props.disableFocusTrap && modalRef.value) {
        const first = modalRef.value.querySelector<HTMLElement>(FOCUSABLE);
        first?.focus();
      }

      emit('opened');
    } else {
      isVisible.value = false;
      document.body.style.overflow = '';

      // Restore focus to previously focused element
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
