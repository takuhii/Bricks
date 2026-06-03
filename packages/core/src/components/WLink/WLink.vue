<template>
  <component
    :is="tag"
    :class="[
      'link',
      `link--${variant}`,
      { 'link--external': external && !hideExternalIcon },
    ]"
    :href="href"
    :to="to"
    :target="target"
    :rel="rel"
    :aria-label="ariaLabel"
    @click="handleClick"
  >
    <slot />

    <WIcons
      v-if="external && !hideExternalIcon"
      icon="mdi:open-in-new"
      size="small"
      class="link__external-icon"
      :aria-hidden="true"
    />
  </component>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

type LinkVariant = 'default' | 'inverse' | 'standalone';
type LinkTarget = '_self' | '_blank' | '_parent' | '_top';

interface Props {
  href?: string;
  to?: string | object;
  variant?: LinkVariant;
  external?: boolean;
  hideExternalIcon?: boolean;
  target?: LinkTarget;
  rel?: string;
  ariaLabel?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  external: false,
  hideExternalIcon: false,
  target: '_self',
});

const emit = defineEmits<{
  click: [event: Event];
}>();

const tag = computed(() => {
  if (props.to) return 'router-link';
  if (props.href) return 'a';
  return 'button';
});

const target = computed(() => {
  if (props.external) return '_blank';
  return props.target;
});

const rel = computed(() => {
  if (props.external) {
    return props.rel
      ? `${props.rel} noopener noreferrer`
      : 'noopener noreferrer';
  }
  return props.rel;
});

const handleClick = (event: Event) => {
  emit('click', event);
};
</script>
