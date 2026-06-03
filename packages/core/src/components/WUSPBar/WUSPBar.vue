<template>
  <div
    class="usp-bar"
    :class="[`usp-bar--${variant}`]"
    role="region"
    :aria-label="ariaLabel"
  >
    <div class="usp-bar__inner">
      <component
        :is="item.href ? 'a' : 'span'"
        v-for="(item, index) in items"
        :key="index"
        :href="item.href"
        class="usp-bar__item"
        :class="{ 'usp-bar__item--link': item.href }"
      >
        <WIcons
          v-if="item.icon"
          :icon="item.icon"
          :size="variant === 'compact' ? 'small' : 'medium'"
          class="usp-bar__icon"
        />
        <span class="usp-bar__text">
          <span class="usp-bar__title">{{ item.title }}</span>
          <span v-if="item.subtitle" class="usp-bar__subtitle">{{
            item.subtitle
          }}</span>
        </span>
      </component>
    </div>
  </div>
</template>

<script lang="ts" setup>
import WIcons from '../WIcons/WIcons.vue';

export type USPBarVariant = 'default' | 'compact';

export interface USPBarItem {
  icon?: string;
  title: string;
  subtitle?: string;
  href?: string;
}

export interface USPBarProps {
  items: USPBarItem[];
  variant?: USPBarVariant;
  ariaLabel?: string;
}

withDefaults(defineProps<USPBarProps>(), {
  variant: 'default',
  ariaLabel: 'Key benefits',
});
</script>
