import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { formatSummary, formatBaselineUpdateSummary } from './reporter.js';
import type { StoryResult } from './types.js';

describe('reporter', () => {
  // Property 7: Failure output contains all failing stories with correct counts
  describe('Property 7: failure output formatting', () => {
    it('contains each failing story name and correct counts', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.record({
              name: fc.string({ minLength: 1, maxLength: 30 }),
              id: fc.string({ minLength: 1, maxLength: 20 }),
            }),
            { minLength: 1, maxLength: 10 }
          ),
          fc.integer({ min: 1, max: 50 }),
          (failingStories, passedCount) => {
            const results: StoryResult[] = [
              // Passed stories
              ...Array.from({ length: passedCount }, (_, i) => ({
                storyId: `passed-${i}`,
                title: `Passed Story ${i}`,
                status: 'passed' as const,
                diffPercentage: 0,
                threshold: 0.1,
                screenshotPath: '',
                baselinePath: '',
              })),
              // Failing stories
              ...failingStories.map((s) => ({
                storyId: s.id,
                title: s.name,
                status: 'failed' as const,
                diffPercentage: 5.0,
                threshold: 0.1,
                screenshotPath: '',
                baselinePath: '',
              })),
            ];

            const output = formatSummary(results, 1000);

            // Should contain each failing story name
            for (const story of failingStories) {
              expect(output).toContain(story.name);
            }

            // Should contain correct total count
            const total = passedCount + failingStories.length;
            expect(output).toContain(`${total} stories tested`);

            // Should contain correct failed count
            expect(output).toContain(`${failingStories.length} failed`);
          }
        ),
        { numRuns: 100 }
      );
    });
  });

  // Property 5: Baseline update summary reports accurate counts
  describe('Property 5: baseline update summary', () => {
    it('reports accurate counts where added + modified + unchanged = total', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 0, max: 50 }),
          fc.integer({ min: 0, max: 50 }),
          fc.integer({ min: 0, max: 50 }),
          (added, modified, unchanged) => {
            const output = formatBaselineUpdateSummary({
              added,
              modified,
              unchanged,
            });

            const total = added + modified + unchanged;

            // Summary contains total
            expect(output).toContain(`${total} stories`);

            // Contains each count
            expect(output).toContain(`${added} added`);
            expect(output).toContain(`${modified} modified`);
            expect(output).toContain(`${unchanged} unchanged`);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
