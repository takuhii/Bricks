import { mount } from '@vue/test-utils';
import WToolbar from './WToolbar.vue';
import WIconLink from '../WIconLink/WIconLink.vue';

const items = [
  { icon: 'mdi:lightbulb-outline', label: 'Ideas', href: '/ideas' },
  { icon: 'mdi:truck-outline', label: 'Track order', href: '/track' },
];

describe('WToolbar', () => {
  it('renders the toolbar', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    expect(wrapper.find('.toolbar').exists()).toBe(true);
  });

  it('has toolbar role', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    expect(wrapper.attributes('role')).toBe('toolbar');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    expect(wrapper.attributes('aria-label')).toBe('Utility toolbar');
  });

  it('renders WIconLink for each item', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    const links = wrapper.findAllComponents(WIconLink);
    expect(links).toHaveLength(2);
    expect(links[0].props('icon')).toBe('mdi:lightbulb-outline');
    expect(links[0].props('label')).toBe('Ideas');
    expect(links[1].props('label')).toBe('Track order');
  });

  it('passes icon-position left to WIconLink', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    const link = wrapper.findComponent(WIconLink);
    expect(link.props('iconPosition')).toBe('left');
  });

  it('applies default dark variant', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    expect(wrapper.classes()).toContain('toolbar--dark');
  });

  it('applies all variant options', () => {
    const variants = ['dark', 'light', 'primary'] as const;
    for (const variant of variants) {
      const wrapper = mount(WToolbar, { props: { items, variant } });
      expect(wrapper.classes()).toContain(`toolbar--${variant}`);
    }
  });

  it('renders left slot when provided', () => {
    const wrapper = mount(WToolbar, {
      props: { items },
      slots: { start: '<span class="brand">Logo</span>' },
    });
    expect(wrapper.find('.toolbar__left .brand').text()).toBe('Logo');
  });

  it('does not render left area when slot is empty', () => {
    const wrapper = mount(WToolbar, { props: { items } });
    expect(wrapper.find('.toolbar__left').exists()).toBe(false);
  });

  it('renders default slot content over items', () => {
    const wrapper = mount(WToolbar, {
      slots: { default: '<a href="/custom" class="custom-link">Custom</a>' },
    });
    expect(wrapper.find('.custom-link').exists()).toBe(true);
    expect(wrapper.findComponent(WIconLink).exists()).toBe(false);
  });

  it('renders with empty items', () => {
    const wrapper = mount(WToolbar, { props: { items: [] } });
    expect(wrapper.find('.toolbar').exists()).toBe(true);
    expect(wrapper.findAllComponents(WIconLink)).toHaveLength(0);
  });
});
