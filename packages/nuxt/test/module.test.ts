import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));

// Mock @nuxt/kit
const mockAddPlugin = vi.fn();
const mockAddImports = vi.fn();
const mockCreateResolver = vi.fn(() => ({
  resolve: (path: string) => resolve(__dirname, '..', 'src', path),
}));

vi.mock('@nuxt/kit', () => ({
  defineNuxtModule: (config: any) => config,
  addPlugin: (...args: any[]) => mockAddPlugin(...args),
  addImports: (...args: any[]) => mockAddImports(...args),
  createResolver: (...args: any[]) => mockCreateResolver(...args),
}));

describe('@takuhii/bricks-nuxt module', () => {
  let moduleConfig: any;

  beforeEach(async () => {
    vi.clearAllMocks();
    moduleConfig = await import('../src/module');
    moduleConfig = moduleConfig.default;
  });

  it('has correct meta', () => {
    expect(moduleConfig.meta.name).toBe('@takuhii/bricks-nuxt');
    expect(moduleConfig.meta.configKey).toBe('bricks');
    expect(moduleConfig.meta.compatibility.nuxt).toBe('>=3.0.0');
  });

  it('has correct defaults', () => {
    expect(moduleConfig.defaults.theme).toBe('default');
    expect(moduleConfig.defaults.globalComponents).toBe(true);
    expect(moduleConfig.defaults.composables).toBe(true);
  });

  it('injects CSS in correct order', () => {
    const nuxt = {
      options: {
        css: ['existing.css'],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup(moduleConfig.defaults, nuxt);

    // reset.css should be first (unshift)
    expect(nuxt.options.css[0]).toBe('@takuhii/bricks-core/styles/reset.css');
    // styleguide.css should come after existing
    expect(nuxt.options.css).toContain('@takuhii/bricks-core/styles/styleguide.css');
    // theme CSS should be last
    const lastCss = nuxt.options.css[nuxt.options.css.length - 1];
    expect(lastCss).toContain('default.css');
  });

  it('adds bricks-core to transpile', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup(moduleConfig.defaults, nuxt);

    expect(nuxt.options.build.transpile).toContain('@takuhii/bricks-core');
  });

  it('registers plugin when globalComponents is true', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup({ ...moduleConfig.defaults, globalComponents: true }, nuxt);

    expect(mockAddPlugin).toHaveBeenCalledTimes(1);
  });

  it('does not register plugin when globalComponents is false', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup({ ...moduleConfig.defaults, globalComponents: false }, nuxt);

    expect(mockAddPlugin).not.toHaveBeenCalled();
  });

  it('registers composable auto-imports when enabled', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup({ ...moduleConfig.defaults, composables: true }, nuxt);

    expect(mockAddImports).toHaveBeenCalledTimes(1);
    const imports = mockAddImports.mock.calls[0][0];
    const importNames = imports.map((i: any) => i.name);
    expect(importNames).toContain('usePrice');
    expect(importNames).toContain('useCarousel');
    expect(importNames).toContain('useCloudinaryConfig');
    expect(importNames).toContain('provideCloudinaryConfig');
  });

  it('does not register composables when disabled', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup({ ...moduleConfig.defaults, composables: false }, nuxt);

    expect(mockAddImports).not.toHaveBeenCalled();
  });

  it('registers prepare:types hook for component types', () => {
    const nuxt = {
      options: {
        css: [],
        build: { transpile: [] },
      },
      hook: vi.fn(),
    };

    moduleConfig.setup(moduleConfig.defaults, nuxt);

    expect(nuxt.hook).toHaveBeenCalledWith('prepare:types', expect.any(Function));
  });
});
