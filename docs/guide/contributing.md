# Contributing

## Setup

```bash
git clone git@github.com:your-org/bricks.git
cd bricks
yarn install
```

## Development

```bash
# Start Storybook (component playground)
yarn dev

# Run tests
yarn test

# Type check
yarn type:check

# Lint
yarn turbo lint
```

## Creating a New Component

```bash
yarn new:component
```

This scaffolds:
- `packages/core/src/components/W{Name}.vue`
- `packages/core/src/styles/_{name}.scss`
- `stories/components/{Name}.stories.ts`
- `tests/{Name}.test.ts`
- Auto-registers in `packages/core/src/index.ts`

## Conventions

- Components use `<script setup lang="ts">` with TypeScript interfaces for props
- SCSS with BEM naming and token variables (`$token-color-primary`)
- Tests in `tests/` at the monorepo root
- Changesets for version management — never bump versions manually

## Changesets

Every PR that changes published packages needs a changeset:

```bash
yarn changeset
```

Choose the affected packages and bump type (patch/minor/major). CI handles the rest on merge to main.

## Code Review Checklist

- [ ] Component has a Storybook story
- [ ] Component has unit tests
- [ ] Props use TypeScript interfaces
- [ ] Emits are typed via `defineEmits<{...}>()`
- [ ] Accessibility: proper ARIA attributes, keyboard navigation
- [ ] Tokens used for all style values (no hardcoded colours/spacing)
