#!/usr/bin/env node

import { existsSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { restoreBaselines } from './restore.js';
import { runVRT } from './runner.js';
import type { VRTConfig } from './types.js';

/**
 * Walk up from a starting directory to find the workspace root
 * (the directory containing a package.json with a "workspaces" field).
 */
function findWorkspaceRoot(startDir: string): string {
  let dir = startDir;
  while (dir !== dirname(dir)) {
    // Check for pnpm-workspace.yaml (pnpm monorepos)
    if (existsSync(resolve(dir, 'pnpm-workspace.yaml'))) return dir;
    // Check for package.json with workspaces field (npm/yarn monorepos)
    const pkgPath = resolve(dir, 'package.json');
    if (existsSync(pkgPath)) {
      try {
        const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
        if (pkg.workspaces) return dir;
      } catch {
        // ignore parse errors
      }
    }
    dir = dirname(dir);
  }
  // Fallback to cwd if no workspace root found
  return startDir;
}

/**
 * Parse CLI arguments manually (lightweight, no external deps).
 */
function parseArgs(argv: string[]) {
  const args = argv.slice(2);

  // Detect 'restore' subcommand
  if (args[0] === 'restore') {
    const restoreParsed: {
      subcommand: 'restore';
      ref?: string;
    } = { subcommand: 'restore' };

    for (let i = 1; i < args.length; i++) {
      const arg = args[i];
      if (arg === '--ref' && i + 1 < args.length) {
        restoreParsed.ref = args[++i];
      }
    }

    return restoreParsed;
  }

  // Default: VRT run arguments
  const parsed: {
    subcommand?: undefined;
    filter?: string[];
    updateBaselines: boolean;
    fullSuite: boolean;
    ci: boolean;
  } = {
    updateBaselines: false,
    fullSuite: false,
    ci: false,
  };

  for (let i = 0; i < args.length; i++) {
    const arg = args[i];

    if (arg === '--filter' && i + 1 < args.length) {
      const filterValue = args[++i]!;
      parsed.filter = filterValue.split(',').map((s) => s.trim());
    } else if (arg === '--update-baselines') {
      parsed.updateBaselines = true;
    } else if (arg === '--full-suite') {
      parsed.fullSuite = true;
    } else if (arg === '--ci') {
      parsed.ci = true;
    }
  }

  return parsed;
}

/**
 * Load configuration from vrt.config.ts at the project root.
 */
async function loadConfig(projectRoot: string): Promise<VRTConfig> {
  const configPath = resolve(projectRoot, 'vrt.config.ts');
  const configPathJs = resolve(projectRoot, 'vrt.config.js');

  // Try .ts first (requires tsx or ts-node), then .js
  for (const path of [configPath, configPathJs]) {
    try {
      const module = await import(path);
      return module.default ?? module;
    } catch (err) {
      // Log the error so config loading failures aren't silent
      if (path === configPath) {
        console.warn(
          `⚠️  Could not load ${path} — trying .js fallback. Error: ${err instanceof Error ? err.message : err}`
        );
      }
    }
  }

  console.warn(
    '⚠️  No vrt.config found — using defaults (no S3 storage). Run from project root with tsx available.'
  );

  // Return defaults if config file not found
  return {
    baselineDir: '__screenshots__',
    viewport: { width: 1280, height: 720 },
    threshold: 0.02,
    storybookCommand: 'yarn storybook',
    storybookUrl: 'http://localhost:6006',
    serverTimeout: 60000,
    renderTimeout: 30000,
    networkIdleTimeout: 500,
    dockerImage: 'mcr.microsoft.com/playwright:v1.59.0-noble',
    sharedDependencyPaths: ['packages/tokens/', 'packages/shared/'],
  };
}

async function main() {
  // Resolve workspace root — walk up from cwd until we find the root package.json with workspaces
  const projectRoot = findWorkspaceRoot(process.cwd());
  const cliArgs = parseArgs(process.argv);
  const config = await loadConfig(projectRoot);

  // Handle 'restore' subcommand
  if (cliArgs.subcommand === 'restore') {
    if (!config.s3) {
      console.error(
        '❌ No S3 configuration found in vrt.config. Cannot restore baselines.'
      );
      process.exit(1);
    }

    const cacheDir = resolve(projectRoot, config.s3.cacheDir ?? '.vrt-cache');

    try {
      const summary = await restoreBaselines({
        ref: cliArgs.ref,
        projectRoot,
        cacheDir,
        s3Config: config.s3,
      });

      // Exit 1 if there are any missing or mismatched entries
      if (summary.missing > 0 || summary.mismatched > 0) {
        process.exit(1);
      }

      process.exit(0);
    } catch (error) {
      console.error(
        '❌ Restore failed:',
        error instanceof Error ? error.message : error
      );
      process.exit(1);
    }
  }

  // Default: run VRT
  // Determine target branch for CI change detection
  const targetBranch =
    process.env.CI_MERGE_REQUEST_TARGET_BRANCH_NAME ?? 'main';

  const result = await runVRT({
    config,
    filter: cliArgs.filter,
    updateBaselines: cliArgs.updateBaselines,
    fullSuite: cliArgs.fullSuite,
    ci: cliArgs.ci,
    targetBranch,
    projectRoot,
    rawArgs: process.argv.slice(2),
  });

  // Exit with non-zero code if any tests failed
  if (result.failed > 0) {
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('VRT failed:', error);
  process.exit(1);
});
