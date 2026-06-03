import { defineProject } from 'vitest/config';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import { playwright } from '@vitest/browser-playwright';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions } from './scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineProject({
  plugins: [
    vue(),
    storybookTest({ disableA11y: true }),
  ],
  resolve: {
    alias: {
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
    name: 'storybook',
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      instances: [{ browser: 'chromium' }],
    },
    globals: true,
    coverage: {
      thresholds: {
        statements: 70,
        branches: 55,
        functions: 65,
        lines: 70,
      },
    },
  },
});
