/** W3C DTCG token format */
export interface DTCGToken {
  $value: string;
  $type: 'color' | 'dimension' | 'fontFamily' | 'fontWeight' | 'number' | 'string';
  $description?: string;
  $extensions?: {
    'brand-swappable'?: boolean;
    'css-var'?: string;
    [key: string]: unknown;
  };
}

/** A group of tokens, potentially nested */
export interface DTCGTokenGroup {
  [key: string]: DTCGToken | DTCGTokenGroup;
}

/** A complete token file (top-level keys are group names) */
export interface DTCGTokenFile {
  [groupName: string]: DTCGTokenGroup;
}

/** Token file names that map to the existing file structure */
export type TokenFileName =
  | 'color.json'
  | 'spacing.json'
  | 'typography.json'
  | 'border-radius.json'
  | 'shadow.json'
  | 'transition.json'
  | 'breakpoint.json'
  | 'z-index.json';

/** Figma RGBA color (0–1 range per channel) */
export interface FigmaRGBA {
  r: number; // 0–1
  g: number; // 0–1
  b: number; // 0–1
  a: number; // 0–1
}

/** Figma variable types we support */
export type FigmaVariableType = 'COLOR' | 'FLOAT' | 'STRING';

/** Result of a token sync operation */
export interface SyncResult {
  created: number;
  updated: number;
  unchanged: number;
  orphaned: string[];
  warnings: string[];
}

/** Diff categories for sync preview */
export type DiffCategory =
  | 'matching'
  | 'figma-differs'
  | 'code-differs'
  | 'figma-only'
  | 'code-only';

/** A single diff entry */
export interface TokenDiffEntry {
  tokenPath: string;
  category: DiffCategory;
  figmaValue?: string;
  codeValue?: string;
}
