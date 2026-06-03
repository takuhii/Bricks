import { mount } from '@vue/test-utils';
import WLogo from './WLogo.vue';

describe('WLogo', () => {
  it('renders as a span by default', () => {
    const wrapper = mount(WLogo);
    expect(wrapper.element.tagName).toBe('SPAN');
  });

  it('renders as a link when href is provided', () => {
    const wrapper = mount(WLogo, { props: { href: '/' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/');
  });

  it('applies default size class', () => {
    const wrapper = mount(WLogo);
    expect(wrapper.classes()).toContain('logo--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WLogo, { props: { size } });
      expect(wrapper.classes()).toContain(`logo--${size}`);
    }
  });

  it('applies default variant class', () => {
    const wrapper = mount(WLogo);
    expect(wrapper.classes()).toContain('logo--default');
  });

  it('applies all variant options', () => {
    const variants = ['default', 'light', 'dark', 'inverse'] as const;
    for (const variant of variants) {
      const wrapper = mount(WLogo, { props: { variant } });
      expect(wrapper.classes()).toContain(`logo--${variant}`);
    }
  });

  it('renders default SVG when no slot content', () => {
    const wrapper = mount(WLogo);
    expect(wrapper.find('svg').exists()).toBe(true);
  });

  it('renders slot content when provided', () => {
    const wrapper = mount(WLogo, {
      slots: { default: '<img src="/logo.svg" alt="Custom logo" />' },
    });
    expect(wrapper.find('svg').exists()).toBe(false);
    expect(wrapper.find('img').exists()).toBe(true);
  });

  it('sets aria-label on link variant', () => {
    const wrapper = mount(WLogo, { props: { href: '/' } });
    expect(wrapper.attributes('aria-label')).toBe('Home');
  });

  it('uses custom aria-label', () => {
    const wrapper = mount(WLogo, {
      props: { href: '/', ariaLabel: 'Go home' },
    });
    expect(wrapper.attributes('aria-label')).toBe('Go home');
  });

  it('sets role="img" when not a link', () => {
    const wrapper = mount(WLogo);
    expect(wrapper.attributes('role')).toBe('img');
  });

  it('sets role="link" when href is provided', () => {
    const wrapper = mount(WLogo, { props: { href: '/' } });
    expect(wrapper.attributes('role')).toBe('link');
  });

  it('hides from screen readers when decorative', () => {
    const wrapper = mount(WLogo, { props: { ariaLabel: '' } });
    expect(wrapper.attributes('aria-hidden')).toBe('true');
  });

  it('is visible to screen readers when aria-label is set', () => {
    const wrapper = mount(WLogo, { props: { ariaLabel: 'Bricks' } });
    expect(wrapper.attributes('aria-hidden')).toBeUndefined();
  });
});
