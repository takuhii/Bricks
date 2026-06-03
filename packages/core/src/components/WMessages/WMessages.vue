<template>
  <div
    :class="[
      'messages',
      `messages--${intent}`,
      `messages--${size}`,
      { 'messages--icon': showIcon },
    ]"
    role="alert"
    :aria-live="intent === 'informative' ? 'polite' : 'assertive'"
  >
    <div v-if="showIcon" class="messages__icon">
      <WIcons :icon="iconName" :size="iconSize" :aria-hidden="true" />
    </div>

    <div class="messages__content">
      <div v-if="title" class="messages__title">
        {{ title }}
      </div>

      <div class="messages__message">
        <slot>{{ message }}</slot>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

type MessageIntent = 'informative' | 'positive' | 'negative' | 'notice';
type MessageSize = 'small' | 'medium' | 'large';
type IconSize = 'small' | 'medium' | 'large' | 'xlarge';

interface Props {
  intent?: MessageIntent;
  size?: MessageSize;
  title?: string;
  message?: string;
  icon?: string;
  hideIcon?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  intent: 'informative',
  size: 'medium',
  hideIcon: false,
});

const showIcon = computed(() => !props.hideIcon);

const iconName = computed(() => {
  if (props.icon) return props.icon;

  const iconMap: Record<MessageIntent, string> = {
    informative: 'mdi:information',
    positive: 'mdi:check-circle',
    negative: 'mdi:alert-circle',
    notice: 'mdi:alert',
  };

  return iconMap[props.intent];
});

const iconSize = computed((): IconSize => {
  const sizeMap: Record<MessageSize, IconSize> = {
    small: 'small',
    medium: 'medium',
    large: 'large',
  };

  return sizeMap[props.size];
});
</script>
