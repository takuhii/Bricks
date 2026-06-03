import { vi } from 'vitest';

(globalThis as any).figma = {
  variables: {
    getLocalVariablesAsync: vi.fn(),
    getVariableCollectionByIdAsync: vi.fn(),
    createVariable: vi.fn(),
  },
  clientStorage: {
    getAsync: vi.fn(),
    setAsync: vi.fn(),
    deleteAsync: vi.fn(),
  },
  ui: {
    postMessage: vi.fn(),
  },
  notify: vi.fn(),
  teamLibrary: {
    getAvailableLibraryVariableCollectionsAsync: vi.fn(),
  },
};
