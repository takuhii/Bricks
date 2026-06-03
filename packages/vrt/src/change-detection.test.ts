import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fc from 'fast-check';
import { detectChanges } from './change-detection.js';

// Mock child_process
vi.mock('node:child_process', () => ({
  execSync: vi.fn(),
}));

import { execSync } from 'node:child_process';
const mockExecSync = vi.mocked(execSync);

describe('detectChanges', () => {
  beforeEach(() => {
    mockExecSync.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const baseOptions = {
    targetBranch: 'main',
    sharedDependencyPaths: ['packages/tokens/', 'packages/shared/'],
  };

  describe('shared dependency detection', () => {
    it('triggers full suite when shared dependency is changed', () => {
      mockExecSync.mockReturnValue(
        'packages/tokens/src/colors.ts\nsrc/components/Button/Button.tsx\n'
      );

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('full');
      expect(result.reason).toContain('Shared dependency');
    });

    it('triggers full suite for shared utilities', () => {
      mockExecSync.mockReturnValue('packages/shared/utils/index.ts\n');

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('full');
    });
  });

  describe('component mapping', () => {
    it('maps component source file changes to correct component names', () => {
      mockExecSync.mockReturnValue(
        'src/components/Button/Button.tsx\nsrc/components/Button/Button.styles.ts\n'
      );

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('selective');
      expect(result.components).toContain('Button');
    });

    it('maps story file changes to correct component names', () => {
      mockExecSync.mockReturnValue('src/components/Card/Card.stories.tsx\n');

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('selective');
      expect(result.components).toContain('Card');
    });

    it('deduplicates component names', () => {
      mockExecSync.mockReturnValue(
        'src/components/Button/Button.tsx\nsrc/components/Button/Button.stories.tsx\n'
      );

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('selective');
      expect(result.components.filter((c) => c === 'Button')).toHaveLength(1);
    });
  });

  describe('git diff failure', () => {
    it('falls back to full suite on git error', () => {
      mockExecSync.mockImplementation(() => {
        throw new Error('git not found');
      });

      const result = detectChanges(baseOptions);
      expect(result.mode).toBe('full');
      expect(result.reason).toContain('fallback');
    });
  });

  // Property 6: Change detection correctly maps file paths to components
  describe('Property 6: file path to component mapping', () => {
    it('returns full if any path matches shared deps', () => {
      fc.assert(
        fc.property(
          fc.array(fc.constantFrom('packages/tokens/', 'packages/shared/'), {
            minLength: 1,
            maxLength: 5,
          }),
          fc.array(
            fc.constantFrom(
              'src/components/Button/Button.tsx',
              'src/components/Card/Card.tsx'
            ),
            { minLength: 0, maxLength: 3 }
          ),
          (sharedFiles, componentFiles) => {
            const allFiles = [
              ...sharedFiles.map((s) => `${s}some-file.ts`),
              ...componentFiles,
            ];
            mockExecSync.mockReturnValue(allFiles.join('\n') + '\n');

            const result = detectChanges(baseOptions);
            expect(result.mode).toBe('full');
          }
        ),
        { numRuns: 100 }
      );
    });

    it('returns selective with correct components when no shared deps affected', () => {
      fc.assert(
        fc.property(
          fc.array(
            fc.constantFrom('Button', 'Card', 'Input', 'Modal', 'Badge'),
            { minLength: 1, maxLength: 5 }
          ),
          (componentNames) => {
            const files = componentNames.map(
              (name) => `src/components/${name}/${name}.tsx`
            );
            mockExecSync.mockReturnValue(files.join('\n') + '\n');

            const result = detectChanges(baseOptions);
            expect(result.mode).toBe('selective');

            const uniqueNames = [...new Set(componentNames)];
            expect(result.components.sort()).toEqual(uniqueNames.sort());
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
