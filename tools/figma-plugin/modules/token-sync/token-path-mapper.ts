import type { TokenFileName } from './types';

/**
 * Maps between DTCG dot-separated token paths and Figma slash-separated variable names.
 * Pure functions with no Figma API dependencies.
 */

/** Known collection-to-file mappings */
const COLLECTION_FILE_MAP: Record<string, TokenFileName> = {
  color: 'color.json',
  spacing: 'spacing.json',
  typography: 'typography.json',
  'border-radius': 'border-radius.json',
  shadow: 'shadow.json',
  transition: 'transition.json',
  breakpoint: 'breakpoint.json',
  'z-index': 'z-index.json',
};

/** Reverse lookup: file name → collection name */
const FILE_COLLECTION_MAP: Record<TokenFileName, string> = Object.fromEntries(
  Object.entries(COLLECTION_FILE_MAP).map(([collection, file]) => [file, collection]),
) as Record<TokenFileName, string>;

/**
 * Converts a DTCG dot-separated token path to a Figma slash-separated variable name.
 *
 * @example toFigmaName("color.primary") // "color/primary"
 * @example toFigmaName("spacing.sm") // "spacing/sm"
 */
export function toFigmaName(tokenPath: string): string {
  return tokenPath.replace(/\./g, '/');
}

/**
 * Converts a Figma slash-separated variable name to a DTCG dot-separated token path.
 *
 * @example toTokenPath("color/primary") // "color.primary"
 * @example toTokenPath("spacing/sm") // "spacing.sm"
 */
export function toTokenPath(figmaName: string): string {
  return figmaName.replace(/\//g, '.');
}

/**
 * Maps a Figma Variable Collection name to the corresponding token file name.
 *
 * @example collectionToFileName("color") // "color.json"
 * @example collectionToFileName("border-radius") // "border-radius.json"
 * @throws {Error} If the collection name has no known file mapping.
 */
export function collectionToFileName(collectionName: string): TokenFileName {
  const fileName = COLLECTION_FILE_MAP[collectionName];
  if (!fileName) {
    throw new Error(
      `Unknown collection name: "${collectionName}". Expected one of: ${Object.keys(COLLECTION_FILE_MAP).join(', ')}`,
    );
  }
  return fileName;
}

/**
 * Maps a token file name back to the expected Figma Variable Collection name.
 *
 * @example fileNameToCollection("color.json") // "color"
 * @example fileNameToCollection("border-radius.json") // "border-radius"
 * @throws {Error} If the file name has no known collection mapping.
 */
export function fileNameToCollection(fileName: TokenFileName): string {
  const collectionName = FILE_COLLECTION_MAP[fileName];
  if (!collectionName) {
    throw new Error(
      `Unknown file name: "${fileName}". Expected one of: ${Object.keys(FILE_COLLECTION_MAP).join(', ')}`,
    );
  }
  return collectionName;
}
