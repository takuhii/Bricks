import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: resolve(__dirname, 'code.ts'),
      name: 'code',
      formats: ['iife'],
      fileName: () => 'code.iife.js',
    },
    outDir: 'build',
    target: 'es2017',
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: 'code.iife.js',
      },
    },
  },
  resolve: {
    alias: {
      '@modules': resolve(__dirname, 'modules'),
    },
  },
});
