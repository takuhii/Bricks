import { mount } from '@vue/test-utils';
import WRadio from './WRadio.vue';

describe('WRadio', () => {
  it('renders radio input with label', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'test',
        label: 'Test Radio',
      },
    });

    expect(wrapper.find('input[type="radio"]').exists()).toBe(true);
    expect(wrapper.find('.w-radio__label').text()).toBe('Test Radio');
  });

  it('renders slot content when no label provided', () => {
    const wrapper = mount(WRadio, {
      props: { value: 'test' },
      slots: { default: '<span>Custom Content</span>' },
    });

    expect(wrapper.find('.w-radio__label').exists()).toBe(false);
    expect(wrapper.text()).toContain('Custom Content');
  });

  it('sets input value correctly', () => {
    const wrapper = mount(WRadio, {
      props: { value: 'option1', label: 'Option 1' },
    });

    const input = wrapper.find('input');
    expect(input.attributes('value')).toBe('option1');
  });

  it('applies checked state when modelValue matches value', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'option1',
        modelValue: 'option1',
        label: 'Option 1',
      },
    });

    expect(wrapper.classes()).toContain('w-radio--checked');
  });

  it('does not apply checked state when modelValue does not match', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'option1',
        modelValue: 'option2',
        label: 'Option 1',
      },
    });

    expect(wrapper.classes()).not.toContain('w-radio--checked');
  });

  it('applies disabled state', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'test',
        label: 'Test',
        disabled: true,
      },
    });

    expect(wrapper.classes()).toContain('w-radio--disabled');
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
  });

  it('applies size classes', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WRadio, {
        props: { value: 'test', label: 'Test', size },
      });
      expect(wrapper.classes()).toContain(`w-radio--${size}`);
    }
  });

  it('sets name attribute', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'test',
        label: 'Test',
        name: 'test-group',
      },
    });

    expect(wrapper.find('input').attributes('name')).toBe('test-group');
  });

  it('sets id attribute', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'test',
        label: 'Test',
        id: 'test-radio',
      },
    });

    expect(wrapper.find('input').attributes('id')).toBe('test-radio');
  });

  it('sets required attribute', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'test',
        label: 'Test',
        required: true,
      },
    });

    expect(wrapper.find('input').attributes('required')).toBeDefined();
  });

  it('emits update:modelValue when changed', async () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'option1',
        label: 'Option 1',
      },
    });

    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['option1']);
  });

  it('emits change event when changed', async () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 'option1',
        label: 'Option 1',
      },
    });

    await wrapper.find('input').trigger('change');
    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('defaults to medium size', () => {
    const wrapper = mount(WRadio, {
      props: { value: 'test', label: 'Test' },
    });

    expect(wrapper.classes()).toContain('w-radio--medium');
  });

  it('supports numeric values', () => {
    const wrapper = mount(WRadio, {
      props: {
        value: 123,
        modelValue: 123,
        label: 'Numeric Option',
      },
    });

    expect(wrapper.find('input').attributes('value')).toBe('123');
    expect(wrapper.classes()).toContain('w-radio--checked');
  });

  it('prioritizes label prop over slot content', () => {
    const wrapper = mount(WRadio, {
      props: { value: 'test', label: 'Label Prop' },
      slots: { default: 'Slot Content' },
    });

    expect(wrapper.find('.w-radio__label').text()).toBe('Label Prop');
    expect(wrapper.text()).not.toContain('Slot Content');
  });
});
