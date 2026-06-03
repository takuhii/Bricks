import type { BrandTheme } from './types';

export const DEFAULT_THEME: BrandTheme = {
  id: 'bricks',
  name: 'Bricks',
  colors: {
    '--brand-primary': '#004e9b',
    '--brand-primary-dark': '#003c7a',
    '--brand-primary-light': '#336fbf',
    '--brand-primary-active': '#002c5c',
    '--brand-primary-light-bg': '#dce8f5',
    '--brand-primary-a10': 'rgba(0, 78, 155, 0.1)',
    '--brand-primary-a15': 'rgba(0, 78, 155, 0.15)',
    '--brand-primary-a08': 'rgba(0, 78, 155, 0.08)',
  },
  fonts: {
    '--font-heading': "'Bricks Handwriting', 'Whitney', 'Helvetica Neue', Arial, sans-serif",
    '--font-body': "'Whitney', 'Helvetica Neue', Arial, sans-serif",
  },
};

export const SOLAR_THEME: BrandTheme = {
  id: 'bricks-solar',
  name: 'Solar',
  colors: {
    '--brand-primary': '#51af36',
    '--brand-primary-dark': '#3d8a29',
    '--brand-primary-light': '#74c05e',
    '--brand-primary-active': '#2e6b1f',
    '--brand-primary-light-bg': '#e8f5e4',
    '--brand-primary-a10': 'rgba(81, 175, 54, 0.1)',
    '--brand-primary-a15': 'rgba(81, 175, 54, 0.15)',
    '--brand-primary-a08': 'rgba(81, 175, 54, 0.08)',
  },
  fonts: {
    '--font-heading': "'Whitney', 'Helvetica Neue', Arial, sans-serif",
    '--font-body': "'Whitney', 'Helvetica Neue', Arial, sans-serif",
  },
};

/** All available themes */
export const THEMES: BrandTheme[] = [DEFAULT_THEME, SOLAR_THEME];

/** Get a theme by ID */
export function getThemeById(id: string): BrandTheme | undefined {
  return THEMES.find((t) => t.id === id);
}
