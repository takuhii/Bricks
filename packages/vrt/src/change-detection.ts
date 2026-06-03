import { execSync } from 'node:child_process';
import type { ChangeDetectionResult } from './types.js';

export interface ChangeDetectionOptions {
  /** Target branch to diff against (e.g. 'main' or 'origin/main') */
  targetBranch: string;
  /** Paths that trigger a full suite run when changed */
  sharedDependencyPaths: string[];
  /** Project root directory */
  projectRoot?: string;
}

/**
 * Detect which components have changed by running git diff against the target branch.
 * Maps changed file paths to component names.
 *
 * Returns 'full' mode if shared dependencies are affected or git fails.
 * Returns 'selective' mode with a list of affected components otherwise.
 */
export function detectChanges(
  options: ChangeDetectionOptions
): ChangeDetectionResult {
  const { targetBranch, sharedDependencyPaths, projectRoot } = options;

  let changedFiles: string[];

  try {
    const output = execSync(`git diff --name-only ${targetBranch}...HEAD`, {
      encoding: 'utf-8',
      cwd: projectRoot,
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    changedFiles = output
      .trim()
      .split('\n')
      .filter((line) => line.length > 0);
  } catch {
    // Git diff failure — fall back to full suite
    return {
      mode: 'full',
      components: [],
      reason: 'Git diff failed — running full suite as fallback',
    };
  }

  if (changedFiles.length === 0) {
    return {
      mode: 'selective',
      components: [],
      reason: 'No changed files detected',
    };
  }

  // Check if any shared dependency paths are affected
  const hasSharedDependencyChange = changedFiles.some((file) =>
    sharedDependencyPaths.some(
      (depPath) => file.startsWith(depPath) || file.includes(depPath)
    )
  );

  if (hasSharedDependencyChange) {
    return {
      mode: 'full',
      components: [],
      reason: 'Shared dependency changed — running full suite',
    };
  }

  // Map changed files to component names
  const components = new Set<string>();

  for (const file of changedFiles) {
    const componentName = extractComponentName(file);
    if (componentName) {
      components.add(componentName);
    }
  }

  return {
    mode: 'selective',
    components: [...components],
    reason: `${components.size} component(s) affected by changes`,
  };
}

/**
 * Extract a component name from a file path.
 *
 * Supports patterns like:
 * - src/components/Button/Button.tsx → Button
 * - src/components/Button/Button.stories.tsx → Button
 * - packages/core/src/components/Card/index.ts → Card
 */
function extractComponentName(filePath: string): string | null {
  // Match component directory patterns
  const patterns = [
    // src/components/ComponentName/...
    /(?:src|lib)\/components\/([A-Za-z][A-Za-z0-9]*)\//,
    // packages/*/src/components/ComponentName/...
    /packages\/[^/]+\/src\/components\/([A-Za-z][A-Za-z0-9]*)\//,
    // Story files: *.stories.tsx → extract from filename
    /([A-Za-z][A-Za-z0-9]*)\.stories\.[tj]sx?$/,
  ];

  for (const pattern of patterns) {
    const match = filePath.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}
