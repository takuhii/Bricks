import { mount } from '@vue/test-utils';
import WQuantitySelector from './WQuantitySelector.vue';

describe('WQuantitySelector', () => {
  it('renders the selector', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    expect(wrapper.find('.quantity-selector').exists()).toBe(true);
  });

  it('displays the current value', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 5 } });
    expect(
      (wrapper.find('.quantity-selector__input').element as HTMLInputElement)
        .value
    ).toBe('5');
  });

  it('increments on plus click', async () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    await wrapper.find('.quantity-selector__btn--plus').trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([2]);
  });

  it('decrements on minus click', async () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 3 } });
    await wrapper.find('.quantity-selector__btn--minus').trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([2]);
  });

  it('respects min value', async () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, min: 1 },
    });
    await wrapper.find('.quantity-selector__btn--minus').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('respects max value', async () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 10, max: 10 },
    });
    await wrapper.find('.quantity-selector__btn--plus').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('disables minus button at min', () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, min: 1 },
    });
    expect(
      wrapper.find('.quantity-selector__btn--minus').attributes('disabled')
    ).toBeDefined();
  });

  it('disables plus button at max', () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 10, max: 10 },
    });
    expect(
      wrapper.find('.quantity-selector__btn--plus').attributes('disabled')
    ).toBeDefined();
  });

  it('does not disable plus when no max', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 999 } });
    expect(
      wrapper.find('.quantity-selector__btn--plus').attributes('disabled')
    ).toBeUndefined();
  });

  it('uses custom step', async () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 5, step: 5 },
    });
    await wrapper.find('.quantity-selector__btn--plus').trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([10]);
  });

  it('emits clamped value on direct input', async () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, max: 10 },
    });
    const input = wrapper.find('.quantity-selector__input');
    await input.setValue('15');
    await input.trigger('input');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([10]);
  });

  it('resets to min on blur with invalid input', async () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, min: 1 },
    });
    const input = wrapper.find('.quantity-selector__input');
    await input.setValue('');
    await input.trigger('blur');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([1]);
  });

  it('renders label when provided', () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, label: 'Qty' },
    });
    expect(wrapper.find('.quantity-selector__label').text()).toBe('Qty');
  });

  it('does not render label when not provided', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    expect(wrapper.find('.quantity-selector__label').exists()).toBe(false);
  });

  it('disables all controls when disabled', () => {
    const wrapper = mount(WQuantitySelector, {
      props: { modelValue: 1, disabled: true },
    });
    expect(
      wrapper.find('.quantity-selector__btn--minus').attributes('disabled')
    ).toBeDefined();
    expect(
      wrapper.find('.quantity-selector__btn--plus').attributes('disabled')
    ).toBeDefined();
    expect(
      wrapper.find('.quantity-selector__input').attributes('disabled')
    ).toBeDefined();
  });

  it('applies default size class', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    expect(wrapper.classes()).toContain('quantity-selector--medium');
  });

  it('applies all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WQuantitySelector, {
        props: { modelValue: 1, size },
      });
      expect(wrapper.classes()).toContain(`quantity-selector--${size}`);
    }
  });

  it('has accessible aria-labels on buttons', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    expect(
      wrapper.find('.quantity-selector__btn--minus').attributes('aria-label')
    ).toBe('Decrease quantity');
    expect(
      wrapper.find('.quantity-selector__btn--plus').attributes('aria-label')
    ).toBe('Increase quantity');
  });

  it('input has number type', () => {
    const wrapper = mount(WQuantitySelector, { props: { modelValue: 1 } });
    expect(wrapper.find('.quantity-selector__input').attributes('type')).toBe(
      'number'
    );
  });
});
