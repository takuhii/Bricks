# Figma Plugin

The Bricks Figma plugin bridges design and development. It runs inside Figma and connects your component library directly to the code.

## Installing

Ask a team member to share the plugin from **Plugins → Development** or install it from your organization's plugin directory once published.

## Features

### Token Sync

Keep design tokens in sync between Figma and code.

- **Pull** tokens from Figma variables into the `@takuhii/bricks-tokens` package
- **Push** code token changes back to Figma variables
- **Preview** diffs before applying

### Component Audit

See which Figma components have been implemented in Vue.

- Run an audit to compare your Figma file against the Bricks component library
- Components show as ✓ (implemented) or ⚠ (Figma only / code only)
- Track design system coverage over time

### Export Structure

Export a Figma component's structure for code generation.

1. Select a component in Figma
2. Open the plugin → **Export** tab
3. Click **Prepare to Export**
4. Review sub-components — mark unimplemented ones as inline or skip
5. Click **Export Structure** → copies JSON to clipboard

The JSON output describes the full node tree including layout, styles, token bindings, and variant properties. Developers use this to scaffold new Vue components faster.

### Icons

Search and add icons from the Iconify library (10,000+ icons across multiple sets).

### Theme Preview

Preview how components look under different brand themes without changing the actual file.

## For Developers

See the full technical documentation in [`tools/figma-plugin/README.md`](../../tools/figma-plugin/README.md).
