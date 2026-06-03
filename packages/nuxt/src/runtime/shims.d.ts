// Type shims for @takuhii/bricks-core component imports
// These are .mjs files without co-located .d.ts — the actual types
// come from @takuhii/bricks-core/dist/types/ but aren't mapped to individual files.
declare module '@takuhii/bricks-core/components/*' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent;
  export default component;
}

// Nuxt virtual module — only available at runtime via nuxt-module-build
declare module '#app' {
  export function defineNuxtPlugin(plugin: (nuxtApp: any) => void): any;
}
