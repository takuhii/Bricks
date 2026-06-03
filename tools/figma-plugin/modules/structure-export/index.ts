/**
 * Component Structure Export module.
 *
 * Adapted from bricks-ui-hub Figma plugin with the following improvements:
 * - Uses Bricks token names instead of Tailwind utilities
 * - Integrates with the component-audit module for implementation detection
 * - Tree-aware nested component discovery (stops at INSTANCE boundaries)
 * - Supports inline/skip/comment for export customisation
 * - Outputs structure suitable for Vue SFC scaffold generation
 */

export { buildNestedComponentTree } from './tree-builder';
export { exportComponentStructure, exportComponentSetStructure } from './exporter';
export { scrollToNode } from './navigation';
export { generateSFC } from './sfc-generator';
export type {
  ExportOptions,
  NestedComponentNode,
  ExportedStructure,
  NodeStructure,
  StructureExportMessages,
  StructureExportResponses,
} from './types';
