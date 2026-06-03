import {
  describe,
  it,
  expect,
  beforeAll,
  afterAll,
  beforeEach,
  afterEach,
} from 'vitest';
import {
  createServer,
  type Server,
  type IncomingMessage,
  type ServerResponse,
} from 'node:http';
import { existsSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { BaselineStore } from './baseline-store.js';
import { compareScreenshots } from './comparator.js';
import { discoverStories } from './discovery.js';
import { generateReport } from './reporter.js';
import type { StoryResult } from './types.js';

// Helper to create a minimal valid PNG buffer
function createPng(
  width: number,
  height: number,
  rgba: [number, number, number, number]
): Buffer {
  const { PNG } = require('pngjs');
  const png = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (width * y + x) << 2;
      png.data[idx] = rgba[0];
      png.data[idx + 1] = rgba[1];
      png.data[idx + 2] = rgba[2];
      png.data[idx + 3] = rgba[3];
    }
  }
  return PNG.sync.write(png);
}

/**
 * Creates a mock Storybook server that serves /index.json and story iframe pages.
 */
function createMockStorybookServer(
  stories: Record<string, { title: string; name: string; importPath: string }>
) {
  const indexEntries: Record<string, unknown> = {};
  for (const [id, meta] of Object.entries(stories)) {
    indexEntries[id] = {
      id,
      title: meta.title,
      name: meta.name,
      importPath: meta.importPath,
      tags: [],
      type: 'story',
    };
  }

  const server = createServer((req: IncomingMessage, res: ServerResponse) => {
    if (req.url === '/index.json') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ v: 5, entries: indexEntries }));
    } else if (req.url?.startsWith('/iframe.html')) {
      // Serve a minimal HTML page with a #storybook-root element
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <body>
          <div id="storybook-root" style="width:100px;height:100px;background:red;">
            Story Content
          </div>
        </body>
        </html>
      `);
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
  });

  return server;
}

function startServer(server: Server): Promise<number> {
  return new Promise((resolve, reject) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (address && typeof address === 'object') {
        resolve(address.port);
      } else {
        reject(new Error('Failed to get server address'));
      }
    });
  });
}

function stopServer(server: Server): Promise<void> {
  return new Promise((resolve) => {
    server.close(() => resolve());
  });
}

describe('Integration: end-to-end VRT flow with mock Storybook server', () => {
  let server: Server;
  let port: number;
  let storybookUrl: string;
  let testDir: string;
  let baselineDir: string;
  let reportDir: string;

  const mockStories = {
    'button--primary': {
      title: 'Components/Button',
      name: 'Primary',
      importPath: './src/components/Button/Button.stories.tsx',
    },
    'button--secondary': {
      title: 'Components/Button',
      name: 'Secondary',
      importPath: './src/components/Button/Button.stories.tsx',
    },
    'card--default': {
      title: 'Components/Card',
      name: 'Default',
      importPath: './src/components/Card/Card.stories.tsx',
    },
    'input--text': {
      title: 'Components/Input',
      name: 'Text',
      importPath: './src/components/Input/Input.stories.tsx',
    },
  };

  beforeAll(async () => {
    server = createMockStorybookServer(mockStories);
    port = await startServer(server);
    storybookUrl = `http://127.0.0.1:${port}`;
  });

  afterAll(async () => {
    await stopServer(server);
  });

  beforeEach(() => {
    testDir = join(
      tmpdir(),
      `vrt-integration-${Date.now()}-${Math.random().toString(36).slice(2)}`
    );
    baselineDir = join(testDir, '__screenshots__');
    reportDir = join(testDir, 'vrt-report');
    mkdirSync(testDir, { recursive: true });
  });

  afterEach(() => {
    if (existsSync(testDir)) {
      rmSync(testDir, { recursive: true, force: true });
    }
  });

  it('discovers stories from mock Storybook server, captures screenshot, compares against baseline, and generates report', async () => {
    // 1. Discover stories from the mock server
    const stories = await discoverStories({ storybookUrl });

    expect(stories).toHaveLength(4);
    expect(stories.map((s) => s.id)).toContain('button--primary');
    expect(stories.map((s) => s.id)).toContain('card--default');

    // 2. Simulate screenshot capture (use synthetic PNGs since we don't have a real browser here)
    const store = new BaselineStore(baselineDir);
    const baselinePng = createPng(100, 100, [255, 0, 0, 255]);
    const currentPng = createPng(100, 100, [255, 0, 0, 255]); // identical

    // Write baseline for first story
    store.writeBaseline('button--primary', baselinePng);
    expect(store.hasBaseline('button--primary')).toBe(true);

    // 3. Compare current screenshot against baseline
    const compareResult = compareScreenshots(baselinePng, currentPng, {
      threshold: 0.1,
    });
    expect(compareResult.match).toBe(true);
    expect(compareResult.diffPercentage).toBe(0);
    expect(compareResult.totalPixels).toBe(10000);

    // Also test a failing comparison
    const differentPng = createPng(100, 100, [0, 255, 0, 255]);
    const failResult = compareScreenshots(baselinePng, differentPng, {
      threshold: 0.1,
    });
    expect(failResult.match).toBe(false);
    expect(failResult.diffPercentage).toBeGreaterThan(0);

    // 4. Generate report with mixed results
    const results: StoryResult[] = [
      {
        storyId: 'button--primary',
        title: 'Components/Button',
        status: 'passed',
        diffPercentage: 0,
        threshold: 0.1,
        screenshotPath: store.getBaselinePath('button--primary'),
        baselinePath: store.getBaselinePath('button--primary'),
      },
      {
        storyId: 'card--default',
        title: 'Components/Card',
        status: 'failed',
        diffPercentage: failResult.diffPercentage,
        threshold: 0.1,
        screenshotPath: store.getBaselinePath('card--default'),
        baselinePath: store.getBaselinePath('card--default'),
      },
    ];

    const reportPath = generateReport({
      outputDir: reportDir,
      results,
      duration: 2500,
    });

    expect(existsSync(reportPath)).toBe(true);
    const html = readFileSync(reportPath, 'utf-8');
    expect(html).toContain('Visual Regression Test Report');
    expect(html).toContain('button--primary');
    expect(html).toContain('card--default');
    expect(html).toContain('passed');
    expect(html).toContain('failed');
  });

  it('baseline update mode replaces files correctly', () => {
    const store = new BaselineStore(baselineDir);

    // Write initial baselines for multiple stories
    const oldPng = createPng(50, 50, [200, 200, 200, 255]);
    store.writeBaseline('button--primary', oldPng);
    store.writeBaseline('card--default', oldPng);

    // Verify initial baselines exist
    expect(store.hasBaseline('button--primary')).toBe(true);
    expect(store.hasBaseline('card--default')).toBe(true);

    // Simulate update-baselines mode: replace with new screenshots
    const newPng = createPng(50, 50, [100, 50, 200, 255]);
    store.writeBaseline('button--primary', newPng);
    store.writeBaseline('card--default', newPng);

    // Also add a new baseline that didn't exist before
    const brandNewPng = createPng(50, 50, [0, 255, 128, 255]);
    store.writeBaseline('input--text', brandNewPng);

    // Verify all baselines were updated/created
    const storedButton = store.readBaseline('button--primary');
    const storedCard = store.readBaseline('card--default');
    const storedInput = store.readBaseline('input--text');

    expect(storedButton).toEqual(newPng);
    expect(storedButton).not.toEqual(oldPng);
    expect(storedCard).toEqual(newPng);
    expect(storedCard).not.toEqual(oldPng);
    expect(storedInput).toEqual(brandNewPng);
    expect(store.hasBaseline('input--text')).toBe(true);
  });

  it('selective testing filters stories correctly', async () => {
    // Discover all stories from the mock server
    const allStories = await discoverStories({ storybookUrl });
    expect(allStories).toHaveLength(4);

    // Filter by component name "Button" — should only return button stories
    const buttonStories = await discoverStories({
      storybookUrl,
      componentNames: ['Button'],
    });
    expect(buttonStories).toHaveLength(2);
    expect(buttonStories.every((s) => s.title.includes('Button'))).toBe(true);
    expect(buttonStories.map((s) => s.id)).toContain('button--primary');
    expect(buttonStories.map((s) => s.id)).toContain('button--secondary');

    // Filter by component name "Card" — should only return card stories
    const cardStories = await discoverStories({
      storybookUrl,
      componentNames: ['Card'],
    });
    expect(cardStories).toHaveLength(1);
    expect(cardStories[0]!.id).toBe('card--default');

    // Filter by story file path
    const inputStories = await discoverStories({
      storybookUrl,
      storyFilePaths: ['Input/Input.stories.tsx'],
    });
    expect(inputStories).toHaveLength(1);
    expect(inputStories[0]!.id).toBe('input--text');

    // Filter with non-matching name returns empty
    const noMatch = await discoverStories({
      storybookUrl,
      componentNames: ['NonExistentComponent'],
    });
    expect(noMatch).toHaveLength(0);
  });
});
