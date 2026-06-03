import { mount } from '@vue/test-utils';
import WButton from './WButton.vue';

describe('WButton', () => {
  it('renders slot content', () => {
    const wrapper = mount(WButton, {
      slots: { default: 'Click me' },
    });
    expect(wrapper.text()).toContain('Click me');
  });

  it('renders label prop when no slot provided', () => {
    const wrapper = mount(WButton, {
      props: { label: 'Test Label' },
    });
    expect(wrapper.text()).toContain('Test Label');
  });

  it('applies variant class', () => {
    const wrapper = mount(WButton, {
      props: { variant: 'danger' },
    });
    expect(wrapper.classes()).toContain('button--danger');
  });

  it('applies size class', () => {
    const wrapper = mount(WButton, {
      props: { size: 'large' },
    });
    expect(wrapper.classes()).toContain('button--large');
  });

  it('sets button type attribute', () => {
    const wrapper = mount(WButton, {
      props: { type: 'submit' },
    });
    expect(wrapper.attributes('type')).toBe('submit');
  });

  it('disables button when disabled prop is true', () => {
    const wrapper = mount(WButton, {
      props: { disabled: true },
    });
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('shows loading state', () => {
    const wrapper = mount(WButton, {
      props: { loading: true },
    });

    expect(wrapper.classes()).toContain('button--loading');
    expect(wrapper.find('.button__spinner').exists()).toBe(true);
    expect(wrapper.find('.button__content--hidden').exists()).toBe(true);
    expect(wrapper.attributes('disabled')).toBeDefined();
  });

  it('passes through additional attributes', () => {
    const wrapper = mount(WButton, {
      attrs: { 'data-testid': 'test-button' },
    });
    expect(wrapper.attributes('data-testid')).toBe('test-button');
  });

  it('defaults to primary variant and medium size', () => {
    const wrapper = mount(WButton);
    expect(wrapper.classes()).toContain('button--primary');
    expect(wrapper.classes()).toContain('button--medium');
  });

  it('defaults to button type', () => {
    const wrapper = mount(WButton);
    expect(wrapper.attributes('type')).toBe('button');
  });

  it('supports all variant options', () => {
    const variants = [
      'primary',
      'secondary',
      'outline',
      'ghost',
      'danger',
    ] as const;

    for (const variant of variants) {
      const wrapper = mount(WButton, { props: { variant } });
      expect(wrapper.classes()).toContain(`button--${variant}`);
    }
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WButton, { props: { size } });
      expect(wrapper.classes()).toContain(`button--${size}`);
    }
  });

  it('supports all type options', () => {
    const types = ['button', 'submit', 'reset'] as const;

    for (const type of types) {
      const wrapper = mount(WButton, { props: { type } });
      expect(wrapper.attributes('type')).toBe(type);
    }
  });

  it('prioritizes slot content over label prop', () => {
    const wrapper = mount(WButton, {
      props: { label: 'Label Prop' },
      slots: { default: 'Slot Content' },
    });
    expect(wrapper.text()).toContain('Slot Content');
    expect(wrapper.text()).not.toContain('Label Prop');
  });

  it('renders only label when no slot content provided', () => {
    const wrapper = mount(WButton, {
      props: { label: 'Only Label' },
    });
    expect(wrapper.text()).toBe('Only Label');
  });

  it('renders empty button when no label or slot provided', () => {
    const wrapper = mount(WButton);
    expect(wrapper.find('.button__content').text()).toBe('');
  });

  it('applies loading and disabled states together', () => {
    const wrapper = mount(WButton, {
      props: { loading: true, disabled: true },
    });
    expect(wrapper.classes()).toContain('button--loading');
    expect(wrapper.attributes('disabled')).toBeDefined();
    expect(wrapper.find('.button__spinner').exists()).toBe(true);
    expect(wrapper.find('.button__content--hidden').exists()).toBe(true);
  });

  it('does not show spinner when not loading', () => {
    const wrapper = mount(WButton, {
      props: { loading: false },
    });
    expect(wrapper.find('.button__spinner').exists()).toBe(false);
    expect(wrapper.find('.button__content--hidden').exists()).toBe(false);
    expect(wrapper.classes()).not.toContain('button--loading');
  });

  it('is not disabled when neither disabled nor loading', () => {
    const wrapper = mount(WButton, {
      props: { disabled: false, loading: false },
    });
    expect(wrapper.attributes('disabled')).toBeUndefined();
  });

  it('emits click event', async () => {
    const wrapper = mount(WButton, {
      slots: { default: 'Click' },
    });
    await wrapper.trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('renders as reset button type', () => {
    const wrapper = mount(WButton, {
      props: { type: 'reset' },
    });
    expect(wrapper.attributes('type')).toBe('reset');
  });
});
