import { mount } from '@vue/test-utils';
import WTitleBar from './WTitleBar.vue';

describe('WTitleBar', () => {
  // --- Default rendering ---

  it('renders with root class', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.classes()).toContain('w-title-bar');
  });

  it('renders heading with default h3 element', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.find('h3').exists()).toBe(true);
    expect(wrapper.find('h3').text()).toBe('Title');
  });

  it('renders heading with correct class', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.find('.w-title-bar__heading').exists()).toBe(true);
  });

  // --- Polymorphic heading ---

  it('renders as each supported heading element', () => {
    const elements = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span'] as const;
    for (const el of elements) {
      const wrapper = mount(WTitleBar, {
        props: { headingAs: el },
        slots: { default: 'Title' },
      });
      expect(wrapper.find(el).exists()).toBe(true);
    }
  });

  // --- Size ---

  it('defaults to medium size', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.classes()).toContain('w-title-bar--medium');
  });

  it('applies small size', () => {
    const wrapper = mount(WTitleBar, {
      props: { size: 'small' },
      slots: { default: 'Title' },
    });
    expect(wrapper.classes()).toContain('w-title-bar--small');
  });

  it('applies large size', () => {
    const wrapper = mount(WTitleBar, {
      props: { size: 'large' },
      slots: { default: 'Title' },
    });
    expect(wrapper.classes()).toContain('w-title-bar--large');
  });

  // --- Divider ---

  it('does not apply divider class by default', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.classes()).not.toContain('w-title-bar--divider');
  });

  it('applies divider class when divider is true', () => {
    const wrapper = mount(WTitleBar, {
      props: { divider: true },
      slots: { default: 'Title' },
    });
    expect(wrapper.classes()).toContain('w-title-bar--divider');
  });

  // --- Action slot ---

  it('does not render action wrapper when no action slot', () => {
    const wrapper = mount(WTitleBar, { slots: { default: 'Title' } });
    expect(wrapper.find('.w-title-bar__action').exists()).toBe(false);
  });

  it('renders action slot content', () => {
    const wrapper = mount(WTitleBar, {
      slots: {
        default: 'Title',
        action: '<button>View all</button>',
      },
    });
    expect(wrapper.find('.w-title-bar__action').exists()).toBe(true);
    expect(wrapper.find('.w-title-bar__action button').text()).toBe('View all');
  });

  // --- Default slot ---

  it('renders slot content in heading', () => {
    const wrapper = mount(WTitleBar, {
      slots: { default: 'Section heading' },
    });
    expect(wrapper.find('.w-title-bar__heading').text()).toBe(
      'Section heading'
    );
  });

  it('renders HTML slot content in heading', () => {
    const wrapper = mount(WTitleBar, {
      slots: { default: '<em>Emphasised</em> title' },
    });
    expect(wrapper.find('.w-title-bar__heading em').exists()).toBe(true);
    expect(wrapper.find('.w-title-bar__heading').text()).toBe(
      'Emphasised title'
    );
  });

  // --- Combined props ---

  it('combines heading level, size, divider, and action', () => {
    const wrapper = mount(WTitleBar, {
      props: { headingAs: 'h1', size: 'large', divider: true },
      slots: {
        default: 'Main Title',
        action: '<a href="#">See more</a>',
      },
    });
    expect(wrapper.find('h1').exists()).toBe(true);
    expect(wrapper.classes()).toContain('w-title-bar--large');
    expect(wrapper.classes()).toContain('w-title-bar--divider');
    expect(wrapper.find('.w-title-bar__action a').text()).toBe('See more');
  });
});
