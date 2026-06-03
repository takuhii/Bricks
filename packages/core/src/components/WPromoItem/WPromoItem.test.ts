import { mount } from '@vue/test-utils';
import WPromoItem from './WPromoItem.vue';

describe('WPromoItem', () => {
  it('renders as a div by default', () => {
    const wrapper = mount(WPromoItem);
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders as a link when href provided', () => {
    const wrapper = mount(WPromoItem, { props: { href: '/sale' } });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/sale');
  });

  it('applies link class when href provided', () => {
    const wrapper = mount(WPromoItem, { props: { href: '/sale' } });
    expect(wrapper.classes()).toContain('promo-item--link');
  });

  it('does not apply link class when no href', () => {
    const wrapper = mount(WPromoItem);
    expect(wrapper.classes()).not.toContain('promo-item--link');
  });

  // Image rendering
  it('renders image when provided', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/hero.jpg' } });
    const img = wrapper.find('.promo-item__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/hero.jpg');
  });

  it('does not render image wrap when no image', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__image-wrap').exists()).toBe(false);
  });

  it('uses lazy loading on image', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/hero.jpg' } });
    expect(wrapper.find('.promo-item__image').attributes('loading')).toBe(
      'lazy'
    );
  });

  // alt fallback logic
  it('uses alt for alt when provided', () => {
    const wrapper = mount(WPromoItem, {
      props: { image: '/hero.jpg', alt: 'Custom alt', title: 'Title' },
    });
    expect(wrapper.find('.promo-item__image').attributes('alt')).toBe(
      'Custom alt'
    );
  });

  it('falls back to title for alt when no alt prop', () => {
    const wrapper = mount(WPromoItem, {
      props: { image: '/hero.jpg', title: 'Kitchen sale' },
    });
    expect(wrapper.find('.promo-item__image').attributes('alt')).toBe(
      'Kitchen sale'
    );
  });

  it('falls back to empty string for alt when no alt or title', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/hero.jpg' } });
    expect(wrapper.find('.promo-item__image').attributes('alt')).toBe('');
  });

  // Text props
  it('renders title', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Kitchen sale' } });
    expect(wrapper.find('.promo-item__title').text()).toBe('Kitchen sale');
  });

  it('renders title as h3', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Sale' } });
    expect(wrapper.find('.promo-item__title').element.tagName).toBe('H3');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WPromoItem, {
      slots: { default: '<p>Content</p>' },
    });
    expect(wrapper.find('.promo-item__title').exists()).toBe(false);
  });

  it('renders eyebrow', () => {
    const wrapper = mount(WPromoItem, {
      props: { eyebrow: 'New', title: 'Test' },
    });
    expect(wrapper.find('.promo-item__eyebrow').text()).toBe('New');
  });

  it('does not render eyebrow when not provided', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__eyebrow').exists()).toBe(false);
  });

  it('renders CTA text', () => {
    const wrapper = mount(WPromoItem, { props: { ctaText: 'Shop now' } });
    expect(wrapper.find('.promo-item__cta').text()).toBe('Shop now');
  });

  it('does not render CTA when not provided', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__cta').exists()).toBe(false);
  });

  // Default slot
  it('renders default slot content', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test' },
      slots: { default: '<p>Body text</p>' },
    });
    expect(wrapper.find('.promo-item__content p').text()).toBe('Body text');
  });

  it('does not render content wrapper when no default slot', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__content').exists()).toBe(false);
  });

  // Body visibility
  it('renders body when title provided', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.find('.promo-item__body').exists()).toBe(true);
  });

  it('renders body when only ctaText provided', () => {
    const wrapper = mount(WPromoItem, { props: { ctaText: 'Shop' } });
    expect(wrapper.find('.promo-item__body').exists()).toBe(true);
  });

  it('renders body when only default slot provided', () => {
    const wrapper = mount(WPromoItem, {
      slots: { default: '<p>Content</p>' },
    });
    expect(wrapper.find('.promo-item__body').exists()).toBe(true);
  });

  it('does not render body when no title, slot, or ctaText', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/hero.jpg' } });
    expect(wrapper.find('.promo-item__body').exists()).toBe(false);
  });

  // image-only class
  it('applies image-only class when no title or slot', () => {
    const wrapper = mount(WPromoItem, { props: { image: '/hero.jpg' } });
    expect(wrapper.classes()).toContain('promo-item--image-only');
  });

  it('does not apply image-only class when title provided', () => {
    const wrapper = mount(WPromoItem, {
      props: { image: '/hero.jpg', title: 'Test' },
    });
    expect(wrapper.classes()).not.toContain('promo-item--image-only');
  });

  it('does not apply image-only class when default slot provided', () => {
    const wrapper = mount(WPromoItem, {
      props: { image: '/hero.jpg' },
      slots: { default: '<p>Content</p>' },
    });
    expect(wrapper.classes()).not.toContain('promo-item--image-only');
  });

  // Horizontal layout
  it('applies horizontal class', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', horizontal: true },
    });
    expect(wrapper.classes()).toContain('promo-item--horizontal');
  });

  it('does not apply horizontal class by default', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.classes()).not.toContain('promo-item--horizontal');
  });

  // Style bindings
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

  it('applies both colours together', () => {
    const wrapper = mount(WPromoItem, {
      props: { title: 'Test', bgColor: '#000000', textColor: '#ffffff' },
    });
    const style = wrapper.attributes('style');
    expect(style).toContain('background-color');
    expect(style).toContain('color');
  });

  it('does not apply style when no colours set', () => {
    const wrapper = mount(WPromoItem, { props: { title: 'Test' } });
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  // Combined rendering
  it('renders all props together', () => {
    const wrapper = mount(WPromoItem, {
      props: {
        image: '/hero.jpg',
        alt: 'Hero',
        eyebrow: 'New',
        title: 'Kitchen sale',
        ctaText: 'Shop now',
        href: '/kitchen',
        bgColor: '#f5f5f5',
        horizontal: true,
      },
      slots: { default: '<p>Great deals</p>' },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.find('.promo-item__image').attributes('alt')).toBe('Hero');
    expect(wrapper.find('.promo-item__eyebrow').text()).toBe('New');
    expect(wrapper.find('.promo-item__title').text()).toBe('Kitchen sale');
    expect(wrapper.find('.promo-item__content p').text()).toBe('Great deals');
    expect(wrapper.find('.promo-item__cta').text()).toBe('Shop now');
    expect(wrapper.classes()).toContain('promo-item--horizontal');
    expect(wrapper.classes()).toContain('promo-item--link');
  });
});
