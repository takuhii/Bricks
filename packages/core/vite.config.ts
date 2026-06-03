import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import { libInjectCss } from 'vite-plugin-lib-inject-css';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions } from '../../scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    vue(),
    libInjectCss(),
    dts({
      include: ['src/'],
      outDir: 'dist/types',
      insertTypesEntry: true,
      copyDtsFiles: true,
    }),
  ],
  css: {
    preprocessorOptions: {
      scss: scssOptions,
    },
  },
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'BricksCore',
      formats: ['es'],
    },
    cssCodeSplit: true,
    sourcemap: true,
    rollupOptions: {
      external: ['vue', '@iconify/vue', '@takuhii/bricks-tokens'],
      output: {
        format: 'es',
        entryFileNames: '[name].mjs',
        chunkFileNames: '[name].mjs',
        preserveModules: true,
        preserveModulesRoot: path.resolve(__dirname, 'src'),
        exports: 'named',
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
});
