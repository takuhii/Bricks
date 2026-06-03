# Bundle Size Tracking

We use [size-limit](https://github.com/ai/size-limit) to enforce per-component size budgets.

## Running locally

```bash
# Check all budgets
pnpm size

# Output as JSON
pnpm size:json
```

## How it works

- Budgets are defined in `.size-limit.json` at the repo root
- Each entry measures the minified + brotli-compressed size of an import
- External dependencies (`vue`, `@iconify/vue`) are excluded from measurement

## Adding a new component to tracking

Add an entry to `.size-limit.json`:

```json
{
  "name": "WMyComponent",
  "path": "packages/core/dist/index.mjs",
  "limit": "18 kB",
  "import": "{ WMyComponent }",
  "ignore": ["vue", "@iconify/vue"]
}
```

**Setting the initial budget:**

1. Build the packages: `pnpm turbo build`
2. Run `pnpm size` to see the actual size
3. Set the limit to ~20% above the current size (gives headroom for normal development)

## Increasing a budget

If a component legitimately grows (new features, not a regression):

1. Update the `limit` in `.size-limit.json`
2. Note the reason in your PR description
3. The CI job will pass once the new limit accommodates the size

## What the per-component size includes

Each `import` entry measures the **full dependency tree** for that import — not just the component file itself. This includes shared utilities, composables, and any internal components it uses. That's why even a simple component like `WButton` shows ~14 kB: it pulls in the shared runtime code that all components need.

The **full bundle** entries (`@takuhii/bricks-core (full)`, `@takuhii/bricks-brand (full)`) measure the total size when importing everything. These are the numbers that matter most for apps that don't tree-shake.
