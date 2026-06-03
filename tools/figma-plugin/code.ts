import { pullTokens, pushTokens, previewSync } from './modules/token-sync';
import { auditComponents, updateMapping, loadMappings } from './modules/component-audit';
import { searchIcons, createIcon, bulkUpdateIcons } from './modules/icon-manager';
import { switchTheme } from './modules/theme-preview';
import {
  buildNestedComponentTree,
  exportComponentStructure,
  exportComponentSetStructure,
  scrollToNode,
  generateSFC,
} from './modules/structure-export';
import type { UIToSandboxMessage } from './modules/messages';

// Show the plugin UI
figma.showUI(__html__, { width: 480, height: 640 });

// Message router
figma.ui.onmessage = async (msg: UIToSandboxMessage) => {
  try {
    switch (msg.type) {
      // Token sync
      case 'sync-tokens-pull':
        await pullTokens();
        break;

      case 'sync-tokens-push':
        await pushTokens(msg.tokens);
        break;

      case 'sync-preview':
        await previewSync();
        break;

      // Component audit
      case 'audit-components': {
        const auditResult = await auditComponents();
        figma.ui.postMessage({ type: 'audit-complete', result: auditResult });
        break;
      }

      case 'update-mapping': {
        const mappings = await updateMapping(msg.mapping);
        figma.ui.postMessage({ type: 'mappings-loaded', mappings });
        break;
      }

      case 'get-mappings': {
        const mappings = await loadMappings();
        figma.ui.postMessage({ type: 'mappings-loaded', mappings });
        break;
      }

      // Icon management (Iconify)
      case 'search-icons': {
        const icons = await searchIcons(msg.query, msg.prefix);
        figma.ui.postMessage({ type: 'icons-search-complete', icons });
        break;
      }

      case 'create-icon': {
        const name = await createIcon(msg.icon);
        figma.ui.postMessage({ type: 'icon-created', name });
        break;
      }

      case 'bulk-update-icons': {
        const progress = await bulkUpdateIcons((p) => {
          figma.ui.postMessage({ type: 'bulk-update-progress', progress: p });
        });
        figma.ui.postMessage({ type: 'bulk-update-complete', progress });
        break;
      }

      // Theme preview
      case 'switch-theme':
        await switchTheme(msg.themeId);
        break;

      // Structure export
      case 'prepare-export': {
        const selection = figma.currentPage.selection[0];
        if (!selection || (selection.type !== 'COMPONENT' && selection.type !== 'COMPONENT_SET')) {
          figma.ui.postMessage({
            type: 'prepare-error',
            message: 'Select a COMPONENT or COMPONENT_SET to export.',
          });
          break;
        }

        const variants: ComponentNode[] =
          selection.type === 'COMPONENT_SET'
            ? (selection.children.filter((c) => c.type === 'COMPONENT') as ComponentNode[])
            : [selection as ComponentNode];

        const components = await buildNestedComponentTree(variants);
        figma.ui.postMessage({ type: 'prepare-complete', components });
        break;
      }

      case 'export-structure': {
        const sel = figma.currentPage.selection[0];
        if (!sel || (sel.type !== 'COMPONENT' && sel.type !== 'COMPONENT_SET')) {
          figma.ui.postMessage({
            type: 'export-error',
            message: 'Select a COMPONENT or COMPONENT_SET to export.',
          });
          break;
        }

        const options = {
          inlineComponents: new Set(msg.inlineComponents),
          skipComponents: new Set(msg.skipComponents),
          componentComments: msg.componentComments,
        };

        const structure =
          sel.type === 'COMPONENT_SET'
            ? await exportComponentSetStructure(sel as ComponentSetNode, options)
            : await exportComponentStructure(sel as ComponentNode, options);

        figma.ui.postMessage({ type: 'export-complete', structure });
        break;
      }

      case 'scroll-to-node':
        await scrollToNode(msg.nodeId, msg.instanceId);
        break;

      case 'generate-sfc': {
        const sfcSel = figma.currentPage.selection[0];
        if (!sfcSel || (sfcSel.type !== 'COMPONENT' && sfcSel.type !== 'COMPONENT_SET')) {
          figma.ui.postMessage({
            type: 'sfc-error',
            message: 'Select a COMPONENT or COMPONENT_SET to generate an SFC.',
          });
          break;
        }

        const sfcOptions = {
          inlineComponents: new Set(msg.inlineComponents),
          skipComponents: new Set(msg.skipComponents),
          componentComments: msg.componentComments,
        };

        const sfcStructure =
          sfcSel.type === 'COMPONENT_SET'
            ? await exportComponentSetStructure(sfcSel as ComponentSetNode, sfcOptions)
            : await exportComponentStructure(sfcSel as ComponentNode, sfcOptions);

        const sfc = generateSFC(sfcStructure, { componentName: msg.componentName });
        figma.ui.postMessage({ type: 'sfc-complete', sfc, structure: sfcStructure });
        break;
      }

      default:
        console.warn('[code.ts] Unknown message type:', (msg as any).type);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({
      type: 'error',
      source: 'sandbox',
      message,
    });
    console.error('[code.ts] Unhandled error:', error);
  }
};
