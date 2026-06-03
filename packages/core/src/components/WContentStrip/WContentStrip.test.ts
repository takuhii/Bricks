import { mount } from '@vue/test-utils';
import WContentStrip from './WContentStrip.vue';
import WContentPanel from '../WContentPanel/WContentPanel.vue';

describe('WContentStrip', () => {
  it('renders as a section element', () => {
    const wrapper = mount(WContentStrip);
    expect(wrapper.element.tagName).toBe('SECTION');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WContentStrip);
    expect(wrapper.attributes('aria-label')).toBe('Featured content');
  });

  it('applies default 3-col class', () => {
    const wrapper = mount(WContentStrip);
    expect(wrapper.classes()).toContain('content-strip--3-col');
  });

  it('renders title when provided', () => {
    const wrapper = mount(WContentStrip, {
      props: { title: 'Kitchens & Bathrooms' },
    });
    expect(wrapper.find('.content-strip__title').text()).toBe(
      'Kitchens & Bathrooms'
    );
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WContentStrip);
    expect(wrapper.find('.content-strip__title').exists()).toBe(false);
  });

  it('applies all column variants', () => {
    const cols = [1, 2, 3, 4] as const;
    for (const col of cols) {
      const wrapper = mount(WContentStrip, { props: { columns: col } });
      expect(wrapper.classes()).toContain(`content-strip--${col}-col`);
    }
  });

  it('renders slot content', () => {
    const wrapper = mount(WContentStrip, {
      slots: { default: '<div class="test-panel">Panel</div>' },
    });
    expect(wrapper.find('.test-panel').exists()).toBe(true);
  });

  it('renders cta slot', () => {
    const wrapper = mount(WContentStrip, {
      slots: { cta: '<button>CTA</button>' },
    });
    expect(wrapper.find('.content-strip__cta button').exists()).toBe(true);
  });

  it('does not render cta area when slot is empty', () => {
    const wrapper = mount(WContentStrip);
    expect(wrapper.find('.content-strip__cta').exists()).toBe(false);
  });
});

describe('WContentPanel', () => {
  it('renders as a div by default', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders as a link when href is provided', () => {
    const wrapper = mount(WContentPanel, { props: { href: '/offers' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/offers');
    expect(wrapper.classes()).toContain('content-panel--clickable');
  });

  it('applies default variant', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.classes()).toContain('content-panel--default');
  });

  it('applies all variant options', () => {
    const variants = ['default', 'primary', 'dark', 'light'] as const;
    for (const variant of variants) {
      const wrapper = mount(WContentPanel, { props: { variant } });
      expect(wrapper.classes()).toContain(`content-panel--${variant}`);
    }
  });

  it('renders image', () => {
    const wrapper = mount(WContentPanel, {
      props: { image: '/test.jpg', alt: 'Test' },
    });
    const img = wrapper.find('.content-panel__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/test.jpg');
    expect(img.attributes('alt')).toBe('Test');
  });

  it('does not render image area when no image', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__image-wrap').exists()).toBe(false);
  });

  it('renders eyebrow text', () => {
    const wrapper = mount(WContentPanel, { props: { eyebrow: 'New' } });
    expect(wrapper.find('.content-panel__eyebrow').text()).toBe('New');
  });

  it('renders title', () => {
    const wrapper = mount(WContentPanel, { props: { title: 'Sale' } });
    expect(wrapper.find('.content-panel__title').text()).toBe('Sale');
  });

  it('renders subtitle', () => {
    const wrapper = mount(WContentPanel, {
      props: { subtitle: 'Limited time' },
    });
    expect(wrapper.find('.content-panel__subtitle').text()).toBe(
      'Limited time'
    );
  });

  it('renders default slot content', () => {
    const wrapper = mount(WContentPanel, {
      slots: { default: '<p>Body text</p>' },
    });
    expect(wrapper.find('.content-panel__content p').text()).toBe('Body text');
  });

  it('renders badge slot', () => {
    const wrapper = mount(WContentPanel, {
      slots: { badge: 'Ends Friday' },
    });
    expect(wrapper.find('.content-panel__badge').text()).toBe('Ends Friday');
  });

  it('renders overlay slot', () => {
    const wrapper = mount(WContentPanel, {
      props: { image: '/test.jpg' },
      slots: { overlay: '<strong>50% off</strong>' },
    });
    expect(wrapper.find('.content-panel__overlay strong').exists()).toBe(true);
  });
});
