import type { TokenFileName, DTCGTokenFile, SyncResult, TokenDiffEntry } from './token-sync/types';
import type { ComponentMapping, AuditResult } from './component-audit/types';
import type { IconifyIconResult, BulkUpdateProgress } from './icon-manager/types';
import type { NestedComponentNode, ExportedStructure } from './structure-export/types';

/** Messages from UI → Sandbox */
export type UIToSandboxMessage =
  | { type: 'sync-tokens-pull' }
  | { type: 'sync-tokens-push'; tokens: Record<TokenFileName, DTCGTokenFile> }
  | { type: 'sync-preview' }
  | { type: 'audit-components' }
  | { type: 'update-mapping'; mapping: ComponentMapping }
  | { type: 'search-icons'; query: string; prefix?: string }
  | { type: 'create-icon'; icon: IconifyIconResult }
  | { type: 'bulk-update-icons' }
  | { type: 'switch-theme'; themeId: string }
  | { type: 'get-mappings' }
  | { type: 'prepare-export' }
  | { type: 'export-structure'; inlineComponents: string[]; skipComponents: string[]; componentComments: Record<string, string> }
  | { type: 'generate-sfc'; componentName: string; inlineComponents: string[]; skipComponents: string[]; componentComments: Record<string, string> }
  | { type: 'scroll-to-node'; nodeId: string; instanceId: string };

/** Messages from Sandbox → UI */
export type SandboxToUIMessage =
  | { type: 'sync-pull-complete'; result: SyncResult; files: Record<TokenFileName, DTCGTokenFile> }
  | { type: 'sync-push-complete'; result: SyncResult }
  | { type: 'sync-preview-complete'; diffs: TokenDiffEntry[] }
  | { type: 'audit-complete'; result: AuditResult }
  | { type: 'mappings-loaded'; mappings: ComponentMapping[] }
  | { type: 'icons-search-complete'; icons: IconifyIconResult[] }
  | { type: 'icon-created'; name: string }
  | { type: 'bulk-update-progress'; progress: BulkUpdateProgress }
  | { type: 'bulk-update-complete'; progress: BulkUpdateProgress }
  | { type: 'theme-switched'; themeId: string }
  | { type: 'theme-warning'; message: string }
  | { type: 'prepare-complete'; components: NestedComponentNode[] }
  | { type: 'prepare-error'; message: string }
  | { type: 'export-complete'; structure: ExportedStructure }
  | { type: 'export-error'; message: string }
  | { type: 'sfc-complete'; sfc: string; structure: ExportedStructure }
  | { type: 'sfc-error'; message: string }
  | { type: 'error'; source: string; message: string }
  | { type: 'toast'; message: string; variant: 'success' | 'error' };
