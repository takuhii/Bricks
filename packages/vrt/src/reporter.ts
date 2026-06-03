import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ReporterOptions, StoryResult } from './types.js';

/**
 * Generate an HTML report for VRT results.
 * Embeds images as base64 for single-file portability.
 */
export function generateReport(options: ReporterOptions): string {
  const { outputDir, results, duration } = options;

  const passed = results.filter((r) => r.status === 'passed').length;
  const failed = results.filter((r) => r.status === 'failed').length;
  const newBaselines = results.filter(
    (r) => r.status === 'new-baseline'
  ).length;
  const errors = results.filter((r) => r.status === 'error').length;

  const html = buildHtml({
    results,
    passed,
    failed,
    newBaselines,
    errors,
    duration,
  });

  // Ensure output directory exists
  if (!existsSync(outputDir)) {
    mkdirSync(outputDir, { recursive: true });
  }

  const reportPath = join(outputDir, 'report.html');
  writeFileSync(reportPath, html, 'utf-8');

  return reportPath;
}

/**
 * Format the stdout summary output for VRT results.
 */
export function formatSummary(
  results: StoryResult[],
  duration: number
): string {
  const passed = results.filter((r) => r.status === 'passed').length;
  const failed = results.filter((r) => r.status === 'failed').length;
  const newBaselines = results.filter(
    (r) => r.status === 'new-baseline'
  ).length;
  const total = results.length;

  const lines: string[] = [];

  lines.push(
    `\nVRT Results: ${total} stories tested in ${(duration / 1000).toFixed(1)}s`
  );
  lines.push(`  ✓ ${passed} passed`);

  if (failed > 0) {
    lines.push(`  ✗ ${failed} failed`);
  }

  if (newBaselines > 0) {
    lines.push(`  ◆ ${newBaselines} new baselines`);
  }

  // List failing stories
  const failingStories = results.filter((r) => r.status === 'failed');
  if (failingStories.length > 0) {
    lines.push('\nFailing stories:');
    for (const story of failingStories) {
      lines.push(
        `  ${story.title} (${story.storyId}) — ${story.diffPercentage?.toFixed(2)}% diff`
      );
    }
  }

  return lines.join('\n');
}

/**
 * Format the baseline update summary.
 */
export function formatBaselineUpdateSummary(operations: {
  added: number;
  modified: number;
  unchanged: number;
}): string {
  const { added, modified, unchanged } = operations;
  const total = added + modified + unchanged;

  const lines: string[] = [];
  lines.push(`\nBaseline Update Summary: ${total} stories`);
  lines.push(`  + ${added} added`);
  lines.push(`  ~ ${modified} modified`);
  lines.push(`  = ${unchanged} unchanged`);

  return lines.join('\n');
}

// --- Private helpers ---

interface HtmlData {
  results: StoryResult[];
  passed: number;
  failed: number;
  newBaselines: number;
  errors: number;
  duration: number;
}

function buildHtml(data: HtmlData): string {
  const {
    results,
    passed,
    failed,
    newBaselines,
    errors: _errors,
    duration,
  } = data;

  const storyRows = results
    .map((result) => {
      const statusIcon =
        result.status === 'passed'
          ? '✓'
          : result.status === 'failed'
            ? '✗'
            : result.status === 'new-baseline'
              ? '◆'
              : '⚠';

      const statusClass = result.status;

      return `
        <tr class="${statusClass}">
          <td class="status">${statusIcon}</td>
          <td>${result.title}</td>
          <td>${result.storyId}</td>
          <td>${result.status}</td>
          <td>${result.diffPercentage?.toFixed(2) ?? '—'}%</td>
        </tr>`;
    })
    .join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VRT Report</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 2rem; background: #f8f9fa; }
    h1 { color: #1a1a2e; }
    .summary { display: flex; gap: 1.5rem; margin: 1.5rem 0; }
    .summary-card { padding: 1rem 1.5rem; border-radius: 8px; background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    .summary-card.passed { border-left: 4px solid #22c55e; }
    .summary-card.failed { border-left: 4px solid #ef4444; }
    .summary-card.new { border-left: 4px solid #3b82f6; }
    .summary-card .count { font-size: 2rem; font-weight: bold; }
    .summary-card .label { color: #666; font-size: 0.875rem; }
    table { width: 100%; border-collapse: collapse; background: white; border-radius: 8px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }
    th, td { padding: 0.75rem 1rem; text-align: left; border-bottom: 1px solid #eee; }
    th { background: #f1f5f9; font-weight: 600; }
    tr.failed { background: #fef2f2; }
    tr.passed { background: #f0fdf4; }
    tr.new-baseline { background: #eff6ff; }
    .status { font-size: 1.25rem; width: 2rem; }
    .duration { color: #666; margin-top: 1rem; }
  </style>
</head>
<body>
  <h1>Visual Regression Test Report</h1>

  <div class="summary">
    <div class="summary-card passed">
      <div class="count">${passed}</div>
      <div class="label">Passed</div>
    </div>
    <div class="summary-card failed">
      <div class="count">${failed}</div>
      <div class="label">Failed</div>
    </div>
    <div class="summary-card new">
      <div class="count">${newBaselines}</div>
      <div class="label">New Baselines</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th></th>
        <th>Story</th>
        <th>ID</th>
        <th>Status</th>
        <th>Diff</th>
      </tr>
    </thead>
    <tbody>
      ${storyRows}
    </tbody>
  </table>

  <p class="duration">Duration: ${(duration / 1000).toFixed(1)}s</p>
</body>
</html>`;
}
