import type { Page } from 'playwright';
import type { CaptureOptions, CaptureResult } from './types.js';

/**
 * Capture a screenshot of a single Storybook story using Playwright.
 *
 * @param page - Playwright Page instance
 * @param options - Capture options including story ID, viewport, and timeouts
 * @returns CaptureResult with the PNG buffer and viewport used
 */
export async function captureStory(
  page: Page,
  options: CaptureOptions
): Promise<CaptureResult> {
  const { storybookUrl, storyId, viewport, timeout } = options;

  // Set viewport
  await page.setViewportSize(viewport);

  // Navigate to the story iframe
  const storyUrl = `${storybookUrl.replace(/\/$/, '')}/iframe.html?id=${encodeURIComponent(storyId)}&viewMode=story`;

  await page.goto(storyUrl, {
    waitUntil: 'domcontentloaded',
    timeout,
  });

  // Wait for the Storybook root element to be visible
  const rootSelector = '#storybook-root';
  try {
    await page.waitForSelector(rootSelector, {
      state: 'visible',
      timeout: 10000, // 10s max for root element — fail fast if story doesn't render
    });
  } catch {
    throw new Error(
      `Story "${storyId}" timed out after 10s waiting for root element to become visible`
    );
  }

  // Wait for network idle (no requests for the configured duration)
  try {
    await page.waitForLoadState('networkidle', {
      timeout: 5000,
    });
  } catch {
    // Network idle timeout is non-fatal — proceed with screenshot
  }

  // Brief settle time for CSS transitions
  await page.waitForTimeout(100);

  // Capture screenshot of the story root element
  const element = await page.$(rootSelector);
  if (!element) {
    throw new Error(
      `Story "${storyId}" root element not found after navigation`
    );
  }

  const buffer = await element.screenshot({ type: 'png' });

  return {
    buffer: Buffer.from(buffer),
    viewport,
  };
}
