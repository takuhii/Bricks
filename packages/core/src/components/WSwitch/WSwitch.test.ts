import { mount } from '@vue/test-utils';
import WSwitch from './WSwitch.vue';

describe('WSwitch', () => {
  it('renders with label', () => {
    const wrapper = mount(WSwitch, {
      props: { label: 'Enable feature' },
    });

    expect(wrapper.text()).toContain('Enable feature');
  });

  it('renders slot content instead of label', () => {
    const wrapper = mount(WSwitch, {
      slots: { default: 'Custom content' },
    });

    expect(wrapper.text()).toContain('Custom content');
  });

  it('renders without label or slot', () => {
    const wrapper = mount(WSwitch);

    expect(wrapper.find('.w-switch__label').exists()).toBe(false);
  });

  it('is unchecked by default', () => {
    const wrapper = mount(WSwitch);

    const input = wrapper.find('input[role="switch"]');
    expect(input.element.checked).toBe(false);
  });

  it('can be checked via modelValue', () => {
    const wrapper = mount(WSwitch, {
      props: { modelValue: true },
    });

    const input = wrapper.find('input[role="switch"]');
    expect(input.element.checked).toBe(true);
  });

  it('has role="switch" on the input', () => {
    const wrapper = mount(WSwitch);

    expect(wrapper.find('input[role="switch"]').exists()).toBe(true);
  });

  it('sets aria-checked matching modelValue', () => {
    const wrapperOff = mount(WSwitch, { props: { modelValue: false } });
    expect(wrapperOff.find('input').attributes('aria-checked')).toBe('false');

    const wrapperOn = mount(WSwitch, { props: { modelValue: true } });
    expect(wrapperOn.find('input').attributes('aria-checked')).toBe('true');
  });

  it('applies checked class when on', () => {
    const wrapper = mount(WSwitch, {
      props: { modelValue: true },
    });

    expect(wrapper.classes()).toContain('w-switch--checked');
  });

  it('does not apply checked class when off', () => {
    const wrapper = mount(WSwitch, {
      props: { modelValue: false },
    });

    expect(wrapper.classes()).not.toContain('w-switch--checked');
  });

  it('applies disabled state', () => {
    const wrapper = mount(WSwitch, {
      props: { disabled: true },
    });

    expect(wrapper.classes()).toContain('w-switch--disabled');
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('emits update:modelValue when toggled', async () => {
    const wrapper = mount(WSwitch, {
      props: { modelValue: false },
    });

    const input = wrapper.find('input');
    input.element.checked = true;
    await input.trigger('change');

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
  });

  it('emits change event when toggled', async () => {
    const wrapper = mount(WSwitch, {
      props: { modelValue: true },
    });

    const input = wrapper.find('input');
    input.element.checked = false;
    await input.trigger('change');

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0][0]).toBe(false);
  });

  it('applies size class', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WSwitch, { props: { size } });
      expect(wrapper.classes()).toContain(`w-switch--${size}`);
    }
  });

  it('defaults to medium size', () => {
    const wrapper = mount(WSwitch);

    expect(wrapper.classes()).toContain('w-switch--medium');
  });

  it('sets aria-describedby when provided', () => {
    const wrapper = mount(WSwitch, {
      props: { describedBy: 'help-text' },
    });

    expect(wrapper.find('input').attributes('aria-describedby')).toBe(
      'help-text'
    );
  });

  it('renders track and thumb elements', () => {
    const wrapper = mount(WSwitch);

    expect(wrapper.find('.w-switch__track').exists()).toBe(true);
    expect(wrapper.find('.w-switch__thumb').exists()).toBe(true);
  });
});
