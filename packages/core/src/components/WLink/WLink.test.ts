import { mount } from '@vue/test-utils';
import WLink from './WLink.vue';

describe('WLink', () => {
  it('renders as anchor tag with href', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
      },
      slots: {
        default: 'Test Link',
      },
    });

    expect(wrapper.element.tagName).toBe('A');
    expect(wrapper.attributes('href')).toBe('https://example.com');
    expect(wrapper.text()).toBe('Test Link');
  });

  it('renders as router-link with to prop', () => {
    const wrapper = mount(WLink, {
      props: {
        to: '/about',
      },
      slots: {
        default: 'About Page',
      },
    });

    expect(wrapper.element.tagName).toBe('ROUTER-LINK');
    expect(wrapper.attributes('to')).toBe('/about');
  });

  it('renders as button when no href or to prop', () => {
    const wrapper = mount(WLink, {
      slots: {
        default: 'Button Link',
      },
    });

    expect(wrapper.element.tagName).toBe('BUTTON');
    expect(wrapper.text()).toBe('Button Link');
  });

  it('applies variant classes correctly', () => {
    const variants = ['default', 'inverse', 'standalone'] as const;

    for (const variant of variants) {
      const wrapper = mount(WLink, {
        props: { variant, href: '#' },
        slots: { default: 'Test' },
      });

      expect(wrapper.classes()).toContain(`link--${variant}`);
    }
  });

  it('shows external icon for external links', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        external: true,
      },
      slots: {
        default: 'External Link',
      },
    });

    expect(wrapper.classes()).toContain('link--external');
    expect(wrapper.findComponent({ name: 'WIcons' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'WIcons' }).props('icon')).toBe(
      'mdi:open-in-new'
    );
  });

  it('hides external icon when hideExternalIcon is true', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        external: true,
        hideExternalIcon: true,
      },
      slots: {
        default: 'External Link',
      },
    });

    expect(wrapper.classes()).not.toContain('link--external');
    expect(wrapper.findComponent({ name: 'WIcons' }).exists()).toBe(false);
  });

  it('sets target="_blank" for external links', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        external: true,
      },
      slots: {
        default: 'External Link',
      },
    });

    expect(wrapper.attributes('target')).toBe('_blank');
  });

  it('sets rel="noopener noreferrer" for external links', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        external: true,
      },
      slots: {
        default: 'External Link',
      },
    });

    expect(wrapper.attributes('rel')).toBe('noopener noreferrer');
  });

  it('combines custom rel with security attributes for external links', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        external: true,
        rel: 'custom',
      },
      slots: {
        default: 'External Link',
      },
    });

    expect(wrapper.attributes('rel')).toBe('custom noopener noreferrer');
  });

  it('uses custom target when not external', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
        target: '_parent',
      },
      slots: {
        default: 'Link',
      },
    });

    expect(wrapper.attributes('target')).toBe('_parent');
  });

  it('sets aria-label when provided', () => {
    const wrapper = mount(WLink, {
      props: {
        href: '#',
        ariaLabel: 'Custom aria label',
      },
      slots: {
        default: 'Link',
      },
    });

    expect(wrapper.attributes('aria-label')).toBe('Custom aria label');
  });

  it('emits click event when clicked', async () => {
    const wrapper = mount(WLink, {
      props: {
        href: '#',
      },
      slots: {
        default: 'Clickable Link',
      },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')).toHaveLength(1);
  });

  it('handles router-link with object to prop', () => {
    const routeObject = { name: 'about', params: { id: '123' } };
    const wrapper = mount(WLink, {
      props: {
        to: routeObject,
      },
      slots: {
        default: 'Route Link',
      },
    });

    expect(wrapper.element.tagName).toBe('ROUTER-LINK');
    expect(wrapper.props('to')).toEqual(routeObject);
  });

  it('defaults to _self target', () => {
    const wrapper = mount(WLink, {
      props: {
        href: 'https://example.com',
      },
      slots: {
        default: 'Link',
      },
    });

    expect(wrapper.attributes('target')).toBe('_self');
  });

  it('applies base link class', () => {
    const wrapper = mount(WLink, {
      props: {
        href: '#',
      },
      slots: {
        default: 'Link',
      },
    });

    expect(wrapper.classes()).toContain('link');
  });
});
