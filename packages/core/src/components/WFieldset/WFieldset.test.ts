import { mount } from '@vue/test-utils';
import WFieldset from './WFieldset.vue';

describe('WFieldset', () => {
  it('renders as fieldset element', () => {
    const wrapper = mount(WFieldset);

    expect(wrapper.element.tagName).toBe('FIELDSET');
    expect(wrapper.classes()).toContain('fieldset');
  });

  it('applies default size class', () => {
    const wrapper = mount(WFieldset);

    expect(wrapper.classes()).toContain('fieldset--medium');
  });

  it('applies custom size class', () => {
    const wrapper = mount(WFieldset, {
      props: { size: 'large' },
    });

    expect(wrapper.classes()).toContain('fieldset--large');
  });

  it('applies disabled class and attribute when disabled', () => {
    const wrapper = mount(WFieldset, {
      props: { disabled: true },
    });

    expect(wrapper.classes()).toContain('fieldset--disabled');
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('does not apply disabled class when not disabled', () => {
    const wrapper = mount(WFieldset, {
      props: { disabled: false },
    });

    expect(wrapper.classes()).not.toContain('fieldset--disabled');
    expect(wrapper.attributes('disabled')).toBeUndefined();
  });

  it('renders legend when legend prop is provided', () => {
    const wrapper = mount(WFieldset, {
      props: { legend: 'Test Legend' },
    });

    expect(wrapper.find('legend').exists()).toBe(true);
    expect(wrapper.find('legend').text()).toBe('Test Legend');
    expect(wrapper.find('legend').classes()).toContain('fieldset__legend');
  });

  it('does not render legend when no legend prop is provided', () => {
    const wrapper = mount(WFieldset);

    expect(wrapper.find('legend').exists()).toBe(false);
  });

  it('renders legend slot content', () => {
    const wrapper = mount(WFieldset, {
      slots: {
        legend: '<span>Custom Legend</span>',
      },
    });

    expect(wrapper.find('legend').exists()).toBe(true);
    expect(wrapper.find('legend span').exists()).toBe(true);
    expect(wrapper.find('legend span').text()).toBe('Custom Legend');
  });

  it('prioritizes legend slot over legend prop', () => {
    const wrapper = mount(WFieldset, {
      props: { legend: 'Prop Legend' },
      slots: {
        legend: '<span>Slot Legend</span>',
      },
    });

    expect(wrapper.find('legend').exists()).toBe(true);
    expect(wrapper.find('legend span').text()).toBe('Slot Legend');
    expect(wrapper.find('legend').text()).not.toContain('Prop Legend');
  });

  it('renders slot content in content wrapper', () => {
    const wrapper = mount(WFieldset, {
      slots: {
        default: '<input type="text" name="test" />',
      },
    });

    expect(wrapper.find('.fieldset__content').exists()).toBe(true);
    expect(wrapper.find('.fieldset__content input[name="test"]').exists()).toBe(
      true
    );
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WFieldset, {
        props: { size },
      });

      expect(wrapper.classes()).toContain(`fieldset--${size}`);
    }
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WFieldset, {
      props: {
        size: 'small',
        disabled: true,
        legend: 'Test',
      },
    });

    expect(wrapper.classes()).toContain('fieldset');
    expect(wrapper.classes()).toContain('fieldset--small');
    expect(wrapper.classes()).toContain('fieldset--disabled');
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.find('legend').text()).toBe('Test');
  });

  it('has proper semantic structure', () => {
    const wrapper = mount(WFieldset, {
      props: { legend: 'Form Section' },
      slots: {
        default: '<input type="text" /><input type="email" />',
      },
    });

    // Should have fieldset > legend + content structure
    expect(wrapper.element.tagName).toBe('FIELDSET');
    expect(wrapper.find('legend').exists()).toBe(true);
    expect(wrapper.find('.fieldset__content').exists()).toBe(true);

    // Legend should be first child of fieldset
    const firstChild = wrapper.element.firstElementChild;
    expect(firstChild?.tagName).toBe('LEGEND');
  });

  it('works without any props or slots', () => {
    const wrapper = mount(WFieldset);

    expect(wrapper.element.tagName).toBe('FIELDSET');
    expect(wrapper.classes()).toContain('fieldset');
    expect(wrapper.classes()).toContain('fieldset--medium');
    expect(wrapper.find('.fieldset__content').exists()).toBe(true);
    expect(wrapper.find('legend').exists()).toBe(false);
  });

  it('maintains content wrapper even when empty', () => {
    const wrapper = mount(WFieldset);

    expect(wrapper.find('.fieldset__content').exists()).toBe(true);
  });
});
