import { mount } from '@vue/test-utils';
import WCategoryBubble from './WCategoryBubble.vue';

describe('WCategoryBubble', () => {
  it('renders the bubble', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Sheds' },
    });
    expect(wrapper.find('.category-bubble').exists()).toBe(true);
  });

  it('renders as a div when no href', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Sheds' },
    });
    expect(wrapper.element.tagName).toBe('DIV');
  });

  it('renders as a link when href provided', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Sheds', href: '/sheds' },
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/sheds');
  });

  it('renders the circular image', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Sheds' },
    });
    const img = wrapper.find('.category-bubble__image');
    expect(img.exists()).toBe(true);
    expect(img.attributes('src')).toBe('/test.jpg');
    expect(img.attributes('alt')).toBe('Sheds');
  });

  it('renders the label', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Lawn Mowers' },
    });
    expect(wrapper.find('.category-bubble__label').text()).toBe('Lawn Mowers');
  });

  it('applies default size class', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Test' },
    });
    expect(wrapper.classes()).toContain('category-bubble--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WCategoryBubble, {
        props: { image: '/test.jpg', label: 'Test', size },
      });
      expect(wrapper.classes()).toContain(`category-bubble--${size}`);
    }
  });

  it('emits click when link is clicked', async () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Sheds', href: '#' },
    });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('uses lazy loading on image', () => {
    const wrapper = mount(WCategoryBubble, {
      props: { image: '/test.jpg', label: 'Test' },
    });
    expect(wrapper.find('.category-bubble__image').attributes('loading')).toBe(
      'lazy'
    );
  });
});
