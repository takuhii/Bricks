import { defineProject } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions, rewriteSrcImportsPlugin } from './scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineProject({
  plugins: [
    vue(),
    rewriteSrcImportsPlugin(__dirname),
  ],
  resolve: {
    alias: [
      { find: '@takuhii/bricks-tokens/scss', replacement: path.resolve(__dirname, 'packages/tokens/dist/scss/_tokens.scss') },
      { find: '@takuhii/bricks-core', replacement: path.resolve(__dirname, 'packages/core/src/index.ts') },
      { find: '@takuhii/bricks-brand', replacement: path.resolve(__dirname, 'packages/brand/src/index.ts') },
      { find: '@', replacement: path.resolve(__dirname, 'packages/core/src') },
    ],
  },
  css: {
    preprocessorOptions: {
      scss: scssOptions,
    },
  },
  test: {
    name: 'unit',
    environment: 'jsdom',
    globals: true,
    include: [
      'packages/core/src/**/*.test.ts',
      'packages/brand/src/**/*.test.ts',
    ],
    setupFiles: ['./vitest-setup.ts'],
  },
});
