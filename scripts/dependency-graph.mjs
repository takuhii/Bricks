#!/usr/bin/env node

/**
 * Generates an interactive dependency graph of the monorepo packages.
 * Reads all package.json files in workspaces and outputs an HTML file
 * with a vis-network visualisation.
 *
 * Usage: node scripts/dependency-graph.mjs
 * Output: dependency-graph.html (open in browser)
 */

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');

// Discover workspace packages
function getWorkspacePackages() {
  const rootPkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf-8'));
  const patterns = rootPkg.workspaces || [];
  const packages = new Map();

  for (const pattern of patterns) {
    const baseDir = join(ROOT, pattern.replace('/*', ''));
    if (!statSync(baseDir, { throwIfNoEntry: false })?.isDirectory()) continue;

    for (const entry of readdirSync(baseDir)) {
      const pkgPath = join(baseDir, entry, 'package.json');
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
        packages.set(pkg.name, {
          name: pkg.name,
          version: pkg.version,
          private: pkg.private || false,
          dependencies: {
            ...pkg.dependencies,
            ...pkg.peerDependencies,
          },
        });
      } catch {
        // skip directories without package.json
      }
    }
  }

  return packages;
}

function generateGraph() {
  const packages = getWorkspacePackages();
  const names = new Set(packages.keys());

  // Build nodes and edges
  const nodes = [];
  const edges = [];

  for (const [name, pkg] of packages) {
    const isPrivate = pkg.private;
    const color = isPrivate ? '#6b7280' : '#059669';
    nodes.push({
      id: name,
      label: `${name}\n${pkg.version || ''}`,
      color: { background: color, border: color, highlight: { background: color, border: '#111' } },
      font: { color: '#fff', size: 12 },
      shape: 'box',
      margin: 10,
    });

    for (const dep of Object.keys(pkg.dependencies || {})) {
      if (names.has(dep)) {
        edges.push({ from: name, to: dep, arrows: 'to', color: { color: '#94a3b8' } });
      }
    }
  }

  return { nodes, edges };
}

function generateHtml({ nodes, edges }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Bricks — Dependency Graph</title>
  <script src="https://unpkg.com/vis-network@9/standalone/umd/vis-network.min.js"><\/script>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: system-ui, sans-serif; background: #1e1e2e; color: #cdd6f4; }
    #graph { width: 100vw; height: 100vh; }
    h1 { position: absolute; top: 16px; left: 16px; font-size: 14px; opacity: 0.7; }
  </style>
</head>
<body>
  <h1>Bricks — Monorepo Dependency Graph</h1>
  <div id="graph"></div>
  <script>
    const nodes = new vis.DataSet(${JSON.stringify(nodes, null, 2)});
    const edges = new vis.DataSet(${JSON.stringify(edges, null, 2)});
    const container = document.getElementById('graph');
    const network = new vis.Network(container, { nodes, edges }, {
      layout: { hierarchical: { direction: 'LR', sortMethod: 'directed', levelSeparation: 200 } },
      physics: false,
      interaction: { hover: true, zoomView: true, dragView: true },
      edges: { smooth: { type: 'cubicBezier' } },
    });
  <\/script>
</body>
</html>`;
}

const graph = generateGraph();
const html = generateHtml(graph);
const outPath = join(ROOT, 'dependency-graph.html');
writeFileSync(outPath, html);

console.log(`✅ Dependency graph written to ${outPath}`);
console.log(`   ${graph.nodes.length} packages, ${graph.edges.length} internal dependencies`);
console.log(`   Open in a browser to explore.`);
