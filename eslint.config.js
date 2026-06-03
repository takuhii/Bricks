// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import globals from 'globals';
import js from '@eslint/js';
import vue from 'eslint-plugin-vue';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import vueParser from 'vue-eslint-parser';
import importX from 'eslint-plugin-import-x';

export default [js.configs.recommended, ...vue.configs['flat/recommended'], {
  files: ['**/*.{js,ts,vue}'],
  languageOptions: {
    parser: vueParser,
    parserOptions: {
      parser: typescriptParser,
      ecmaVersion: 'latest',
      sourceType: 'module',
    },
    globals: {
      ...globals.browser,
      ScrollBehavior: 'readonly',
    },
  },
  plugins: {
    '@typescript-eslint': typescript,
    'import-x': importX,
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'vue/multi-word-component-names': 'off',
    // Formatting rules — Prettier handles these
    'vue/max-attributes-per-line': 'off',
    'vue/singleline-html-element-content-newline': 'off',
    'vue/multiline-html-element-content-newline': 'off',
    'vue/html-closing-bracket-newline': 'off',
    'vue/html-indent': 'off',
    'vue/html-self-closing': 'off',
    // Style preferences — not enforcing these
    'vue/attributes-order': 'off',
    'vue/attribute-hyphenation': 'off',
    'vue/v-on-event-hyphenation': 'off',
    'vue/require-default-prop': 'off',
    'vue/no-template-shadow': 'off',
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': ['error', {
      argsIgnorePattern: '^_',
      varsIgnorePattern: '^_',
      ignoreRestSiblings: true,
    }],
    // Import ordering
    'import-x/order': ['warn', {
      groups: [
        'builtin',
        'external',
        'internal',
        ['parent', 'sibling', 'index'],
        'type',
      ],
      'newlines-between': 'never',
      alphabetize: { order: 'asc', caseInsensitive: true },
    }],
    'import-x/no-duplicates': 'warn',
  },
}, {
  files: ['**/*.test.ts', '**/*.test.js'],
  languageOptions: {
    globals: {
      describe: 'readonly',
      it: 'readonly',
      expect: 'readonly',
      vi: 'readonly',
      beforeEach: 'readonly',
      afterEach: 'readonly',
      beforeAll: 'readonly',
      afterAll: 'readonly',
    },
  },
}, {
  files: ['packages/vrt/**/*.{js,ts}', 'scripts/**/*.{js,mjs,ts}'],
  languageOptions: {
    globals: {
      ...globals.node,
    },
  },
}, {
  ignores: ['dist/**', 'node_modules/**', 'coverage/**'],
}, ...storybook.configs["flat/recommended"]];
