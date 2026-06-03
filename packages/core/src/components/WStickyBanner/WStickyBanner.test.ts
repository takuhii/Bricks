import { mount } from '@vue/test-utils';
import WStickyBanner from './WStickyBanner.vue';

describe('WStickyBanner', () => {
  it('renders the banner', () => {
    const wrapper = mount(WStickyBanner, { props: { text: 'Sale' } });
    expect(wrapper.find('.sticky-banner').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WStickyBanner);
    expect(wrapper.find('.sticky-banner').attributes('aria-label')).toBe(
      'Promotional banner'
    );
  });

  it('renders text', () => {
    const wrapper = mount(WStickyBanner, { props: { text: 'Garden offers' } });
    expect(wrapper.find('.sticky-banner__text').text()).toBe('Garden offers');
  });

  it('renders as link when href provided', () => {
    const wrapper = mount(WStickyBanner, {
      props: { text: 'Sale', href: '/sale' },
    });
    const link = wrapper.find('.sticky-banner__link');
    expect(link.exists()).toBe(true);
    expect(link.attributes('href')).toBe('/sale');
  });

  it('renders arrow by default with link', () => {
    const wrapper = mount(WStickyBanner, {
      props: { text: 'Sale', href: '#' },
    });
    expect(wrapper.find('.sticky-banner__arrow').exists()).toBe(true);
  });

  it('hides arrow when showArrow is false', () => {
    const wrapper = mount(WStickyBanner, {
      props: { text: 'Sale', href: '#', showArrow: false },
    });
    expect(wrapper.find('.sticky-banner__arrow').exists()).toBe(false);
  });

  it('applies primary variant by default', () => {
    const wrapper = mount(WStickyBanner);
    expect(wrapper.find('.sticky-banner').classes()).toContain(
      'sticky-banner--primary'
    );
  });

  it('applies dark variant', () => {
    const wrapper = mount(WStickyBanner, { props: { variant: 'dark' } });
    expect(wrapper.find('.sticky-banner').classes()).toContain(
      'sticky-banner--dark'
    );
  });

  it('applies custom variant with inline styles', () => {
    const wrapper = mount(WStickyBanner, {
      props: { variant: 'custom', bgColor: '#ff0000', textColor: '#ffffff' },
    });
    expect(wrapper.find('.sticky-banner').classes()).toContain(
      'sticky-banner--custom'
    );
    const style = wrapper.find('.sticky-banner').attributes('style');
    expect(style).toContain('background-color');
    expect(style).toContain('color');
  });

  it('applies background image for custom variant', () => {
    const wrapper = mount(WStickyBanner, {
      props: { variant: 'custom', bgImage: '/bg.jpg' },
    });
    const style = wrapper.find('.sticky-banner').attributes('style');
    expect(style).toContain('background-image');
  });

  it('does not apply inline styles for non-custom variants', () => {
    const wrapper = mount(WStickyBanner, {
      props: { variant: 'primary', bgColor: '#ff0000' },
    });
    expect(wrapper.find('.sticky-banner').attributes('style')).toBeUndefined();
  });

  it('shows close button when dismissible', () => {
    const wrapper = mount(WStickyBanner, { props: { dismissible: true } });
    expect(wrapper.find('.sticky-banner__close').exists()).toBe(true);
  });

  it('does not show close button by default', () => {
    const wrapper = mount(WStickyBanner);
    expect(wrapper.find('.sticky-banner__close').exists()).toBe(false);
  });

  it('hides banner on dismiss', async () => {
    const wrapper = mount(WStickyBanner, { props: { dismissible: true } });
    await wrapper.find('.sticky-banner__close').trigger('click');
    expect(wrapper.find('.sticky-banner').exists()).toBe(false);
    expect(wrapper.emitted('dismiss')).toBeTruthy();
  });

  it('renders slot content', () => {
    const wrapper = mount(WStickyBanner, {
      slots: { default: '<img src="/promo.png" alt="Promo" />' },
    });
    expect(wrapper.find('img').exists()).toBe(true);
  });

  it('slot content overrides text prop', () => {
    const wrapper = mount(WStickyBanner, {
      props: { text: 'Text prop' },
      slots: { default: '<span class="custom">Custom</span>' },
    });
    expect(wrapper.find('.custom').exists()).toBe(true);
    expect(wrapper.find('.sticky-banner__text').exists()).toBe(false);
  });

  it('has banner role', () => {
    const wrapper = mount(WStickyBanner);
    expect(wrapper.find('.sticky-banner').attributes('role')).toBe('banner');
  });

  it('does not apply bgImage style when variant is not custom', () => {
    const wrapper = mount(WStickyBanner, {
      props: { variant: 'primary', bgImage: '/bg.jpg' },
    });
    expect(wrapper.find('.sticky-banner').attributes('style')).toBeUndefined();
  });

  it('applies all custom styles together', () => {
    const wrapper = mount(WStickyBanner, {
      props: {
        variant: 'custom',
        bgColor: '#000',
        textColor: '#fff',
        bgImage: '/promo.jpg',
      },
    });
    const style = wrapper.find('.sticky-banner').attributes('style');
    expect(style).toContain('background-color');
    expect(style).toContain('color');
    expect(style).toContain('background-image');
    expect(style).toContain('background-size');
    expect(style).toContain('background-position');
  });

  it('custom variant without any style props returns no inline style', () => {
    const wrapper = mount(WStickyBanner, { props: { variant: 'custom' } });
    expect(wrapper.find('.sticky-banner').attributes('style')).toBeUndefined();
  });

  it('renders text without link when no href', () => {
    const wrapper = mount(WStickyBanner, { props: { text: 'Sale now on' } });
    expect(wrapper.find('.sticky-banner__link').exists()).toBe(false);
    expect(wrapper.find('.sticky-banner__text').text()).toBe('Sale now on');
  });

  it('emits dismiss event when close button clicked', async () => {
    const wrapper = mount(WStickyBanner, { props: { dismissible: true } });
    await wrapper.find('.sticky-banner__close').trigger('click');
    expect(wrapper.emitted('dismiss')).toHaveLength(1);
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WStickyBanner, {
      props: { ariaLabel: 'Sale banner' },
    });
    expect(wrapper.find('.sticky-banner').attributes('aria-label')).toBe(
      'Sale banner'
    );
  });
});
