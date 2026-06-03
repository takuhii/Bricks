import type { BrandTheme } from '@takuhii/bricks-core';

export const defaultTheme: BrandTheme = {
  colorPrimary: '#004E9B',
  colorPrimaryDark: '#003c7a',
  colorPrimaryLight: '#336fbf',

  // Pre-computed derived values (replaces Sass darken/lighten/rgba calls)
  colorPrimaryActive: '#002c5c', // darken(#003c7a, 10%)
  colorPrimaryLightBg: '#dce8f5', // lighten(#336fbf, 35%)
  colorPrimaryAlpha10: 'rgba(0, 78, 155, 0.10)',
  colorPrimaryAlpha15: 'rgba(0, 78, 155, 0.15)',
  colorPrimaryAlpha8: 'rgba(0, 78, 155, 0.08)',

  fontHeading: '"Helvetica Neue", Arial, sans-serif',
  fontBody: '"Helvetica Neue", Arial, sans-serif',
};
