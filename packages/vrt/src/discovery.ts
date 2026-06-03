import type { StoryEntry } from './types.js';

interface StorybookIndexEntry {
  id: string;
  title: string;
  name: string;
  importPath: string;
  tags?: string[];
  type?: string;
}

interface StorybookIndex {
  v: number;
  entries: Record<string, StorybookIndexEntry>;
}

export interface DiscoverOptions {
  /** Base Storybook URL (e.g. http://localhost:6006) */
  storybookUrl: string;
  /** Filter by component names (matched against story title) */
  componentNames?: string[];
  /** Filter by story file paths (matched against importPath) */
  storyFilePaths?: string[];
}

/**
 * Discover stories from a running Storybook instance by fetching its index.json.
 *
 * @param options - Discovery options including URL and optional filters
 * @returns Array of discovered story entries
 */
export async function discoverStories(
  options: DiscoverOptions
): Promise<StoryEntry[]> {
  const { storybookUrl, componentNames, storyFilePaths } = options;

  const url = `${storybookUrl.replace(/\/$/, '')}/index.json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch Storybook index from ${url}: ${response.status} ${response.statusText}`
    );
  }

  const index: StorybookIndex = await response.json();

  // Extract story entries (filter out docs-only entries)
  let stories: StoryEntry[] = Object.values(index.entries)
    .filter((entry) => entry.type !== 'docs')
    .map((entry) => ({
      id: entry.id,
      title: entry.title,
      name: entry.name,
      importPath: entry.importPath,
      tags: entry.tags ?? [],
    }));

  // Apply component name filter
  if (componentNames && componentNames.length > 0) {
    const lowerNames = componentNames.map((n) => n.toLowerCase());
    stories = stories.filter((story) => {
      const storyTitle = story.title.toLowerCase();
      return lowerNames.some(
        (name) => storyTitle.includes(name) || storyTitle === name
      );
    });
  }

  // Apply story file path filter
  if (storyFilePaths && storyFilePaths.length > 0) {
    stories = stories.filter((story) =>
      storyFilePaths.some((filePath) => story.importPath.includes(filePath))
    );
  }

  return stories;
}
