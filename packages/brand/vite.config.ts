import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import dts from 'vite-plugin-dts';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scssOptions } from '../../scripts/shared-vite-config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [
    vue(),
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
      name: 'BricksBrand',
      fileName: (format) => `bricks-brand.${format}.js`,
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['vue', '@takuhii/bricks-core'],
      output: {
        exports: 'named',
        globals: {
          vue: 'Vue',
          '@takuhii/bricks-core': 'BricksCore',
        },
      },
    },
  },
  resolve: {
    alias: {
      '@takuhii/bricks-core': path.resolve(__dirname, '../core/src/index.ts'),
    },
  },
});
