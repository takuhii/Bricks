/**
 * @takuhii/bricks-tailwind
 *
 * Tailwind CSS v4 theme preset backed by @takuhii/bricks-tokens.
 *
 * In Tailwind v4, theming is done via CSS @theme blocks rather than JS config.
 * This module exports token metadata for programmatic use cases.
 *
 * Usage (CSS-first approach — recommended):
 *   @import "tailwindcss";
 *   @import "@takuhii/bricks-tailwind/css";
 *   @import "@takuhii/bricks-tokens/css";
 *
 * This gives you utility classes like:
 *   bg-primary        → var(--token-color-primary)
 *   text-error        → var(--token-color-error)
 *   p-4              → var(--token-space-4)
 *   rounded-md       → var(--token-radius-md)
 *   shadow-lg        → var(--token-shadow-lg)
 *   font-heading     → var(--token-font-family-heading)
 *   text-lg          → var(--token-font-size-lg)
 *   z-modal          → var(--token-z-modal)
 *   transition-fast  → var(--token-transition-fast)
 */

export const BRICKS_SPACING_SCALE = {
  '0': 'var(--token-space-0)',
  '1': 'var(--token-space-1)',
  '2': 'var(--token-space-2)',
  '3': 'var(--token-space-3)',
  '4': 'var(--token-space-4)',
  '5': 'var(--token-space-5)',
  '6': 'var(--token-space-6)',
  '7': 'var(--token-space-7)',
  '8': 'var(--token-space-8)',
} as const;

export const BRICKS_BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
} as const;

export const BRICKS_COLORS = {
  primary: 'var(--token-color-primary)',
  'primary-hover': 'var(--token-color-primary-hover)',
  'primary-active': 'var(--token-color-primary-active)',
  'primary-light': 'var(--token-color-primary-light)',
  'primary-light-bg': 'var(--token-color-primary-light-bg)',
  success: 'var(--token-color-success)',
  warning: 'var(--token-color-warning)',
  error: 'var(--token-color-error)',
  'accent-orange': 'var(--token-color-accent-orange)',
} as const;
