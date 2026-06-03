import { mount } from '@vue/test-utils';
import WContentPanel from './WContentPanel.vue';

describe('WContentPanel', () => {
  it('renders as a div by default', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders as a link when href provided', () => {
    const wrapper = mount(WContentPanel, { props: { href: '/promo' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/promo');
  });

  it('applies clickable class when href provided', () => {
    const wrapper = mount(WContentPanel, { props: { href: '/promo' } });
    expect(wrapper.classes()).toContain('content-panel--clickable');
  });

  it('does not apply clickable class when no href', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.classes()).not.toContain('content-panel--clickable');
  });

  it('applies default variant class', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.classes()).toContain('content-panel--default');
  });

  it('applies all variant classes', () => {
    const variants = ['default', 'primary', 'dark', 'light'] as const;
    for (const variant of variants) {
      const wrapper = mount(WContentPanel, { props: { variant } });
      expect(wrapper.classes()).toContain(`content-panel--${variant}`);
    }
  });

  it('renders image when provided', () => {
    const wrapper = mount(WContentPanel, { props: { image: '/test.jpg' } });
    const img = wrapper.find('.content-panel__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/test.jpg');
  });

  it('does not render image wrap when no image', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__image-wrap').exists()).toBe(false);
  });

  it('applies alt to image', () => {
    const wrapper = mount(WContentPanel, {
      props: { image: '/test.jpg', alt: 'A kitchen' },
    });
    expect(wrapper.find('.content-panel__image').attributes('alt')).toBe(
      'A kitchen'
    );
  });

  it('defaults alt to empty string', () => {
    const wrapper = mount(WContentPanel, { props: { image: '/test.jpg' } });
    expect(wrapper.find('.content-panel__image').attributes('alt')).toBe('');
  });

  it('uses lazy loading on image', () => {
    const wrapper = mount(WContentPanel, { props: { image: '/test.jpg' } });
    expect(wrapper.find('.content-panel__image').attributes('loading')).toBe(
      'lazy'
    );
  });

  it('renders title when provided', () => {
    const wrapper = mount(WContentPanel, { props: { title: 'Sale now on' } });
    expect(wrapper.find('.content-panel__title').text()).toBe('Sale now on');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__title').exists()).toBe(false);
  });

  it('renders eyebrow when provided', () => {
    const wrapper = mount(WContentPanel, { props: { eyebrow: 'New' } });
    expect(wrapper.find('.content-panel__eyebrow').text()).toBe('New');
  });

  it('does not render eyebrow when not provided', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__eyebrow').exists()).toBe(false);
  });

  it('renders subtitle when provided', () => {
    const wrapper = mount(WContentPanel, {
      props: { subtitle: 'Limited time' },
    });
    expect(wrapper.find('.content-panel__subtitle').text()).toBe(
      'Limited time'
    );
  });

  it('does not render subtitle when not provided', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__subtitle').exists()).toBe(false);
  });

  it('renders default slot content', () => {
    const wrapper = mount(WContentPanel, {
      slots: { default: '<p>Body text</p>' },
    });
    expect(wrapper.find('.content-panel__content p').text()).toBe('Body text');
  });

  it('does not render content wrapper when no default slot', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__content').exists()).toBe(false);
  });

  it('renders badge slot', () => {
    const wrapper = mount(WContentPanel, {
      slots: { badge: '<span>HOT</span>' },
    });
    expect(wrapper.find('.content-panel__badge span').text()).toBe('HOT');
  });

  it('does not render badge wrapper when no badge slot', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__badge').exists()).toBe(false);
  });

  it('renders overlay slot inside image wrap', () => {
    const wrapper = mount(WContentPanel, {
      props: { image: '/test.jpg' },
      slots: { overlay: '<div class="custom-overlay">Overlay</div>' },
    });
    expect(wrapper.find('.content-panel__overlay .custom-overlay').text()).toBe(
      'Overlay'
    );
  });

  it('does not render overlay when no overlay slot', () => {
    const wrapper = mount(WContentPanel, { props: { image: '/test.jpg' } });
    expect(wrapper.find('.content-panel__overlay').exists()).toBe(false);
  });

  it('does not render overlay when no image even if overlay slot provided', () => {
    const wrapper = mount(WContentPanel, {
      slots: { overlay: '<div>Overlay</div>' },
    });
    expect(wrapper.find('.content-panel__overlay').exists()).toBe(false);
  });

  it('renders all text props together', () => {
    const wrapper = mount(WContentPanel, {
      props: { eyebrow: 'New', title: 'Kitchen sale', subtitle: 'Ends soon' },
    });
    expect(wrapper.find('.content-panel__eyebrow').text()).toBe('New');
    expect(wrapper.find('.content-panel__title').text()).toBe('Kitchen sale');
    expect(wrapper.find('.content-panel__subtitle').text()).toBe('Ends soon');
  });

  it('always renders body wrapper', () => {
    const wrapper = mount(WContentPanel);
    expect(wrapper.find('.content-panel__body').exists()).toBe(true);
  });
});
