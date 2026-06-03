// Feature: figma-plugin, Property 1: Token path round-trip
import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import {
  toFigmaName,
  toTokenPath,
  collectionToFileName,
  fileNameToCollection,
} from '../modules/token-sync/token-path-mapper';
import type { TokenFileName } from '../modules/token-sync/types';

/**
 * Arbitrary that generates dot-separated token paths
 * with 1–5 segments of [a-z0-9-]+ characters each.
 */
const tokenPathArb = fc
  .array(fc.stringMatching(/^[a-z0-9-]+$/), { minLength: 1, maxLength: 5 })
  .map((segments) => segments.join('.'));

describe('Token Path Mapper — Property Tests', () => {
  describe('toFigmaName / toTokenPath round-trip', () => {
    it('toTokenPath(toFigmaName(path)) === path for all valid token paths', () => {
      fc.assert(
        fc.property(tokenPathArb, (path) => {
          const figmaName = toFigmaName(path);
          const roundTripped = toTokenPath(figmaName);
          expect(roundTripped).toBe(path);
        }),
        { numRuns: 100 },
      );
    });
  });

  describe('collectionToFileName / fileNameToCollection round-trip', () => {
    const knownCollections: Array<{ collection: string; fileName: TokenFileName }> = [
      { collection: 'color', fileName: 'color.json' },
      { collection: 'spacing', fileName: 'spacing.json' },
      { collection: 'typography', fileName: 'typography.json' },
      { collection: 'border-radius', fileName: 'border-radius.json' },
      { collection: 'shadow', fileName: 'shadow.json' },
      { collection: 'transition', fileName: 'transition.json' },
      { collection: 'breakpoint', fileName: 'breakpoint.json' },
      { collection: 'z-index', fileName: 'z-index.json' },
    ];

    it('fileNameToCollection(collectionToFileName(name)) === name for all known collections', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...knownCollections.map((c) => c.collection)),
          (collectionName) => {
            const fileName = collectionToFileName(collectionName);
            const roundTripped = fileNameToCollection(fileName);
            expect(roundTripped).toBe(collectionName);
          },
        ),
        { numRuns: 100 },
      );
    });

    it('collectionToFileName(fileNameToCollection(file)) === file for all known file names', () => {
      fc.assert(
        fc.property(
          fc.constantFrom(...knownCollections.map((c) => c.fileName)),
          (fileName) => {
            const collectionName = fileNameToCollection(fileName as TokenFileName);
            const roundTripped = collectionToFileName(collectionName);
            expect(roundTripped).toBe(fileName);
          },
        ),
        { numRuns: 100 },
      );
    });
  });
});
