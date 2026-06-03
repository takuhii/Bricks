import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import type { StorybookConfig } from '@storybook/vue3-vite';
import { scssOptions, rewriteSrcImportsPlugin } from '../scripts/shared-vite-config.js';
import vue from '@vitejs/plugin-vue';

const config: StorybookConfig = {
  framework: {
    name: getAbsolutePath("@storybook/vue3-vite"),
    options: {
      docgen: 'vue-component-meta',
    },
  },

  stories: [
    '../packages/core/src/**/*.stories.ts',
    '../stories/**/*.stories.@(js|ts|vue)',
  ],

  addons: [
    getAbsolutePath("@storybook/addon-docs"),
    getAbsolutePath("@storybook/addon-vitest"),
    ...(process.env.VITEST ? [] : [getAbsolutePath("@storybook/addon-a11y")]),
  ],

  docs: {
    defaultName: 'Docs',
  },

  viteFinal: async (config) => {
    const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');

    config.plugins = [
      ...(config.plugins || []),
      vue(),
      rewriteSrcImportsPlugin(rootDir),
    ];

    config.resolve = {
      ...config.resolve,
      alias: [
        { find: '@takuhii/bricks-tokens/scss', replacement: resolve(rootDir, 'packages/tokens/dist/scss/_tokens.scss') },
        { find: '@takuhii/bricks-core', replacement: resolve(rootDir, 'packages/core/src/index.ts') },
        { find: '@takuhii/bricks-brand', replacement: resolve(rootDir, 'packages/brand/src/index.ts') },
        { find: '@', replacement: resolve(rootDir, 'packages/core/src') },
      ],
    };

    config.css = {
      ...config.css,
      preprocessorOptions: {
        scss: scssOptions,
      },
    };

    // Lazy compile stories — only build when navigated to in the sidebar
    config.optimizeDeps = {
      ...config.optimizeDeps,
      entries: [],
    };
    return config;
  }
};

export default config;

function getAbsolutePath(value: string): any {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}
