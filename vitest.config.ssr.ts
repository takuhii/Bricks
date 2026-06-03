import { defineProject } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions } from './scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineProject({
  plugins: [vue()],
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
    name: 'ssr',
    environment: 'node',
    globals: true,
    include: ['tests/ssr/**/*.test.ts'],
  },
});
