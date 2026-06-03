<template>
  <component
    :is="href ? 'a' : 'span'"
    :href="href"
    class="logo"
    :class="[`logo--${size}`, `logo--${variant}`]"
    :aria-label="href ? ariaLabel : undefined"
    :role="href ? 'link' : 'img'"
    :aria-hidden="!href && !ariaLabel ? 'true' : undefined"
  >
    <slot>
      <!-- Generic placeholder logo -->
      <svg
        class="logo__svg"
        viewBox="0 0 200 60"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          class="logo__background"
          width="200"
          height="60"
          rx="8"
          fill="currentColor"
        />
        <text
          x="100"
          y="38"
          text-anchor="middle"
          font-family="Helvetica Neue, Arial, sans-serif"
          font-size="22"
          font-weight="700"
          fill="#ffffff"
        >
          LOGO
        </text>
      </svg>
    </slot>
  </component>
</template>

<script lang="ts" setup>
export type LogoSize = 'small' | 'medium' | 'large' | 'xlarge' | 'xxlarge';
export type LogoVariant = 'default' | 'light' | 'dark' | 'inverse';

export interface LogoProps {
  size?: LogoSize;
  variant?: LogoVariant;
  href?: string;
  ariaLabel?: string;
}

withDefaults(defineProps<LogoProps>(), {
  size: 'medium',
  variant: 'default',
  href: undefined,
  ariaLabel: 'Home',
});
</script>
