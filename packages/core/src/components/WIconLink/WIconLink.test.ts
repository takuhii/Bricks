import { mount } from '@vue/test-utils';
import WIconLink from './WIconLink.vue';

describe('WIconLink', () => {
  it('renders as a link when href is provided', () => {
    const wrapper = mount(WIconLink, {
      props: { icon: 'mdi:home', href: '/' },
    });
    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('/');
  });

  it('renders as a button when no href or to', () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:home' } });
    expect(wrapper.element.tagName).toBe('BUTTON');
  });

  it('renders the icon', () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:account' } });
    const icon = wrapper.findComponent({ name: 'WIcons' });
    expect(icon.exists()).toBe(true);
    expect(icon.props('icon')).toBe('mdi:account');
  });

  it('renders label text', () => {
    const wrapper = mount(WIconLink, {
      props: { icon: 'mdi:home', label: 'Home' },
    });
    expect(wrapper.find('.icon-link__label').text()).toBe('Home');
  });

  it('renders slot content over label prop', () => {
    const wrapper = mount(WIconLink, {
      props: { icon: 'mdi:home', label: 'Prop label' },
      slots: { default: 'Slot label' },
    });
    expect(wrapper.find('.icon-link__label').text()).toBe('Slot label');
  });

  it('applies default position class (top)', () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:home' } });
    expect(wrapper.classes()).toContain('icon-link--top');
  });

  it('applies all position variants', () => {
    const positions = ['top', 'bottom', 'left', 'right'] as const;
    for (const pos of positions) {
      const wrapper = mount(WIconLink, {
        props: { icon: 'mdi:home', iconPosition: pos },
      });
      expect(wrapper.classes()).toContain(`icon-link--${pos}`);
    }
  });

  it('applies default size class (medium)', () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:home' } });
    expect(wrapper.classes()).toContain('icon-link--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WIconLink, { props: { icon: 'mdi:home', size } });
      expect(wrapper.classes()).toContain(`icon-link--${size}`);
    }
  });

  it('emits click event', async () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:home' } });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('hides icon from screen readers', () => {
    const wrapper = mount(WIconLink, { props: { icon: 'mdi:home' } });
    const icon = wrapper.findComponent({ name: 'WIcons' });
    expect(icon.attributes('aria-hidden')).toBe('true');
  });
});
