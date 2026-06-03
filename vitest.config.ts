import { defineConfig } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions } from './scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    vue(),
    storybookTest({ disableA11y: true }),
  ],
  resolve: {
    alias: {
      '@takuhii/bricks-tokens/scss': path.resolve(__dirname, 'packages/tokens/dist/scss/_tokens.scss'),
      '@': path.resolve(__dirname, 'packages/core/src'),
      '@takuhii/bricks-core': path.resolve(__dirname, 'packages/core/src/index.ts'),
      '@takuhii/bricks-brand': path.resolve(__dirname, 'packages/brand/src/index.ts'),
    },
  },
  css: {
    preprocessorOptions: {
      scss: scssOptions,
    },
  },
  test: {
    coverage: {
      provider: 'v8',
      all: true,
      reporter: ['text', 'text-summary', 'html', 'lcov'],
      include: ['packages/*/src/**/*.{js,jsx,ts,tsx,vue}'],
      exclude: [
        'packages/*/src/index.ts',
        'packages/*/src/**/*.d.ts',
        'packages/*/src/**/*.figma.ts',
        'packages/*/src/**/*.test.{js,ts,mjs}',
        'packages/core/src/styles/**',
        'packages/core/src/themes/**',
        'packages/tokens/src/**',
        'packages/vrt/src/**',
        'packages/nuxt/src/**',
        'packages/brand/src/data/**',
        'packages/tailwind/src/**',
        '**/node_modules/**',
        '**/dist/**',
        '**/*.stories.{js,ts}',
        '**/*.config.{js,ts}',
        '**/coverage/**',
      ],
      thresholds: {
        statements: 89,
        branches: 87,
        functions: 88,
        lines: 91,
      },
    },
    projects: [
      './vitest.config.storybook.ts',
      './vitest.config.unit.ts',
      './vitest.config.ssr.ts',
    ],
  },
});
