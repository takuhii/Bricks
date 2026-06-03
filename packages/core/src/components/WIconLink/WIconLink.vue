<template>
  <component
    :is="tag"
    :href="href"
    :to="to"
    class="icon-link"
    :class="[`icon-link--${iconPosition}`, `icon-link--${size}`]"
    @click="handleClick"
  >
    <WIcons
      :icon="icon"
      :size="iconSize"
      class="icon-link__icon"
      :aria-hidden="true"
    />
    <span class="icon-link__label">
      <slot>{{ label }}</slot>
    </span>
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

export type IconLinkPosition = 'top' | 'bottom' | 'left' | 'right';
export type IconLinkSize = 'small' | 'medium' | 'large';

export interface IconLinkProps {
  icon: string;
  label?: string;
  href?: string;
  to?: string | object;
  iconPosition?: IconLinkPosition;
  size?: IconLinkSize;
  external?: boolean;
}

const props = withDefaults(defineProps<IconLinkProps>(), {
  label: undefined,
  href: undefined,
  to: undefined,
  iconPosition: 'top',
  size: 'medium',
  external: false,
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const tag = computed(() => {
  if (props.to) return 'router-link';
  if (props.href) return 'a';
  return 'button';
});

const iconSize = computed(() => {
  const map = { small: 'small', medium: 'medium', large: 'large' } as const;
  return map[props.size];
});

function handleClick(event: MouseEvent) {
  emit('click', event);
}
</script>
