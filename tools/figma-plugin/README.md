# Bricks Figma Plugin

Figma plugin for the Bricks design system — design token sync, component audit, structure export, icon management, and theme preview.

## Installation

### Local development

```bash
pnpm --filter @takuhii/bricks-figma-plugin run build
```

Then in Figma desktop: **Plugins → Development → Import plugin from manifest** → select `tools/figma-plugin/manifest.json`.

### Organization publishing

1. Create a plugin at [figma.com/developers](https://www.figma.com/developers) → copy the numeric ID
2. Replace `"id"` in `manifest.json` with the real plugin ID
3. Build and import locally
4. Test, then publish to your organization from the plugin menu

## Features

### Tokens Tab

Bidirectional sync between Figma variables and `@takuhii/bricks-tokens`.

- **Pull**: Export Figma color variables to Style Dictionary JSON
- **Push**: Update Figma variables from code tokens
- **Preview**: See what would change before syncing

### Components Tab

Audit coverage between Figma components and Vue implementations.

- Scans the current document for local components
- Compares against the `@takuhii/bricks-core` component list
- Shows matched, code-only, and Figma-only components
- Coverage percentage

### Export Tab

Export the structure of a Figma component as JSON for code generation.

**Workflow:**

1. Select a COMPONENT or COMPONENT_SET in Figma
2. Click **Prepare to Export** — scans the component tree for sub-component dependencies
3. Review the dependency checklist:
   - ✓ = implemented in Bricks (will be referenced as `<WButton>` etc.)
   - ⚠ = not yet implemented (needs action)
4. For unimplemented components:
   - **Inline** — expand its structure in place (useful for internal sub-components)
   - **Skip** — omit entirely from the export
   - **Comment** — add a note that appears in the JSON output
5. Click **View** (👁) to scroll Figma to any component in the tree
6. Click **Export Structure** — generates the full JSON
7. **Copy JSON** to clipboard

**Output includes:**
- Component property definitions (variants, booleans, text, instance swaps)
- Full node tree with styles, layout, and design token bindings
- Bricks token references (e.g. `$token-space-4`, `$token-color-primary`)
- Icon detection (resolves INSTANCE_SWAP icon properties)
- Conditional visibility bindings
- Figma SLOT nodes

### Icons Tab

Search and manage Iconify icons in Figma.

- Search across all Iconify icon sets
- Preview icons before adding
- Create 24×24 Figma components from icons
- Bulk update existing icon components to latest versions

### Themes Tab

Preview brand themes on selected frames.

- Switch between Bricks, Solar, and TradePro themes
- Applies CSS variables to WThemeProvider instances
- Preview without changing the actual document

## Development

```bash
# Build both plugin code and UI
pnpm --filter @takuhii/bricks-figma-plugin run build

# Watch mode (rebuild on changes)
pnpm --filter @takuhii/bricks-figma-plugin run dev
```

### Architecture

```
tools/figma-plugin/
├── code.ts                     # Sandbox entry — message router
├── modules/
│   ├── token-sync/             # Bidirectional token sync
│   ├── component-audit/        # Coverage audit logic
│   ├── structure-export/       # Component structure serialization
│   │   ├── index.ts            # Public API
│   │   ├── tree-builder.ts     # Nested component tree discovery
│   │   ├── exporter.ts         # Node structure serialization
│   │   ├── style-extractor.ts  # Visual style extraction
│   │   ├── layout-extractor.ts # Auto-layout → CSS flex
│   │   ├── navigation.ts       # Scroll-to-node helpers
│   │   ├── utils.ts            # Pure utilities (no Figma API)
│   │   └── types.ts            # TypeScript interfaces
│   ├── icon-manager/           # Iconify integration
│   ├── theme-preview/          # Theme switching
│   └── messages.ts             # Message type definitions
├── src/
│   ├── App.vue                 # Tab navigation shell
│   ├── components/
│   │   ├── TokenSyncTab.vue
│   │   ├── ComponentInventoryTab.vue
│   │   ├── ExportTab.vue       # Structure export UI
│   │   ├── IconManagementTab.vue
│   │   ├── ThemePreviewTab.vue
│   │   └── SettingsTab.vue
│   └── composables/
│       ├── usePluginMessage.ts # Typed postMessage wrapper
│       └── useToast.ts         # Toast notifications
├── manifest.json               # Figma plugin manifest
└── package.json
```

### Message Protocol

The plugin uses `postMessage` for UI ↔ Sandbox communication. All messages are typed in `modules/messages.ts`.

### Testing

```bash
pnpm --filter @takuhii/bricks-figma-plugin run test
```

Pure utility modules (`utils.ts`, `component-matcher.ts`) are tested without Figma mocks. Modules that use the Figma API require a minimal `globalThis.figma` stub.
