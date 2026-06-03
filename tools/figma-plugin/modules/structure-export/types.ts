/**
 * Types for the component structure export module.
 * Adapted from bricks-ui-hub figma plugin with improvements:
 * - Tree-aware nested component discovery
 * - Inline/skip/comment support for export customisation
 * - Direct Vue SFC scaffold output (instead of intermediate JSON)
 */

/** Options for controlling how components are exported */
export interface ExportOptions {
  /** Components to expand inline (treat as structural, not external refs) */
  inlineComponents?: Set<string>;
  /** Components to omit entirely from the exported structure */
  skipComponents?: Set<string>;
  /** Free-text notes keyed by kebab-case figmaName */
  componentComments?: Record<string, string>;
}

/** A node in the nested component dependency tree */
export interface NestedComponentNode {
  figmaName: string;
  /** ID of the COMPONENT_SET or standalone COMPONENT — may be external */
  componentId: string;
  /** ID of the INSTANCE node in the current document — always local */
  instanceId: string;
  /** Whether this component has a Vue implementation in @takuhii/bricks-core */
  isImplemented: boolean;
  /** Vue component name (e.g. 'WButton') or null if not implemented */
  vueName: string | null;
  /** Direct sub-components (one level deep) */
  children: NestedComponentNode[];
}

/** Flattened display item for the UI checklist */
export interface DisplayItem {
  comp: NestedComponentNode;
  depth: number;
  inline: boolean;
  skip: boolean;
  comment: string;
}

/** Extracted style data from a Figma node */
export interface ExtractedStyles {
  bg?: {
    color: { rgba: { r: number; g: number; b: number; a: number }; hex: string };
    variable?: { name: string; id: string };
  };
  border?: {
    style: string;
    width?: number;
    color: { rgba: { r: number; g: number; b: number; a: number }; hex: string };
    variable?: { name: string; id: string };
  };
  borderRadius?: { value: number; variable?: { name: string } };
  text?: {
    fontFamily?: string;
    fontWeight?: string;
    fontSize?: number;
    lineHeight?: unknown;
    textAlign?: string;
    variable?: { name: string; id: string };
  };
  opacity?: number;
  layout?: ExtractedLayout;
}

/** Extracted layout data from a Figma auto-layout node */
export interface ExtractedLayout {
  flexDirection?: 'row' | 'column';
  justifyContent?: string;
  alignItems?: string;
  gap?: number;
  padding?: { top: number; right: number; bottom: number; left: number };
  flexGrow?: number;
  alignSelf?: string;
  width?: string | number;
  minWidth?: number;
  minHeight?: number;
}

/** Full exported component structure */
export interface ExportedStructure {
  name: string;
  type: string;
  id: string;
  properties: Record<string, PropertyDefinition>;
  variants: VariantStructure[];
}

export interface PropertyDefinition {
  type: string;
  defaultValue: unknown;
  values?: string[];
}

export interface VariantStructure {
  name: string;
  id: string;
  properties: Record<string, string>;
  root: NodeStructure;
}

export interface NodeStructure {
  type: string;
  name: string;
  id: string;
  styles?: ExtractedStyles;
  children?: NodeStructure[];
  // Instance-specific
  isComponentInstance?: boolean;
  componentId?: string;
  componentName?: string;
  variantName?: string;
  inlined?: boolean;
  comment?: string;
  // Slot
  isSlot?: boolean;
  // Visibility
  conditionalVisibility?: string;
  // Icon
  iconName?: string;
  overrides?: { styles?: ExtractedStyles };
}

/** Messages from UI → Sandbox for structure export */
export type StructureExportMessages =
  | { type: 'prepare-export' }
  | { type: 'export-structure'; inlineComponents: string[]; skipComponents: string[]; componentComments: Record<string, string> }
  | { type: 'scroll-to-node'; nodeId: string; instanceId: string };

/** Messages from Sandbox → UI for structure export */
export type StructureExportResponses =
  | { type: 'prepare-complete'; components: NestedComponentNode[] }
  | { type: 'prepare-error'; message: string }
  | { type: 'export-complete'; structure: ExportedStructure }
  | { type: 'export-error'; message: string };
