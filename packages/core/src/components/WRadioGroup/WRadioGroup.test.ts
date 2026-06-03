import { mount } from '@vue/test-utils';
import WRadioGroup from './WRadioGroup.vue';
import WRadio from '../WRadio/WRadio.vue';

describe('WRadioGroup', () => {
  it('renders fieldset with legend', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        legend: 'Test Legend',
      },
    });

    expect(wrapper.find('fieldset').exists()).toBe(true);
    expect(wrapper.find('.w-radio-group__legend').text()).toBe('Test Legend');
  });

  it('renders without legend when not provided', () => {
    const wrapper = mount(WRadioGroup, {
      props: { name: 'test-group' },
    });

    expect(wrapper.find('.w-radio-group__legend').exists()).toBe(false);
  });

  it('applies orientation classes', () => {
    const horizontalWrapper = mount(WRadioGroup, {
      props: { name: 'test', orientation: 'horizontal' },
    });

    const verticalWrapper = mount(WRadioGroup, {
      props: { name: 'test', orientation: 'vertical' },
    });

    expect(horizontalWrapper.classes()).toContain('w-radio-group--horizontal');
    expect(verticalWrapper.classes()).toContain('w-radio-group--vertical');
  });

  it('applies size classes', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WRadioGroup, {
        props: { name: 'test', size },
      });
      expect(wrapper.classes()).toContain(`w-radio-group--${size}`);
    }
  });

  it('applies disabled state', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test',
        disabled: true,
      },
    });

    expect(wrapper.classes()).toContain('w-radio-group--disabled');
  });

  it('provides context to child radio components', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        modelValue: 'option1',
        size: 'large',
      },
      slots: {
        default: `
          <WRadio value="option1" label="Option 1" />
          <WRadio value="option2" label="Option 2" />
        `,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponents = wrapper.findAllComponents(WRadio);
    expect(radioComponents.length).toBe(2);

    // Check that context is provided (radio should have the group's name)
    const firstRadio = radioComponents[0];
    expect(firstRadio.find('input').attributes('name')).toBe('test-group');
  });

  it('emits update:modelValue when child radio changes', async () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        modelValue: 'option1',
      },
      slots: {
        default: `
          <WRadio value="option1" label="Option 1" />
          <WRadio value="option2" label="Option 2" />
        `,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponents = wrapper.findAllComponents(WRadio);
    const secondRadio = radioComponents[1];

    await secondRadio.find('input').trigger('change');

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['option2']);
  });

  it('emits change event when child radio changes', async () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
      },
      slots: {
        default: `
          <WRadio value="option1" label="Option 1" />
        `,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponent = wrapper.findComponent(WRadio);
    await radioComponent.find('input').trigger('change');

    expect(wrapper.emitted('change')).toBeTruthy();
  });

  it('defaults to vertical orientation and medium size', () => {
    const wrapper = mount(WRadioGroup, {
      props: { name: 'test' },
    });

    expect(wrapper.classes()).toContain('w-radio-group--vertical');
    expect(wrapper.classes()).toContain('w-radio-group--medium');
  });

  it('renders options container', () => {
    const wrapper = mount(WRadioGroup, {
      props: { name: 'test' },
    });

    expect(wrapper.find('.w-radio-group__options').exists()).toBe(true);
  });

  it('supports required attribute', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        required: true,
      },
      slots: {
        default: `<WRadio value="option1" label="Option 1" />`,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponent = wrapper.findComponent(WRadio);
    expect(radioComponent.find('input').attributes('required')).toBeDefined();
  });

  it('passes disabled state to child radios', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        disabled: true,
      },
      slots: {
        default: `<WRadio value="option1" label="Option 1" />`,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponent = wrapper.findComponent(WRadio);
    expect(radioComponent.find('input').attributes('disabled')).toBeDefined();
    expect(radioComponent.classes()).toContain('w-radio--disabled');
  });

  it('passes size to child radios', () => {
    const wrapper = mount(WRadioGroup, {
      props: {
        name: 'test-group',
        size: 'large',
      },
      slots: {
        default: `<WRadio value="option1" label="Option 1" />`,
      },
      global: {
        components: { WRadio },
      },
    });

    const radioComponent = wrapper.findComponent(WRadio);
    expect(radioComponent.classes()).toContain('w-radio--large');
  });
});
