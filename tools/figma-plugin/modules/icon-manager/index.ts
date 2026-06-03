import type { IconifyIconResult, BulkUpdateProgress } from './types';
import { searchIcons as apiSearch, fetchSingleIcon } from './iconify-client';
import { buildIconComponentName, parseIconComponentName, isIconComponent } from './icon-namer';

/**
 * Icon Manager Orchestrator
 * Uses the Iconify API (free, no auth required).
 */

export async function searchIcons(query: string, prefix?: string): Promise<IconifyIconResult[]> {
  return apiSearch(query, prefix);
}

export async function createIcon(icon: IconifyIconResult): Promise<string> {
  const componentName = buildIconComponentName(icon.prefix, icon.name);

  // Create a 24x24 Figma component from the SVG body
  const component = figma.createComponent();
  component.name = componentName;
  component.resize(24, 24);

  // Create vector from SVG path data
  const vector = figma.createVector();
  // The body contains SVG path elements — we set it via SVG import
  const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${icon.width || 24} ${icon.height || 24}">${icon.body}</svg>`;

  // Use createNodeFromSvg for proper SVG parsing
  const svgNode = figma.createNodeFromSvg(svgString);
  // Move children into the component
  for (const child of [...svgNode.children]) {
    component.appendChild(child);
  }
  svgNode.remove();
  vector.remove();

  // Scale to fit 24x24 if needed
  if (component.width !== 24 || component.height !== 24) {
    const scale = Math.min(24 / component.width, 24 / component.height);
    component.resize(24, 24);
    for (const child of component.children) {
      if ('resize' in child) {
        (child as any).rescale(scale);
      }
    }
  }

  return componentName;
}

export async function bulkUpdateIcons(
  onProgress?: (progress: BulkUpdateProgress) => void,
): Promise<BulkUpdateProgress> {
  // Scan current page for icon components
  const iconNodes = figma.currentPage.findAll((node) => {
    return node.type === 'COMPONENT' && isIconComponent(node.name);
  });

  const progress: BulkUpdateProgress = {
    current: 0,
    total: iconNodes.length,
    currentIcon: '',
    successes: 0,
    failures: [],
  };

  for (const node of iconNodes) {
    const parsed = parseIconComponentName(node.name);
    if (!parsed) continue;

    progress.current++;
    progress.currentIcon = node.name;
    onProgress?.(progress);

    try {
      const iconData = await fetchSingleIcon(parsed.prefix, parsed.name);
      if (!iconData) {
        progress.failures.push({ name: node.name, error: 'Icon not found in Iconify' });
        continue;
      }

      // Update the component's vector content
      const component = node as ComponentNode;
      // Remove existing children
      for (const child of [...component.children]) {
        child.remove();
      }

      // Re-create from SVG
      const svgString = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${iconData.width || 24} ${iconData.height || 24}">${iconData.body}</svg>`;
      const svgNode = figma.createNodeFromSvg(svgString);
      for (const child of [...svgNode.children]) {
        component.appendChild(child);
      }
      svgNode.remove();

      progress.successes++;
    } catch (error) {
      progress.failures.push({
        name: node.name,
        error: error instanceof Error ? error.message : String(error),
      });
    }

    // Rate limit: 100ms between requests (Iconify is generous but be polite)
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  return progress;
}
