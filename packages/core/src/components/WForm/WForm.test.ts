import { mount } from '@vue/test-utils';
import WForm from './WForm.vue';

describe('WForm', () => {
  it('renders as form element', () => {
    const wrapper = mount(WForm);

    expect(wrapper.element.tagName).toBe('FORM');
    expect(wrapper.classes()).toContain('form');
  });

  it('applies default spacing class', () => {
    const wrapper = mount(WForm);

    expect(wrapper.classes()).toContain('form--default');
  });

  it('applies custom spacing class', () => {
    const wrapper = mount(WForm, {
      props: { spacing: 'compact' },
    });

    expect(wrapper.classes()).toContain('form--compact');
  });

  it('applies disabled class when disabled', () => {
    const wrapper = mount(WForm, {
      props: { disabled: true },
    });

    expect(wrapper.classes()).toContain('form--disabled');
  });

  it('does not apply disabled class when not disabled', () => {
    const wrapper = mount(WForm, {
      props: { disabled: false },
    });

    expect(wrapper.classes()).not.toContain('form--disabled');
  });

  it('emits submit event when form is submitted', async () => {
    const wrapper = mount(WForm);

    await wrapper.trigger('submit');

    expect(wrapper.emitted('submit')).toBeTruthy();
    expect(wrapper.emitted('submit')).toHaveLength(1);
  });

  it('emits reset event when form is reset', async () => {
    const wrapper = mount(WForm);

    await wrapper.trigger('reset');

    expect(wrapper.emitted('reset')).toBeTruthy();
    expect(wrapper.emitted('reset')).toHaveLength(1);
  });

  it('renders slot content', () => {
    const wrapper = mount(WForm, {
      slots: {
        default: '<input type="text" name="test" />',
      },
    });

    expect(wrapper.find('input[name="test"]').exists()).toBe(true);
  });

  it('supports all spacing options', () => {
    const spacings = ['compact', 'default', 'comfortable'] as const;

    for (const spacing of spacings) {
      const wrapper = mount(WForm, {
        props: { spacing },
      });

      expect(wrapper.classes()).toContain(`form--${spacing}`);
    }
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WForm, {
      props: {
        spacing: 'comfortable',
        disabled: true,
      },
    });

    expect(wrapper.classes()).toContain('form');
    expect(wrapper.classes()).toContain('form--comfortable');
    expect(wrapper.classes()).toContain('form--disabled');
  });

  it('passes event object to submit handler', async () => {
    const wrapper = mount(WForm);

    await wrapper.trigger('submit');

    const emittedEvents = wrapper.emitted('submit');
    expect(emittedEvents).toBeTruthy();
    expect(emittedEvents![0][0]).toBeInstanceOf(Event);
  });

  it('passes event object to reset handler', async () => {
    const wrapper = mount(WForm);

    await wrapper.trigger('reset');

    const emittedEvents = wrapper.emitted('reset');
    expect(emittedEvents).toBeTruthy();
    expect(emittedEvents![0][0]).toBeInstanceOf(Event);
  });
});
