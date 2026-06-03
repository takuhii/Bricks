# Code Conventions

## TypeScript
- Strict mode enabled everywhere.
- Prefer `interface` over `type` for object shapes.
- Use explicit return types on exported functions.
- No `any` — use `unknown` and narrow with type guards.

## Vue Components
- `<script setup lang="ts">` — no Options API.
- Template first, then script, then style (SFC order: template → script → style).
- Emit types declared via `defineEmits<{...}>()`.
- Props via `defineProps<{...}>()` with TypeScript interface.

## Styling
- SCSS with BEM-like naming (`.w-button`, `.w-button__icon`, `.w-button--primary`).
- Token variables for all values: `$token-space-4`, `$token-color-primary`, `$token-radius-md`.
- No Tailwind in component internals — SCSS only.
- Scoped styles (`<style scoped lang="scss">`).
- Use `@use` and `@forward` — never `@import` (deprecated in Dart Sass).
- Component partials use `@use 'tokens' as *` or `@use 'styled' as *` for access to design tokens and mixins.
- Use `sass:map`, `sass:color`, etc. for built-in functions (e.g. `map.get()` not `map-get()`).

## Naming
- Components: PascalCase with `W` prefix (`WButton`, `WCard`, `WModal`).
- Composables: `use` prefix, camelCase (`useToast`, `usePluginMessage`).
- Token files: kebab-case (`color.json`, `border-radius.json`).
- Test files: `{ComponentName}.test.ts`.

## Git & Releases
- Changesets for version management — never bump versions manually.
- Commit messages: conventional commits (`feat:`, `fix:`, `chore:`).
- One changeset per logical change, not per file.
- Private packages (`vrt`, `figma-plugin`) don't need changesets unless they affect published packages.

## Dependencies
- Use `workspace:*` for internal dependencies.
- Pin major versions in package.json (`^` for minor/patch).
- `vue` is a peerDependency of component packages, not a direct dependency.
- Prefer existing monorepo dependencies over adding new ones.
