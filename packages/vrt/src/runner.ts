import { chromium } from 'playwright';
import { BaselineStore } from './baseline-store.js';
import { captureStory } from './capture.js';
import { detectChanges } from './change-detection.js';
import { compareScreenshots } from './comparator.js';
import { discoverStories } from './discovery.js';
import { requiresDocker, runInDocker } from './docker.js';
import { ManifestManager } from './manifest-manager.js';
import {
  formatBaselineUpdateSummary,
  formatSummary,
  generateReport,
} from './reporter.js';
import { S3BaselineStore } from './s3-baseline-store.js';
import {
  startStorybookServer,
  stopStorybookServer,
} from './storybook-server.js';
import type {
  StoryResult,
  VRTConfig,
  VRTResult,
  VRTRunnerOptions,
} from './types.js';

/** Unified interface for baseline stores (sync or async) */
interface BaselineStoreAdapter {
  getBaselinePath(storyId: string): string;
  readBaseline(storyId: string): Promise<Buffer | null>;
  writeBaseline(storyId: string, buffer: Buffer): Promise<void>;
  getS3Key?(storyId: string): string;
}

/** Wraps the synchronous BaselineStore in an async adapter */
function wrapLocalStore(store: BaselineStore): BaselineStoreAdapter {
  return {
    getBaselinePath: (storyId) => store.getBaselinePath(storyId),
    readBaseline: async (storyId) => store.readBaseline(storyId),
    writeBaseline: async (storyId, buffer) =>
      store.writeBaseline(storyId, buffer),
  };
}

/** Creates the appropriate baseline store based on config */
function createBaselineStore(config: VRTConfig): BaselineStoreAdapter {
  if (config.s3) {
    console.log(
      `Using S3 baseline store: s3://${config.s3.bucket}/${config.s3.prefix ?? 'vrt-baselines/'}`
    );
    return new S3BaselineStore(config.s3);
  }
  return wrapLocalStore(new BaselineStore(config.baselineDir));
}

export interface RunVRTOptions extends VRTRunnerOptions {
  /** Configuration loaded from vrt.config.ts */
  config: VRTConfig;
  /** Whether running in CI mode */
  ci?: boolean;
  /** Target branch for change detection in CI */
  targetBranch?: string;
  /** Project root directory */
  projectRoot?: string;
  /** Raw CLI args (for Docker delegation) */
  rawArgs?: string[];
}

/**
 * Main VRT orchestrator — runs the full visual regression testing pipeline.
 */
export async function runVRT(options: RunVRTOptions): Promise<VRTResult> {
  const {
    config,
    filter,
    updateBaselines,
    fullSuite,
    ci,
    targetBranch,
    projectRoot = process.cwd(),
    rawArgs = [],
  } = options;

  const startTime = Date.now();

  // 1. Check if Docker delegation is needed
  if (requiresDocker() && !process.env.VRT_IN_DOCKER) {
    console.log('macOS/Windows detected — delegating to Docker...');
    const exitCode = await runInDocker({
      image: config.dockerImage,
      args: rawArgs,
      projectRoot,
    });
    process.exit(exitCode);
  }

  // 2. Determine which stories to test
  let componentFilter: string[] | undefined = filter;

  if (!fullSuite && !filter && ci && targetBranch) {
    const changeResult = detectChanges({
      targetBranch,
      sharedDependencyPaths: config.sharedDependencyPaths,
      projectRoot,
    });

    console.log(`Change detection: ${changeResult.reason}`);

    if (
      changeResult.mode === 'selective' &&
      changeResult.components.length > 0
    ) {
      componentFilter = changeResult.components;
    } else if (
      changeResult.mode === 'selective' &&
      changeResult.components.length === 0
    ) {
      console.log('No component changes detected — skipping VRT.');
      return {
        stories: [],
        duration: 0,
        passed: 0,
        failed: 0,
        newBaselines: 0,
      };
    }
  }

  // 3. Start Storybook if needed
  const storybookUrl = options.storybookUrl ?? config.storybookUrl;
  const storybookProcess = await startStorybookServer({
    url: storybookUrl,
    command: config.storybookCommand,
    timeout: config.serverTimeout,
  });

  try {
    // 4. Discover stories
    const stories = await discoverStories({
      storybookUrl,
      componentNames: componentFilter,
    });

    if (stories.length === 0) {
      console.log('No stories found to test.');
      return {
        stories: [],
        duration: 0,
        passed: 0,
        failed: 0,
        newBaselines: 0,
      };
    }

    console.log(`Found ${stories.length} stories to test.`);

    // 5. Launch browser
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();

    const baselineStore = createBaselineStore(config);
    const results: StoryResult[] = [];
    // Collect buffers during --update-baselines for manifest generation
    const writtenBuffers = new Map<string, Buffer>();

    try {
      // 6. Process stories in parallel batches
      const concurrency = 5;

      for (let i = 0; i < stories.length; i += concurrency) {
        const batch = stories.slice(i, i + concurrency);
        const batchResults = await Promise.all(
          batch.map(async (story) => {
            const storyOverrides = config.stories?.[story.id];

            if (storyOverrides?.skip) {
              return null;
            }

            const viewport =
              storyOverrides?.viewport ?? options.viewport ?? config.viewport;
            const threshold = storyOverrides?.threshold ?? config.threshold;

            const page = await context.newPage();
            try {
              const capture = await captureStory(page, {
                storybookUrl,
                storyId: story.id,
                viewport,
                timeout: config.renderTimeout,
                networkIdleTimeout: config.networkIdleTimeout,
              });

              if (updateBaselines) {
                await baselineStore.writeBaseline(story.id, capture.buffer);
                writtenBuffers.set(story.id, capture.buffer);
                return {
                  storyId: story.id,
                  title: story.title,
                  status: 'new-baseline' as const,
                  threshold,
                  screenshotPath: baselineStore.getBaselinePath(story.id),
                  baselinePath: baselineStore.getBaselinePath(story.id),
                };
              } else {
                const baseline = await baselineStore.readBaseline(story.id);

                if (!baseline) {
                  await baselineStore.writeBaseline(story.id, capture.buffer);
                  return {
                    storyId: story.id,
                    title: story.title,
                    status: 'new-baseline' as const,
                    threshold,
                    screenshotPath: baselineStore.getBaselinePath(story.id),
                    baselinePath: baselineStore.getBaselinePath(story.id),
                  };
                } else {
                  const comparison = compareScreenshots(
                    baseline,
                    capture.buffer,
                    { threshold }
                  );
                  return {
                    storyId: story.id,
                    title: story.title,
                    status: comparison.match
                      ? ('passed' as const)
                      : ('failed' as const),
                    diffPercentage: comparison.diffPercentage,
                    threshold,
                    screenshotPath: baselineStore.getBaselinePath(story.id),
                    baselinePath: baselineStore.getBaselinePath(story.id),
                  };
                }
              }
            } catch (error) {
              return {
                storyId: story.id,
                title: story.title,
                status: 'error' as const,
                error: error instanceof Error ? error.message : String(error),
                threshold,
                screenshotPath: '',
                baselinePath: baselineStore.getBaselinePath(story.id),
              };
            } finally {
              await page.close();
            }
          })
        );

        for (const result of batchResults) {
          if (result) results.push(result);
        }
      }
    } finally {
      await browser.close();
    }

    const duration = Date.now() - startTime;
    const passed = results.filter((r) => r.status === 'passed').length;
    const failed = results.filter((r) => r.status === 'failed').length;
    const newBaselines = results.filter(
      (r) => r.status === 'new-baseline'
    ).length;

    // 7. Generate report
    generateReport({
      outputDir: 'vrt-report',
      results,
      duration,
    });

    // 8. Output summary
    if (updateBaselines) {
      const added = results.filter((r) => r.status === 'new-baseline').length;
      console.log(
        formatBaselineUpdateSummary({ added, modified: 0, unchanged: 0 })
      );
    } else {
      console.log(formatSummary(results, duration));
    }

    // 9. Generate manifest (only when S3 is configured)
    if (updateBaselines && config.s3) {
      const manifestManager = new ManifestManager(projectRoot);
      const entries = results
        .filter((r) => r.status === 'new-baseline')
        .map((r) => ({
          storyId: r.storyId,
          s3Key: baselineStore.getS3Key!(r.storyId),
          buffer: writtenBuffers.get(r.storyId)!,
        }));
      const manifest = manifestManager.generateManifest(entries);
      manifestManager.write(manifest);
      console.log(
        '📋 Updated vrt-baselines.json — commit this file with your changes.'
      );
    }

    return { stories: results, duration, passed, failed, newBaselines };
  } finally {
    // 10. Graceful Storybook shutdown
    stopStorybookServer(storybookProcess);
  }
}
