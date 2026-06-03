import { mount } from '@vue/test-utils';
import WBanner from './WBanner.vue';

describe('WBanner', () => {
  it('renders content in slot', () => {
    const wrapper = mount(WBanner, {
      slots: { default: 'Test message' },
    });

    expect(wrapper.text()).toContain('Test message');
  });

  it('applies correct variant class', () => {
    const wrapper = mount(WBanner, {
      props: { variant: 'success' },
    });

    expect(wrapper.classes()).toContain('banner--success');
  });

  it('shows icon by default', () => {
    const wrapper = mount(WBanner, {
      props: { variant: 'info' },
    });

    expect(wrapper.find('.banner__icon').exists()).toBe(true);
  });

  it('hides icon when showIcon is false', () => {
    const wrapper = mount(WBanner, {
      props: { showIcon: false },
    });

    expect(wrapper.find('.banner__icon').exists()).toBe(false);
  });

  it('shows close button when dismissible', () => {
    const wrapper = mount(WBanner, {
      props: { dismissible: true },
    });

    expect(wrapper.find('.banner__close').exists()).toBe(true);
  });

  it('hides close button when not dismissible', () => {
    const wrapper = mount(WBanner, {
      props: { dismissible: false },
    });

    expect(wrapper.find('.banner__close').exists()).toBe(false);
  });

  it('dismisses when close button is clicked', async () => {
    const wrapper = mount(WBanner, {
      props: { dismissible: true },
    });

    await wrapper.find('.banner__close').trigger('click');

    expect(wrapper.emitted('dismiss')).toBeTruthy();
    expect(wrapper.find('.banner').exists()).toBe(false);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mount(WBanner, {
      props: { variant: 'error' },
    });

    const banner = wrapper.find('.banner');
    expect(banner.attributes('aria-live')).toBe('assertive');
  });

  it('uses polite aria-live for non-error variants', () => {
    const wrapper = mount(WBanner, {
      props: { variant: 'info' },
    });

    expect(wrapper.find('.banner').attributes('aria-live')).toBe('polite');
  });

  it('supports all variant options', () => {
    const variants = ['info', 'success', 'warning', 'error'] as const;
    for (const variant of variants) {
      const wrapper = mount(WBanner, { props: { variant } });
      expect(wrapper.classes()).toContain(`banner--${variant}`);
    }
  });

  it('renders correct icon for each variant', () => {
    const iconMap: Record<string, string> = {
      info: 'mdi:information',
      success: 'mdi:check-circle',
      warning: 'mdi:alert',
      error: 'mdi:alert-circle',
    };
    for (const [variant, icon] of Object.entries(iconMap)) {
      const wrapper = mount(WBanner, { props: { variant: variant as any } });
      expect(wrapper.findComponent({ name: 'WIcons' }).props('icon')).toBe(
        icon
      );
    }
  });

  it('applies dismissible class when dismissible', () => {
    const wrapper = mount(WBanner, {
      props: { dismissible: true },
    });
    expect(wrapper.classes()).toContain('banner--dismissible');
  });

  it('defaults to info variant', () => {
    const wrapper = mount(WBanner);
    expect(wrapper.classes()).toContain('banner--info');
  });
});
