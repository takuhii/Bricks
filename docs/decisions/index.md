# Architecture Decision Records

This section documents significant technical decisions made for the project.

## Index

| ADR | Decision | Date |
|-----|----------|------|
| 001 | [SCSS over Tailwind for component internals](#adr-001) | 2025 |
| 002 | [S3-backed VRT baselines](#adr-002) | 2025 |
| 003 | [preserveModules build output](#adr-003) | 2026 |

---

## ADR-001: SCSS over Tailwind for Component Internals {#adr-001}

**Status:** Accepted

**Context:** ui-hub uses Tailwind 4 + tailwind-variants internally. Should bricks-core do the same?

**Decision:** Keep SCSS for component internals. The library ships self-contained CSS — consumers don't need Tailwind installed. `@takuhii/bricks-tailwind` serves as the bridge for Tailwind consumers.

**Consequences:** Components remain framework-agnostic. Consumers without Tailwind get a working library out of the box.

---

## ADR-002: S3-Backed VRT Baselines {#adr-002}

**Status:** Accepted

**Context:** VRT screenshots are large binary files. Storing them in git bloats the repo.

**Decision:** Store baselines in S3 (`bricks-vrt-baselines`). CI pulls baselines before comparing, pushes updates after approval.

**Consequences:** Repo stays lean. Baseline updates don't require code commits. Requires AWS credentials in CI.

---

## ADR-003: preserveModules Build Output {#adr-003}

**Status:** Accepted

**Context:** The library was shipping as a single bundle. Consumers importing one component pulled the entire library.

**Decision:** Switch to `preserveModules: true` with `vite-plugin-lib-inject-css`. Each component is its own ES module with co-located CSS.

**Consequences:** Consumers get proper tree-shaking for both JS and CSS. CJS output was dropped (ES-only). The `dist/` directory has more files but total size is unchanged.
