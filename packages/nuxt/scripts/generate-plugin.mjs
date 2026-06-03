#!/usr/bin/env node
/**
 * Generates the runtime plugin and type declarations from the bricks-core dist.
 *
 * Run this after adding new components to @takuhii/bricks-core:
 *   node packages/nuxt/scripts/generate-plugin.mjs
 *
 * Supports both dist layouts:
 *   - Flat: dist/components/WButton.vue.mjs (published package)
 *   - Nested: dist/components/WButton/WButton.vue.mjs (local build)
 */

import { readdirSync, writeFileSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const componentsDir = resolve(__dirname, '../../core/dist/components');
const runtimeDir = resolve(__dirname, '../src/runtime');

// Discover components — handle both flat files and nested folders
const entries = readdirSync(componentsDir, { withFileTypes: true });
const components = [];

for (const entry of entries) {
  if (entry.isDirectory()) {
    // Nested layout: WButton/WButton.vue.mjs
    components.push(entry.name);
  } else if (entry.isFile() && entry.name.endsWith('.vue.mjs') && !entry.name.includes('vue2')) {
    // Flat layout: WButton.vue.mjs
    components.push(entry.name.replace('.vue.mjs', ''));
  }
}

// Deduplicate (in case both exist) and sort
const uniqueComponents = [...new Set(components)].sort();

console.log(`Found ${uniqueComponents.length} components`);

// Generate plugin.ts — uses the clean export path (no dist/ prefix)
const imports = uniqueComponents
  .map(
    (name) =>
      `import ${name} from '@takuhii/bricks-core/components/${name}/${name}.vue.mjs';`,
  )
  .join('\n');

const registrations = uniqueComponents
  .map((name) => `  app.component('${name}', ${name});`)
  .join('\n');

const pluginContent = `import { defineNuxtPlugin } from '#app';

// Auto-generated — run \`node packages/nuxt/scripts/generate-plugin.mjs\` to regenerate
${imports}

export default defineNuxtPlugin((nuxtApp) => {
  const app = nuxtApp.vueApp;

${registrations}
});
`;

writeFileSync(resolve(runtimeDir, 'plugin.ts'), pluginContent);
console.log('✓ Generated runtime/plugin.ts');

// Generate components.d.ts
const typeDeclarations = uniqueComponents
  .map((name) => `    ${name}: DefineComponent;`)
  .join('\n');

const typesContent = `/**
 * Auto-generated component type declarations for @takuhii/bricks-nuxt.
 * Provides template intellisense for globally registered Bricks components.
 */

import type { DefineComponent } from 'vue';

declare module '@vue/runtime-core' {
  export interface GlobalComponents {
${typeDeclarations}
  }
}

export {};
`;

writeFileSync(resolve(runtimeDir, 'components.d.ts'), typesContent);
console.log('✓ Generated runtime/components.d.ts');
