import {
  defineNuxtModule,
  addPlugin,
  createResolver,
  addImports,
} from '@nuxt/kit';

export interface BricksModuleOptions {
  /** Brand theme to apply. Default: 'default' */
  theme?: 'default';

  /**
   * Register all components globally. Default: true.
   * Set to false if you want to import components manually for tree-shaking.
   */
  globalComponents?: boolean;

  /**
   * Auto-import composables (usePrice, useCarousel, useCloudinaryConfig).
   * Default: true.
   */
  composables?: boolean;
}

export default defineNuxtModule<BricksModuleOptions>({
  meta: {
    name: '@takuhii/bricks-nuxt',
    configKey: 'bricks',
    compatibility: { nuxt: '>=3.0.0' },
  },
  defaults: {
    theme: 'default',
    globalComponents: true,
    composables: true,
  },
  setup(options, nuxt) {
    const resolver = createResolver(import.meta.url);

    // 1. Inject Bricks CSS (order matters: reset → styleguide → theme)
    nuxt.options.css.unshift('@takuhii/bricks-core/styles/reset.css');
    nuxt.options.css.push('@takuhii/bricks-core/styles/styleguide.css');

    // Map 'default' theme to the CSS file
    const themeFile = 'brand';
    nuxt.options.css.push(
      resolver.resolve(`./runtime/themes/${themeFile}.css`)
    );

    // 2. Ensure Vite transpiles Bricks
    nuxt.options.build.transpile.push('@takuhii/bricks-core');

    // 3. Register the runtime plugin (registers components globally)
    if (options.globalComponents) {
      addPlugin(resolver.resolve('./runtime/plugin'));
    }

    // 4. Auto-import composables
    if (options.composables) {
      addImports([
        {
          name: 'usePrice',
          from: '@takuhii/bricks-core/composables/usePrice.mjs',
        },
        {
          name: 'useCarousel',
          from: '@takuhii/bricks-core/composables/useCarousel.mjs',
        },
        {
          name: 'useCloudinaryConfig',
          from: '@takuhii/bricks-core/composables/useCloudinaryProvider.mjs',
        },
        {
          name: 'provideCloudinaryConfig',
          from: '@takuhii/bricks-core/composables/useCloudinaryProvider.mjs',
        },
      ]);
    }

    // 5. Add component type augmentation for template intellisense
    nuxt.hook('prepare:types', ({ references }) => {
      references.push({ path: resolver.resolve('./runtime/components.d.ts') });
    });
  },
});
