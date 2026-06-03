// Feature: figma-plugin, Property 10: Bulk Update Resilience
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';

/**
 * Simulates a bulk update operation with the continue-on-failure pattern.
 * For each item, calls the processor which may succeed or throw.
 * Returns counts of successes and failures.
 */
async function simulateBulkUpdate(
  items: string[],
  processor: (item: string) => Promise<void>,
): Promise<{ successes: number; failures: Array<{ name: string; error: string }> }> {
  const failures: Array<{ name: string; error: string }> = [];
  let successes = 0;

  for (const item of items) {
    try {
      await processor(item);
      successes++;
    } catch (error) {
      failures.push({
        name: item,
        error: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return { successes, failures };
}

describe('Bulk Update Resilience (Property 10)', () => {
  it('all N items are attempted, successes + failures = N', async () => {
    await fc.assert(
      fc.asyncProperty(
        // Generate a batch of 1-50 items with random success/failure pattern
        fc.array(
          fc.record({
            name: fc.string({ minLength: 1, maxLength: 20 }),
            shouldFail: fc.boolean(),
          }),
          { minLength: 1, maxLength: 50 },
        ),
        async (items) => {
          const attempted: string[] = [];

          const result = await simulateBulkUpdate(
            items.map((i) => i.name),
            async (item) => {
              attempted.push(item);
              // Find the config by index position (not name) to handle duplicates
              const idx = attempted.length - 1;
              if (items[idx]?.shouldFail) {
                throw new Error(`Failed: ${item}`);
              }
            },
          );

          // All N items were attempted
          expect(attempted.length).toBe(items.length);

          // successes + failures = N
          expect(result.successes + result.failures.length).toBe(items.length);

          // Failure count matches expected
          const expectedFailures = items.filter((i) => i.shouldFail).length;
          expect(result.failures.length).toBe(expectedFailures);
        },
      ),
      { numRuns: 100 },
    );
  });
});
