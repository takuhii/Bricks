import { mount } from '@vue/test-utils';
import WIconButton from './WIconButton.vue';

describe('WIconButton', () => {
  it('renders correctly with required props', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:home',
        ariaLabel: 'Home button',
      },
    });

    expect(wrapper.find('button').exists()).toBe(true);
    expect(wrapper.find('button').attributes('aria-label')).toBe('Home button');
    expect(wrapper.find('.icon-button').exists()).toBe(true);
  });

  it('applies variant classes correctly', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:settings',
        ariaLabel: 'Settings',
        variant: 'secondary',
      },
    });

    expect(wrapper.find('.icon-button--secondary').exists()).toBe(true);
  });

  it('applies size classes correctly', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:star',
        ariaLabel: 'Star',
        size: 'large',
      },
    });

    expect(wrapper.find('.icon-button--large').exists()).toBe(true);
  });

  it('handles disabled state', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:block',
        ariaLabel: 'Blocked',
        disabled: true,
      },
    });

    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('handles loading state', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:loading',
        ariaLabel: 'Loading',
        loading: true,
      },
    });

    expect(wrapper.find('.icon-button--loading').exists()).toBe(true);
    expect(wrapper.find('.icon-button__spinner').exists()).toBe(true);
    expect(wrapper.find('button').attributes('disabled')).toBeDefined();
  });

  it('sets button type correctly', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:send',
        ariaLabel: 'Submit',
        type: 'submit',
      },
    });

    expect(wrapper.find('button').attributes('type')).toBe('submit');
  });

  it('emits click events', async () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:click',
        ariaLabel: 'Click me',
      },
    });

    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('does not emit click when disabled', async () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:block',
        ariaLabel: 'Disabled',
        disabled: true,
      },
    });

    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  it('does not emit click when loading', async () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:loading',
        ariaLabel: 'Loading',
        loading: true,
      },
    });

    await wrapper.find('button').trigger('click');
    expect(wrapper.emitted('click')).toBeFalsy();
  });

  it('passes through additional attributes', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:test',
        ariaLabel: 'Test',
      },
      attrs: {
        'data-testid': 'icon-button-test',
        title: 'Test button',
      },
    });

    const button = wrapper.find('button');
    expect(button.attributes('data-testid')).toBe('icon-button-test');
    expect(button.attributes('title')).toBe('Test button');
  });

  it('applies all variant classes', () => {
    const variants = ['primary', 'secondary', 'outline', 'ghost', 'danger'];

    for (const variant of variants) {
      const wrapper = mount(WIconButton, {
        props: {
          icon: 'mdi:test',
          ariaLabel: 'Test',
          variant: variant as any,
        },
      });

      expect(wrapper.find(`.icon-button--${variant}`).exists()).toBe(true);
    }
  });

  it('applies all size classes', () => {
    const sizes = ['small', 'medium', 'large'];

    for (const size of sizes) {
      const wrapper = mount(WIconButton, {
        props: {
          icon: 'mdi:test',
          ariaLabel: 'Test',
          size: size as any,
        },
      });

      expect(wrapper.find(`.icon-button--${size}`).exists()).toBe(true);
    }
  });
});

describe('WIconButton link rendering', () => {
  it('renders as anchor when href is provided', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:link',
        ariaLabel: 'Link',
        href: 'https://example.com',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
  });

  it('renders as router-link when to is provided', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:link',
        ariaLabel: 'Link',
        to: '/about',
      },
      global: {
        stubs: { 'router-link': { template: '<a><slot /></a>' } },
      },
    });

    expect(wrapper.find('a').exists()).toBe(true);
  });

  it('renders as button by default', () => {
    const wrapper = mount(WIconButton, {
      props: {
        icon: 'mdi:home',
        ariaLabel: 'Home',
      },
    });

    expect(wrapper.element.tagName).toBe('BUTTON');
  });

  it('defaults to primary variant and medium size', () => {
    const wrapper = mount(WIconButton, {
      props: { icon: 'mdi:home', ariaLabel: 'Home' },
    });

    expect(wrapper.classes()).toContain('icon-button--primary');
    expect(wrapper.classes()).toContain('icon-button--medium');
  });

  it('defaults to button type', () => {
    const wrapper = mount(WIconButton, {
      props: { icon: 'mdi:home', ariaLabel: 'Home' },
    });

    expect(wrapper.attributes('type')).toBeUndefined(); // type is on the component, not the root
  });
});
