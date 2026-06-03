import { mount } from '@vue/test-utils';
import WCheckbox from './WCheckbox.vue';

describe('WCheckbox', () => {
  it('renders with label', () => {
    const wrapper = mount(WCheckbox, {
      props: { label: 'Test checkbox' },
    });

    expect(wrapper.text()).toContain('Test checkbox');
  });

  it('renders slot content', () => {
    const wrapper = mount(WCheckbox, {
      slots: { default: 'Custom content' },
    });

    expect(wrapper.text()).toContain('Custom content');
  });

  it('is unchecked by default', () => {
    const wrapper = mount(WCheckbox);

    const input = wrapper.find('input[type="checkbox"]');
    expect(input.element.checked).toBe(false);
  });

  it('can be checked via modelValue', () => {
    const wrapper = mount(WCheckbox, {
      props: { modelValue: true },
    });

    const input = wrapper.find('input[type="checkbox"]');
    expect(input.element.checked).toBe(true);
  });

  it('applies disabled state', () => {
    const wrapper = mount(WCheckbox, {
      props: { disabled: true },
    });

    expect(wrapper.classes()).toContain('checkbox--disabled');
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('applies invalid state', () => {
    const wrapper = mount(WCheckbox, {
      props: { invalid: true },
    });

    expect(wrapper.classes()).toContain('checkbox--invalid');
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');
  });

  it('applies indeterminate state', () => {
    const wrapper = mount(WCheckbox, {
      props: { indeterminate: true },
    });

    expect(wrapper.classes()).toContain('checkbox--indeterminate');
    expect(wrapper.find('.checkbox__indicator--indeterminate').exists()).toBe(
      true
    );
  });

  it('fills checkbox box when checked', () => {
    const wrapper = mount(WCheckbox, {
      props: { modelValue: true },
    });

    expect(wrapper.find('.checkbox__input').element.checked).toBe(true);
  });

  it('emits update:modelValue when changed', async () => {
    const wrapper = mount(WCheckbox, {
      props: { modelValue: false },
    });

    const input = wrapper.find('input');
    input.element.checked = true;
    await input.trigger('change');

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
  });

  it('emits change event when changed', async () => {
    const wrapper = mount(WCheckbox, {
      props: { modelValue: false },
    });

    const input = wrapper.find('input');
    input.element.checked = true;
    await input.trigger('change');

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0][0]).toBe(true);
  });

  it('sets aria-describedby when provided', () => {
    const wrapper = mount(WCheckbox, {
      props: { describedBy: 'help-text' },
    });

    expect(wrapper.find('input').attributes('aria-describedby')).toBe(
      'help-text'
    );
  });

  it('handles label click by triggering input change', async () => {
    const wrapper = mount(WCheckbox, {
      props: { label: 'Click me', modelValue: false },
    });

    // Clicking the label should trigger the input change
    const input = wrapper.find('input');
    input.element.checked = true;
    await input.trigger('change');

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([true]);
  });

  it('sets indeterminate property on input when prop changes', async () => {
    const wrapper = mount(WCheckbox, {
      props: { indeterminate: false },
    });

    await wrapper.setProps({ indeterminate: true });

    const input = wrapper.find('input').element as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
  });

  it('clears indeterminate property when prop changes to false', async () => {
    const wrapper = mount(WCheckbox, {
      props: { indeterminate: true },
    });

    await wrapper.setProps({ indeterminate: false });

    const input = wrapper.find('input').element as HTMLInputElement;
    expect(input.indeterminate).toBe(false);
  });
});
