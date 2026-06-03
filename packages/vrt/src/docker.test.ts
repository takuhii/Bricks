import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { requiresDocker } from './docker.js';

describe('OS detection', () => {
  // Property 4: OS detection determines Docker requirement
  describe('Property 4: Docker requirement by platform', () => {
    it('darwin and win32 require Docker, linux does not', () => {
      fc.assert(
        fc.property(fc.constantFrom('darwin', 'win32', 'linux'), (platform) => {
          const result = requiresDocker(platform);
          if (platform === 'darwin' || platform === 'win32') {
            expect(result).toBe(true);
          } else {
            expect(result).toBe(false);
          }
        }),
        { numRuns: 100 }
      );
    });

    it('unknown platforms do not require Docker', () => {
      fc.assert(
        fc.property(
          fc
            .string()
            .filter((s) => s !== 'darwin' && s !== 'win32' && s !== 'linux'),
          (platform) => {
            const result = requiresDocker(platform);
            expect(result).toBe(false);
          }
        ),
        { numRuns: 100 }
      );
    });
  });
});
