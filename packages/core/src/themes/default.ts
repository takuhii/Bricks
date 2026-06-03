import type { BrandTheme } from './types';

/**
 * Generic default theme — no brand-specific values.
 * Consumers should provide their own theme via the `theme` prop.
 * This exists so WThemeProvider works without a brand package.
 */
export const defaultTheme: BrandTheme = {
  colorPrimary: '#0066cc',
  colorPrimaryDark: '#004d99',
  colorPrimaryLight: '#3385d6',

  colorPrimaryActive: '#003366',
  colorPrimaryLightBg: '#e6f0fa',
  colorPrimaryAlpha10: 'rgba(0, 102, 204, 0.10)',
  colorPrimaryAlpha15: 'rgba(0, 102, 204, 0.15)',
  colorPrimaryAlpha8: 'rgba(0, 102, 204, 0.08)',

  fontHeading: '"Helvetica Neue", Arial, sans-serif',
  fontBody: '"Helvetica Neue", Arial, sans-serif',
};
