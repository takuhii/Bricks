# Installation

## Requirements

- Node.js >= 24
- Vue 3.5+
- A bundler that supports ES modules (Vite, webpack 5, etc.)

## Packages

| Package | Description |
|---------|-------------|
| `@takuhii/bricks-brand` | Branded layer (themes, data defaults) — depends on core |
| `@takuhii/bricks-core` | Debranded component library (70+ components) |
| `@takuhii/bricks-tokens` | Design tokens compiled to SCSS, CSS, and TypeScript |
| `@takuhii/bricks-tailwind` | Tailwind CSS v4 theme preset backed by tokens |

## Install

```bash
# Full branded experience
yarn add @takuhii/bricks-brand

# Core only (for custom branding)
yarn add @takuhii/bricks-core

# Tokens only (for custom builds)
yarn add @takuhii/bricks-tokens
```

## Peer Dependencies

All component packages require Vue 3 as a peer dependency:

```json
{
  "peerDependencies": {
    "vue": "^3.2.0"
  }
}
```

## Vue Plugin (optional)

Register all components globally:

```ts
import { createApp } from 'vue';
import BricksCore from '@takuhii/bricks-core';
import '@takuhii/bricks-core/styles';

const app = createApp(App);
app.use(BricksCore);
app.mount('#app');
```

Or import components individually for tree-shaking:

```ts
import { WButton, WModal } from '@takuhii/bricks-core';
```
