import { mount } from '@vue/test-utils';
import WFlag from './WFlag.vue';

describe('WFlag', () => {
  it('renders as span element', () => {
    const wrapper = mount(WFlag);

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('flag');
  });

  it('applies default variant and size classes', () => {
    const wrapper = mount(WFlag);

    expect(wrapper.classes()).toContain('flag--default');
    expect(wrapper.classes()).toContain('flag--medium');
  });

  it('applies custom variant class', () => {
    const wrapper = mount(WFlag, {
      props: { variant: 'primary' },
    });

    expect(wrapper.classes()).toContain('flag--primary');
  });

  it('applies custom size class', () => {
    const wrapper = mount(WFlag, {
      props: { size: 'large' },
    });

    expect(wrapper.classes()).toContain('flag--large');
  });

  it('applies disabled class when disabled', () => {
    const wrapper = mount(WFlag, {
      props: { disabled: true },
    });

    expect(wrapper.classes()).toContain('flag--disabled');
  });

  it('does not apply disabled class when not disabled', () => {
    const wrapper = mount(WFlag, {
      props: { disabled: false },
    });

    expect(wrapper.classes()).not.toContain('flag--disabled');
  });

  it('renders slot content', () => {
    const wrapper = mount(WFlag, {
      slots: {
        default: 'Test Flag Content',
      },
    });

    expect(wrapper.text()).toBe('Test Flag Content');
  });

  it('renders HTML slot content', () => {
    const wrapper = mount(WFlag, {
      slots: {
        default: '<strong>Bold Text</strong>',
      },
    });

    expect(wrapper.find('strong').exists()).toBe(true);
    expect(wrapper.find('strong').text()).toBe('Bold Text');
  });

  it('supports all variant options', () => {
    const variants = [
      'default',
      'primary',
      'secondary',
      'success',
      'warning',
      'error',
      'info',
    ] as const;

    for (const variant of variants) {
      const wrapper = mount(WFlag, {
        props: { variant },
      });

      expect(wrapper.classes()).toContain(`flag--${variant}`);
    }
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WFlag, {
        props: { size },
      });

      expect(wrapper.classes()).toContain(`flag--${size}`);
    }
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WFlag, {
      props: {
        variant: 'success',
        size: 'small',
        disabled: true,
      },
    });

    expect(wrapper.classes()).toContain('flag');
    expect(wrapper.classes()).toContain('flag--success');
    expect(wrapper.classes()).toContain('flag--small');
    expect(wrapper.classes()).toContain('flag--disabled');
  });

  it('works with empty content', () => {
    const wrapper = mount(WFlag);

    expect(wrapper.element.tagName).toBe('SPAN');
    expect(wrapper.classes()).toContain('flag');
    expect(wrapper.text()).toBe('');
  });

  it('maintains inline display behavior', () => {
    const wrapper = mount(WFlag, {
      slots: {
        default: 'Flag',
      },
    });

    // Should be inline element (span)
    expect(wrapper.element.tagName).toBe('SPAN');

    // Should have inline-flex display from CSS
    expect(wrapper.classes()).toContain('flag');
  });

  it('handles numeric content', () => {
    const wrapper = mount(WFlag, {
      slots: {
        default: '42',
      },
    });

    expect(wrapper.text()).toBe('42');
  });

  it('handles special characters', () => {
    const wrapper = mount(WFlag, {
      slots: {
        default: '★ Premium',
      },
    });

    expect(wrapper.text()).toBe('★ Premium');
  });

  it('applies all classes when all props are set', () => {
    const wrapper = mount(WFlag, {
      props: {
        variant: 'error',
        size: 'large',
        disabled: true,
      },
      slots: {
        default: 'Error Flag',
      },
    });

    expect(wrapper.classes()).toEqual([
      'flag',
      'flag--error',
      'flag--large',
      'flag--disabled',
    ]);
    expect(wrapper.text()).toBe('Error Flag');
  });
});
