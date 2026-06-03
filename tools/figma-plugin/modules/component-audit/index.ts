import { matchComponents } from './component-matcher';
import { DEFAULT_COMPONENT_MAPPINGS } from './default-mappings';
import type { ComponentMapping, AuditResult } from './types';

const STORAGE_KEY = 'component-mappings';

/**
 * Merges default mappings with custom mappings.
 * Custom mappings override defaults when they share the same figmaName.
 * Any custom mappings with new figmaNames are appended.
 */
function mergeMappings(
  defaults: ComponentMapping[],
  custom: ComponentMapping[]
): ComponentMapping[] {
  const customByFigmaName = new Map(custom.map((m) => [m.figmaName, m]));
  const merged: ComponentMapping[] = [];

  // Start with defaults, overriding with custom where applicable
  for (const defaultMapping of defaults) {
    const override = customByFigmaName.get(defaultMapping.figmaName);
    if (override) {
      merged.push(override);
      customByFigmaName.delete(defaultMapping.figmaName);
    } else {
      merged.push(defaultMapping);
    }
  }

  // Append any custom mappings that don't exist in defaults
  for (const remaining of customByFigmaName.values()) {
    merged.push(remaining);
  }

  return merged;
}

/**
 * Loads component mappings from Figma clientStorage.
 * Merges DEFAULT_COMPONENT_MAPPINGS with any saved custom mappings.
 * Falls back to default mappings if none are stored or on error.
 */
export async function loadMappings(): Promise<ComponentMapping[]> {
  try {
    const stored = await figma.clientStorage.getAsync(STORAGE_KEY);
    if (Array.isArray(stored) && stored.length > 0) {
      return mergeMappings(DEFAULT_COMPONENT_MAPPINGS, stored as ComponentMapping[]);
    }
    return [...DEFAULT_COMPONENT_MAPPINGS];
  } catch {
    return [...DEFAULT_COMPONENT_MAPPINGS];
  }
}

/**
 * Saves component mappings to Figma clientStorage.
 */
export async function saveMappings(mappings: ComponentMapping[]): Promise<void> {
  try {
    await figma.clientStorage.setAsync(STORAGE_KEY, mappings);
  } catch (error) {
    console.error('[component-audit] Failed to save mappings:', error);
    throw error;
  }
}

/**
 * Updates a single mapping in the stored list and saves.
 * If a mapping with the same figmaName exists, it is replaced.
 * Otherwise the new mapping is appended.
 * Returns the updated full mappings list.
 */
export async function updateMapping(mapping: ComponentMapping): Promise<ComponentMapping[]> {
  const mappings = await loadMappings();
  const index = mappings.findIndex((m) => m.figmaName === mapping.figmaName);

  if (index >= 0) {
    mappings[index] = mapping;
  } else {
    mappings.push(mapping);
  }

  await saveMappings(mappings);
  return mappings;
}

/**
 * Scans the current Figma document for local components.
 * Returns an array of component names found in the document.
 */
function getFigmaComponentNames(): string[] {
  try {
    const componentNodes = figma.root.findAll(
      (node) => node.type === 'COMPONENT'
    );
    return componentNodes.map((node) => node.name);
  } catch (error) {
    console.error('[component-audit] Failed to scan Figma components:', error);
    return [];
  }
}

/**
 * Gets the list of Vue component names from the default mappings.
 * This serves as the known set of implemented Vue components from @takuhii/bricks-core.
 */
function getVueComponentNames(): string[] {
  return DEFAULT_COMPONENT_MAPPINGS.map((m) => m.vueName);
}

/**
 * Runs a full component audit:
 * 1. Loads mappings from clientStorage (merging with defaults)
 * 2. Scans Figma document for local components
 * 3. Gets the Vue component list from default mappings
 * 4. Calls matchComponents with the data
 * 5. Returns the AuditResult
 */
export async function auditComponents(): Promise<AuditResult> {
  const mappings = await loadMappings();
  const figmaComponents = getFigmaComponentNames();
  const vueComponents = getVueComponentNames();

  return matchComponents(figmaComponents, vueComponents, mappings);
}
