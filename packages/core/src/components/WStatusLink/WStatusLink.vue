<template>
  <WIconLink
    :icon="currentState.icon"
    :label="currentState.label"
    :href="currentState.href"
    :to="currentState.to"
    :icon-position="iconPosition"
    :size="size"
    @click="handleClick"
  >
    <template v-if="$slots.default" #default>
      <slot :active="isActive" :state="currentState" />
    </template>
  </WIconLink>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIconLink from '../WIconLink/WIconLink.vue';
import type {
  IconLinkPosition,
  IconLinkSize,
} from '../WIconLink/WIconLink.vue';

export interface StatusLinkState {
  /** Icon to display in this state */
  icon: string;
  /** Label text in this state */
  label: string;
  /** Link URL in this state */
  href?: string;
  /** Vue Router route in this state */
  to?: string | object;
}

export interface StatusLinkProps {
  /** Whether the active state is enabled */
  active?: boolean;
  /** Configuration for the inactive/default state */
  inactiveState: StatusLinkState;
  /** Configuration for the active state */
  activeState: StatusLinkState;
  /** Icon position relative to label */
  iconPosition?: IconLinkPosition;
  /** Size variant */
  size?: IconLinkSize;
}

const props = withDefaults(defineProps<StatusLinkProps>(), {
  active: false,
  iconPosition: 'top',
  size: 'medium',
});

const emit = defineEmits<{
  click: [event: MouseEvent, active: boolean];
}>();

const isActive = computed(() => props.active);

const currentState = computed(() =>
  isActive.value ? props.activeState : props.inactiveState
);

function handleClick(event: MouseEvent) {
  emit('click', event, isActive.value);
}
</script>
