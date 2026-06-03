/** Iconify icon prefix (collection identifier, e.g. 'mdi', 'fa6-solid', 'lucide') */
export type IconPrefix = string;

/** Iconify icon search result */
export interface IconifyIconResult {
  prefix: string;
  name: string;
  body: string; // SVG body (path data)
  width?: number;
  height?: number;
}

/** Bulk update progress */
export interface BulkUpdateProgress {
  current: number;
  total: number;
  currentIcon: string;
  successes: number;
  failures: Array<{ name: string; error: string }>;
}
