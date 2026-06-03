import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { discoverStories } from './discovery.js';

// Mock global fetch
const mockFetch = vi.fn();
global.fetch = mockFetch;

describe('discoverStories', () => {
  beforeEach(() => {
    mockFetch.mockReset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  const baseOptions = { storybookUrl: 'http://localhost:6006' };

  function mockIndexResponse(entries: Record<string, unknown>) {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ v: 5, entries }),
    });
  }

  const sampleEntries = {
    'button--primary': {
      id: 'button--primary',
      title: 'Components/Button',
      name: 'Primary',
      importPath: './src/components/Button/Button.stories.tsx',
      tags: ['autodocs'],
      type: 'story',
    },
    'button--secondary': {
      id: 'button--secondary',
      title: 'Components/Button',
      name: 'Secondary',
      importPath: './src/components/Button/Button.stories.tsx',
      tags: [],
      type: 'story',
    },
    'card--default': {
      id: 'card--default',
      title: 'Components/Card',
      name: 'Default',
      importPath: './src/components/Card/Card.stories.tsx',
      tags: [],
      type: 'story',
    },
    'button--docs': {
      id: 'button--docs',
      title: 'Components/Button',
      name: 'Docs',
      importPath: './src/components/Button/Button.stories.tsx',
      tags: [],
      type: 'docs',
    },
  };

  it('fetches and parses stories from /index.json', async () => {
    mockIndexResponse(sampleEntries);

    const stories = await discoverStories(baseOptions);

    expect(mockFetch).toHaveBeenCalledWith('http://localhost:6006/index.json');
    expect(stories).toHaveLength(3); // Excludes docs entry
    expect(stories[0]!).toEqual({
      id: 'button--primary',
      title: 'Components/Button',
      name: 'Primary',
      importPath: './src/components/Button/Button.stories.tsx',
      tags: ['autodocs'],
    });
  });

  it('filters by component name (case-insensitive)', async () => {
    mockIndexResponse(sampleEntries);

    const stories = await discoverStories({
      ...baseOptions,
      componentNames: ['Card'],
    });

    expect(stories).toHaveLength(1);
    expect(stories[0]!.id).toBe('card--default');
  });

  it('filters by story file path', async () => {
    mockIndexResponse(sampleEntries);

    const stories = await discoverStories({
      ...baseOptions,
      storyFilePaths: ['Card/Card.stories.tsx'],
    });

    expect(stories).toHaveLength(1);
    expect(stories[0]!.id).toBe('card--default');
  });

  it('handles empty stories list', async () => {
    mockIndexResponse({});

    const stories = await discoverStories(baseOptions);
    expect(stories).toHaveLength(0);
  });

  it('throws on non-OK response', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status: 404,
      statusText: 'Not Found',
    });

    await expect(discoverStories(baseOptions)).rejects.toThrow(
      'Failed to fetch Storybook index'
    );
  });

  it('handles entries without tags', async () => {
    mockIndexResponse({
      'test--story': {
        id: 'test--story',
        title: 'Test',
        name: 'Story',
        importPath: './test.stories.tsx',
        type: 'story',
      },
    });

    const stories = await discoverStories(baseOptions);
    expect(stories[0]!.tags).toEqual([]);
  });
});
