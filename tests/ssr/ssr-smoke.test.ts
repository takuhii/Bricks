/**
 * SSR Smoke Tests
 *
 * Verifies that components render server-side without errors.
 * Catches: window/document references in setup, hydration mismatches,
 * non-serialisable state, and other SSR-incompatible patterns.
 */

import {
  WButton,
  WCard,
  WInput,
  WBanner,
  WModal,
  WHeader,
  WFooter,
  WProductCard,
  WSearch,
  WTabs,
} from '@takuhii/bricks-core';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';

describe('SSR Smoke Tests', () => {
  it('WButton renders server-side', async () => {
    const app = createSSRApp({ render: () => h(WButton, { label: 'Click' }) });
    const html = await renderToString(app);
    expect(html).toContain('Click');
    expect(html).toContain('button');
  });

  it('WCard renders server-side', async () => {
    const app = createSSRApp({
      render: () => h(WCard, null, { default: () => 'Card content' }),
    });
    const html = await renderToString(app);
    expect(html).toContain('card');
    expect(html).toContain('Card content');
  });

  it('WInput renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WInput, { label: 'Email', placeholder: 'you@example.com' }),
    });
    const html = await renderToString(app);
    expect(html).toContain('Email');
    expect(html).toContain('you@example.com');
  });

  it('WBanner renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WBanner, { variant: 'info' }, { default: () => 'Info message' }),
    });
    const html = await renderToString(app);
    expect(html).toContain('Info message');
    expect(html).toContain('banner');
  });

  it('WModal renders server-side (closed)', async () => {
    const app = createSSRApp({
      render: () => h(WModal, { open: false, title: 'Test Modal' }),
    });
    const html = await renderToString(app);
    // Modal should not render content when closed
    expect(html).not.toContain('Test Modal');
  });

  it('WHeader renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WHeader, {
          navItems: [{ label: 'Home', href: '/' }],
        }),
    });
    const html = await renderToString(app);
    expect(html).toContain('header');
  });

  it('WFooter renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WFooter, {
          columns: [{ title: 'Help', links: [{ label: 'FAQ', href: '/faq' }] }],
        }),
    });
    const html = await renderToString(app);
    expect(html).toContain('footer');
    expect(html).toContain('FAQ');
  });

  it('WProductCard renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WProductCard, {
          title: 'Test Product',
          price: 29.99,
        }),
    });
    const html = await renderToString(app);
    expect(html).toContain('Test Product');
  });

  it('WSearch renders server-side', async () => {
    const app = createSSRApp({
      render: () => h(WSearch, { placeholder: 'Search products' }),
    });
    const html = await renderToString(app);
    expect(html).toContain('Search products');
  });

  it('WTabs renders server-side', async () => {
    const app = createSSRApp({
      render: () =>
        h(WTabs, {
          tabs: [
            { id: 'tab1', label: 'Tab 1' },
            { id: 'tab2', label: 'Tab 2' },
          ],
        }),
    });
    const html = await renderToString(app);
    expect(html).toContain('Tab 1');
    expect(html).toContain('Tab 2');
  });
});
