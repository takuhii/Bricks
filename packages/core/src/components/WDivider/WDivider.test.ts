import { mount } from '@vue/test-utils';
import WDivider from './WDivider.vue';

describe('WDivider', () => {
  it('renders as hr element', () => {
    const wrapper = mount(WDivider);

    expect(wrapper.element.tagName).toBe('HR');
    expect(wrapper.classes()).toContain('divider');
  });

  it('applies default variant and size classes', () => {
    const wrapper = mount(WDivider);

    expect(wrapper.classes()).toContain('divider--solid');
    expect(wrapper.classes()).toContain('divider--medium');
  });

  it('applies custom variant class', () => {
    const wrapper = mount(WDivider, {
      props: { variant: 'dashed' },
    });

    expect(wrapper.classes()).toContain('divider--dashed');
  });

  it('applies custom size class', () => {
    const wrapper = mount(WDivider, {
      props: { size: 'large' },
    });

    expect(wrapper.classes()).toContain('divider--large');
  });

  it('applies vertical class when vertical prop is true', () => {
    const wrapper = mount(WDivider, {
      props: { vertical: true },
    });

    expect(wrapper.classes()).toContain('divider--vertical');
  });

  it('does not apply vertical class when vertical prop is false', () => {
    const wrapper = mount(WDivider, {
      props: { vertical: false },
    });

    expect(wrapper.classes()).not.toContain('divider--vertical');
  });

  it('has proper accessibility attributes for horizontal divider', () => {
    const wrapper = mount(WDivider);

    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('aria-orientation')).toBe('horizontal');
  });

  it('has proper accessibility attributes for vertical divider', () => {
    const wrapper = mount(WDivider, {
      props: { vertical: true },
    });

    expect(wrapper.attributes('role')).toBe('separator');
    expect(wrapper.attributes('aria-orientation')).toBe('vertical');
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WDivider, {
      props: {
        variant: 'dotted',
        size: 'small',
        vertical: true,
      },
    });

    expect(wrapper.classes()).toContain('divider');
    expect(wrapper.classes()).toContain('divider--dotted');
    expect(wrapper.classes()).toContain('divider--small');
    expect(wrapper.classes()).toContain('divider--vertical');
  });

  it('supports all variant options', () => {
    const variants = ['solid', 'dashed', 'dotted'] as const;

    for (const variant of variants) {
      const wrapper = mount(WDivider, {
        props: { variant },
      });

      expect(wrapper.classes()).toContain(`divider--${variant}`);
    }
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WDivider, {
        props: { size },
      });

      expect(wrapper.classes()).toContain(`divider--${size}`);
    }
  });
});
