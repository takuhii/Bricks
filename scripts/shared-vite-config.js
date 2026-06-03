import { resolve, dirname } from 'node:path';

/**
 * Shared SCSS preprocessor options used across all Vite/Vitest configs.
 */
export const scssOptions = {
  quietDeps: true,
};

/**
 * Vite plugin that rewrites legacy `../src/components/` imports to
 * `packages/core/src/components/`. Used by Storybook and Vitest configs
 * to support the old import paths in stories and tests.
 *
 * @param {string} rootDir - The monorepo root directory
 */
export function rewriteSrcImportsPlugin(rootDir) {
  return {
    name: 'rewrite-src-imports',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (!importer) return null;
      if (
        source.includes('/src/components/') ||
        source.includes('/src/composables/') ||
        source.includes('/src/styles/') ||
        source.includes('/src/themes/')
      ) {
        const resolved = resolve(dirname(importer), source);
        const rewritten = resolved.replace(
          resolve(rootDir, 'src'),
          resolve(rootDir, 'packages/core/src')
        );
        const result = await this.resolve(rewritten, importer, { ...options, skipSelf: true });
        return result;
      }
      return null;
    },
  };
}
