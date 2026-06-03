import { mount } from '@vue/test-utils';
import WPromoGrid from './WPromoGrid.vue';
import WPromoItem from '../WPromoItem/WPromoItem.vue';

describe('WPromoGrid', () => {
  it('renders as a section', () => {
    const wrapper = mount(WPromoGrid);
    expect(wrapper.element.tagName).toBe('SECTION');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WPromoGrid);
    expect(wrapper.attributes('aria-label')).toBe('Promotional content');
  });

  it('applies default 2-col layout', () => {
    const wrapper = mount(WPromoGrid);
    expect(wrapper.classes()).toContain('promo-grid--2-col');
  });

  it('applies all layout variants', () => {
    const layouts = ['2-col', '1-2', '2-1', 'full', '3-col'] as const;
    for (const layout of layouts) {
      const wrapper = mount(WPromoGrid, { props: { layout } });
      expect(wrapper.classes()).toContain(`promo-grid--${layout}`);
    }
  });

  it('renders title when provided', () => {
    const wrapper = mount(WPromoGrid, { props: { title: 'Ideas' } });
    expect(wrapper.find('.promo-grid__title').text()).toBe('Ideas');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WPromoGrid);
    expect(wrapper.find('.promo-grid__title').exists()).toBe(false);
  });

  it('renders slot content', () => {
    const wrapper = mount(WPromoGrid, {
      slots: { default: '<div class="test">Item</div>' },
    });
    expect(wrapper.find('.test').exists()).toBe(true);
  });
});

describe('WPromoItem', () => {
  it('renders as a div by default', () => {
    const wrapper = mount(WPromoItem);
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders as a link when href provided', () => {
    const wrapper = mount(WPromoItem, { props: { href: '/promo' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/promo');
    expect(wrapper.classes()).toContain('promo-item--link');
  });

  it('renders image', () => {
    const wrapper = mount(WPromoItem, {
      props: { image: '/test.jpg', title: 'Test' },
    });
    const img = wrapper.find('.promo-item__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/test.jpg');
  });

  it('does not render image when not provided', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__image-wrap').exists()).toBe(false);
  });

  it('renders title', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Kitchen sale' } });
    expect(wrapper.find('.promo-item__title').text()).toBe('Kitchen sale');
  });

  it('renders eyebrow', () => {
    const wrapper = mount(WPromoItem, {
      props: { eyebrow: 'New', title: 'Test' },
    });
    expect(wrapper.find('.promo-item__eyebrow').text()).toBe('New');
  });

  it('renders CTA text', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', ctaText: 'Shop now' },
    });
    expect(wrapper.find('.promo-item__cta').text()).toBe('Shop now');
  });

  it('renders slot content', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test' },
      slots: { default: '<p>Body text</p>' },
    });
    expect(wrapper.find('.promo-item__content p').text()).toBe('Body text');
  });

  it('applies background colour', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', bgColor: '#ff0000' },
    });
    expect(wrapper.attributes('style')).toContain(
      'background-color: rgb(255, 0, 0)'
    );
  });

  it('applies text colour', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', textColor: '#ffffff' },
    });
    expect(wrapper.attributes('style')).toContain('color: rgb(255, 255, 255)');
  });

  it('applies image-only class when no title or slot', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/test.jpg' } });
    expect(wrapper.classes()).toContain('promo-item--image-only');
  });

  it('applies horizontal class', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', horizontal: true },
    });
    expect(wrapper.classes()).toContain('promo-item--horizontal');
  });

  it('uses lazy loading on image', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/test.jpg' } });
    expect(wrapper.find('.promo-item__image').attributes('loading')).toBe(
      'lazy'
    );
  });
});
