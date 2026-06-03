// Feature: figma-plugin, Property 6: Icon naming round-trip
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  buildIconComponentName,
  parseIconComponentName,
  isIconComponent,
} from '../modules/icon-manager/icon-namer';

/**
 * Arbitrary for generating valid Iconify prefixes.
 * Must start with a lowercase letter, followed by lowercase alphanumeric or hyphens.
 */
const validPrefix = fc
  .tuple(
    fc.stringMatching(/^[a-z]$/),
    fc.stringMatching(/^[a-z0-9-]*$/).filter((s) => !s.endsWith('-') && !s.includes('--')),
  )
  .map(([first, rest]) => first + rest)
  .filter((s) => s.length >= 1 && s.length <= 20);

/**
 * Arbitrary for generating valid kebab-case icon names.
 * Produces 1–4 segments of lowercase alphanumeric characters joined by hyphens.
 */
const kebabCaseName = fc
  .array(fc.stringMatching(/^[a-z0-9]+$/), { minLength: 1, maxLength: 4 })
  .map((segments) => segments.join('-'));

describe('Icon Naming Round-Trip (Property 6)', () => {
  it('parseIconComponentName(buildIconComponentName(prefix, name)) returns the original parts', () => {
    fc.assert(
      fc.property(validPrefix, kebabCaseName, (prefix, name) => {
        const componentName = buildIconComponentName(prefix, name);
        const parsed = parseIconComponentName(componentName);

        expect(parsed).not.toBeNull();
        expect(parsed).toEqual({ prefix, name });
      }),
      { numRuns: 100 },
    );
  });

  it('isIconComponent(buildIconComponentName(prefix, name)) returns true', () => {
    fc.assert(
      fc.property(validPrefix, kebabCaseName, (prefix, name) => {
        const componentName = buildIconComponentName(prefix, name);

        expect(isIconComponent(componentName)).toBe(true);
      }),
      { numRuns: 100 },
    );
  });
});
