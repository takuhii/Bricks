import { mount } from '@vue/test-utils';
import WIcons from './WIcons.vue';

// Mock @iconify/vue
vi.mock('@iconify/vue', () => ({
  Icon: {
    name: 'Icon',
    props: [
      'icon',
      'width',
      'height',
      'rotate',
      'flip',
      'inline',
      'aria-label',
      'aria-hidden',
    ],
    template: '<span class="mock-icon" v-bind="$props"></span>',
  },
}));

describe('WIcons', () => {
  it('renders with required icon prop', () => {
    const wrapper = mount(WIcons, {
      props: {
        icon: 'mdi:home',
      },
    });

    expect(wrapper.find('.icons').exists()).toBe(true);
    expect(wrapper.props('icon')).toBe('mdi:home');
  });

  it('applies size classes correctly', () => {
    const wrapper = mount(WIcons, {
      props: {
        icon: 'mdi:home',
        size: 'large',
      },
    });

    expect(wrapper.find('.icons--large').exists()).toBe(true);
  });

  it('applies color style when provided', () => {
    const wrapper = mount(WIcons, {
      props: {
        icon: 'mdi:home',
        color: 'red',
      },
    });

    const iconElement = wrapper.find('.icons');
    expect(iconElement.attributes('style')).toContain('color: red');
  });

  it('uses medium size as default', () => {
    const wrapper = mount(WIcons, {
      props: {
        icon: 'mdi:home',
      },
    });

    expect(wrapper.find('.icons--medium').exists()).toBe(true);
  });
});
