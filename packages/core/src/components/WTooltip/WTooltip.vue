<template>
  <span
    class="w-tooltip"
    @mouseenter="onMouseEnter"
    @mouseleave="onMouseLeave"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
    @keydown.escape="hide"
  >
    <span
      class="w-tooltip__trigger"
      :aria-describedby="!asLabel && isVisible ? tooltipId : undefined"
      :aria-labelledby="asLabel && isVisible ? tooltipId : undefined"
    >
      <slot />
    </span>

    <div
      v-if="isVisible"
      :id="tooltipId"
      :role="asLabel ? undefined : 'tooltip'"
      :aria-hidden="asLabel ? undefined : true"
      :class="tooltipClasses"
    >
      <slot name="content">{{ content }}</slot>
    </div>
  </span>
</template>

<script lang="ts" setup>
import { ref, computed, useId, onUnmounted } from 'vue';

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right';
export type TooltipTrigger = 'hover' | 'focus';

export interface TooltipProps {
  /** Tooltip text content */
  content?: string;
  /** Placement relative to trigger */
  placement?: TooltipPlacement;
  /** Trigger types */
  trigger?: TooltipTrigger[];
  /** Delay before showing (ms) */
  showDelay?: number;
  /** Delay before hiding (ms) */
  hideDelay?: number;
  /** Use as accessible label instead of description */
  asLabel?: boolean;
}

const props = withDefaults(defineProps<TooltipProps>(), {
  placement: 'top',
  trigger: () => ['hover', 'focus'],
  showDelay: 200,
  hideDelay: 0,
  asLabel: false,
});

const isVisible = ref(false);
const tooltipId = useId();

let showTimer: ReturnType<typeof setTimeout> | undefined;
let hideTimer: ReturnType<typeof setTimeout> | undefined;

const tooltipClasses = computed(() => [
  'w-tooltip__panel',
  `w-tooltip__panel--${props.placement}`,
]);

const show = () => {
  clearTimeout(hideTimer);
  if (props.showDelay > 0) {
    showTimer = setTimeout(() => {
      isVisible.value = true;
    }, props.showDelay);
  } else {
    isVisible.value = true;
  }
};

const hide = () => {
  clearTimeout(showTimer);
  if (props.hideDelay > 0) {
    hideTimer = setTimeout(() => {
      isVisible.value = false;
    }, props.hideDelay);
  } else {
    isVisible.value = false;
  }
};

const onMouseEnter = () => {
  if (props.trigger.includes('hover')) show();
};

const onMouseLeave = () => {
  if (props.trigger.includes('hover')) hide();
};

const onFocusIn = () => {
  if (props.trigger.includes('focus')) show();
};

const onFocusOut = () => {
  if (props.trigger.includes('focus')) hide();
};

onUnmounted(() => {
  clearTimeout(showTimer);
  clearTimeout(hideTimer);
});

defineExpose({ show, hide });
</script>
