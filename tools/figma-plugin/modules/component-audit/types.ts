/** Maps a Figma component name to its Vue component name */
export interface ComponentMapping {
  figmaName: string;
  vueName: string;
}

/** Result of a component audit */
export interface AuditResult {
  matched: Array<{ figmaName: string; vueName: string }>;
  codeOnly: string[];
  figmaOnly: string[];
  coveragePercent: number;
}
