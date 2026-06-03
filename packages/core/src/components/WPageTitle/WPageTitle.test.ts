import { mount } from '@vue/test-utils';
import WPageTitle from './WPageTitle.vue';

describe('WPageTitle', () => {
  it('renders with default props', () => {
    const wrapper = mount(WPageTitle, {
      slots: {
        default: 'Test Title',
      },
    });

    expect(wrapper.find('h1').exists()).toBe(true);
    expect(wrapper.find('h1').text()).toBe('Test Title');
    expect(wrapper.find('.page-title').exists()).toBe(true);
  });

  it('applies correct heading level', () => {
    const headingLevels = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

    for (const level of headingLevels) {
      const wrapper = mount(WPageTitle, {
        props: {
          headingLevel: level,
        },
        slots: {
          default: 'Test Title',
        },
      });

      expect(wrapper.find(level).exists()).toBe(true);
    }
  });

  it('applies variant classes correctly', () => {
    const variants = ['default', 'display', 'section'] as const;

    for (const variant of variants) {
      const wrapper = mount(WPageTitle, {
        props: {
          variant,
        },
        slots: {
          default: 'Test Title',
        },
      });

      expect(wrapper.find('.page-title').classes()).toContain(
        `page-title--${variant}`
      );
    }
  });

  it('uses default values when no props provided', () => {
    const wrapper = mount(WPageTitle, {
      slots: {
        default: 'Test Title',
      },
    });

    expect(wrapper.find('h1').exists()).toBe(true);
    expect(wrapper.find('.page-title--default').exists()).toBe(true);
  });

  it('combines heading level and variant correctly', () => {
    const wrapper = mount(WPageTitle, {
      props: {
        headingLevel: 'h2',
        variant: 'display',
      },
      slots: {
        default: 'Combined Test',
      },
    });

    const element = wrapper.find('h2');
    expect(element.exists()).toBe(true);
    expect(element.classes()).toContain('page-title');
    expect(element.classes()).toContain('page-title--display');
    expect(element.text()).toBe('Combined Test');
  });

  it('renders slot content correctly', () => {
    const wrapper = mount(WPageTitle, {
      slots: {
        default: '<span>HTML Content</span>',
      },
    });

    expect(wrapper.find('span').exists()).toBe(true);
    expect(wrapper.find('span').text()).toBe('HTML Content');
  });
});
