import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  ignoreDependencies: [
    'vue',
    'vue-component-meta',
    '@figma/code-connect',
    'dotenv-cli',
    '@takuhii/bricks-tokens',
  ],
  ignoreWorkspaces: ['tools/*'],
  workspaces: {
    '.': {
      entry: [
        'stories/**/*.stories.ts',
        'scripts/*.{js,mjs}',
      ],
      project: ['stories/**/*.ts', 'scripts/**/*.{js,mjs}'],
      ignore: ['**/*.figma.ts'],
    },
    'packages/core': {
      entry: ['src/index.ts', 'src/types.ts'],
      project: ['src/**/*.{ts,vue}'],
      ignore: ['src/**/*.figma.ts'],
    },
    'packages/brand': {
      entry: ['src/index.ts'],
      project: ['src/**/*.{ts,vue}'],
    },
    'packages/tokens': {
      project: ['src/**/*.{ts,mjs}'],
    },
    'packages/tailwind': {
      entry: ['src/preset.ts'],
      project: ['src/**/*.ts'],
    },
    'packages/vrt': {
      project: ['src/**/*.ts'],
    },
    'docs': {},
  },
};

export default config;
