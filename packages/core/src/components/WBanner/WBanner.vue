<template>
  <div
    v-if="!isDismissed"
    class="banner"
    :class="[`banner--${variant}`, { 'banner--dismissible': dismissible }]"
    :aria-live="variant === 'error' ? 'assertive' : 'polite'"
    :role="variant === 'error' ? 'alert' : 'status'"
  >
    <div class="banner__icon" v-if="showIcon" aria-hidden="true">
      <WIcons :icon="iconMap[variant]" size="medium" />
    </div>
    <div class="banner__content">
      <slot />
    </div>
    <button
      v-if="dismissible"
      class="banner__close"
      @click="dismiss"
      aria-label="Dismiss banner"
    >
      <WIcons icon="mdi:close" size="small" />
    </button>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import WIcons from '../WIcons/WIcons.vue';

type BannerVariant = 'info' | 'success' | 'warning' | 'error';

interface Props {
  variant?: BannerVariant;
  dismissible?: boolean;
  showIcon?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'info',
  dismissible: false,
  showIcon: true,
});

const emit = defineEmits<{
  dismiss: [];
}>();

const isDismissed = ref(false);

const iconMap: Record<BannerVariant, string> = {
  info: 'mdi:information',
  success: 'mdi:check-circle',
  warning: 'mdi:alert',
  error: 'mdi:alert-circle',
};

const dismiss = () => {
  isDismissed.value = true;
  emit('dismiss');
};
</script>
