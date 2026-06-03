import type { IconifyIconResult } from './types';

const API_BASE = 'https://api.iconify.design';

/**
 * Searches for icons across all Iconify collections.
 * No authentication required.
 */
export async function searchIcons(query: string, prefix?: string, limit = 64): Promise<IconifyIconResult[]> {
  const params = new URLSearchParams({ query, limit: String(limit) });
  if (prefix) params.set('prefix', prefix);

  const response = await fetch(`${API_BASE}/search?${params}`);
  if (!response.ok) {
    throw new Error(`Iconify search failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  // data.icons is an array of "prefix:name" strings
  const icons: IconifyIconResult[] = [];

  if (data.icons && Array.isArray(data.icons)) {
    // Batch-fetch SVG data for results
    const byPrefix = new Map<string, string[]>();
    for (const fullName of data.icons) {
      const [pfx, name] = fullName.split(':');
      if (!byPrefix.has(pfx)) byPrefix.set(pfx, []);
      byPrefix.get(pfx)!.push(name);
    }

    for (const [pfx, names] of byPrefix) {
      const iconData = await fetchIconData(pfx, names);
      for (const name of names) {
        if (iconData[name]) {
          icons.push({
            prefix: pfx,
            name,
            body: iconData[name].body,
            width: iconData[name].width,
            height: iconData[name].height,
          });
        }
      }
    }
  }

  return icons;
}

/**
 * Fetches SVG data for specific icons from a collection.
 */
export async function fetchIconData(
  prefix: string,
  names: string[],
): Promise<Record<string, { body: string; width?: number; height?: number }>> {
  const response = await fetch(`${API_BASE}/${prefix}.json?icons=${names.join(',')}`);
  if (!response.ok) {
    throw new Error(`Iconify fetch failed for ${prefix}: ${response.status}`);
  }

  const data = await response.json();
  const result: Record<string, { body: string; width?: number; height?: number }> = {};

  const defaultWidth = data.width || 24;
  const defaultHeight = data.height || 24;

  if (data.icons) {
    for (const [name, iconData] of Object.entries(data.icons) as [string, any][]) {
      result[name] = {
        body: iconData.body,
        width: iconData.width || defaultWidth,
        height: iconData.height || defaultHeight,
      };
    }
  }

  return result;
}

/**
 * Fetches a single icon's SVG data.
 */
export async function fetchSingleIcon(prefix: string, name: string): Promise<IconifyIconResult | null> {
  const data = await fetchIconData(prefix, [name]);
  if (data[name]) {
    return { prefix, name, ...data[name] };
  }
  return null;
}
