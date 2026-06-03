import { defineConfig } from 'vite';
import { resolve } from 'path';
import vue from '@vitejs/plugin-vue';
import { viteSingleFile } from 'vite-plugin-singlefile';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [vue(), tailwindcss(), viteSingleFile()],
  root: resolve(__dirname),
  build: {
    outDir: 'build',
    emptyOutDir: false,
    rollupOptions: {
      input: resolve(__dirname, 'ui.html'),
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
