import { mount } from '@vue/test-utils';
import WInput from './WInput.vue';

describe('WInput', () => {
  // --- Basic rendering ---

  it('renders input field', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('input').exists()).toBe(true);
  });

  it('has root class', () => {
    const wrapper = mount(WInput);
    expect(wrapper.classes()).toContain('w-input');
  });

  it('renders label when provided', () => {
    const wrapper = mount(WInput, { props: { label: 'Email' } });
    expect(wrapper.find('.w-input__label').text()).toContain('Email');
  });

  it('does not render label when not provided', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('.w-input__label').exists()).toBe(false);
  });

  // --- v-model ---

  it('binds modelValue', () => {
    const wrapper = mount(WInput, { props: { modelValue: 'hello' } });
    expect(wrapper.find('input').element.value).toBe('hello');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(WInput);
    await wrapper.find('input').setValue('new');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['new']);
  });

  it('defaults to empty string', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('input').element.value).toBe('');
  });

  it('supports number modelValue', () => {
    const wrapper = mount(WInput, {
      props: { modelValue: 42, type: 'number' },
    });
    expect(wrapper.find('input').element.value).toBe('42');
  });

  // --- Type ---

  it('defaults to text type', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('input').attributes('type')).toBe('text');
  });

  it('supports all input types', () => {
    const types = [
      'text',
      'email',
      'password',
      'tel',
      'url',
      'search',
      'number',
    ] as const;
    for (const type of types) {
      const wrapper = mount(WInput, { props: { type } });
      expect(wrapper.find('input').attributes('type')).toBe(type);
    }
  });

  // --- Disabled / readonly / required ---

  it('applies disabled state', () => {
    const wrapper = mount(WInput, { props: { disabled: true } });
    expect(wrapper.find('input').attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('w-input--disabled');
  });

  it('applies readonly state', () => {
    const wrapper = mount(WInput, { props: { readonly: true } });
    expect(wrapper.find('input').attributes('readonly')).toBeDefined();
  });

  it('applies required attribute', () => {
    const wrapper = mount(WInput, { props: { required: true } });
    expect(wrapper.find('input').attributes('required')).toBeDefined();
  });

  it('shows required indicator in label', () => {
    const wrapper = mount(WInput, { props: { label: 'Name', required: true } });
    expect(wrapper.find('.w-input__required').exists()).toBe(true);
    expect(wrapper.find('.w-input__required').attributes('aria-hidden')).toBe(
      'true'
    );
  });

  it('sets placeholder', () => {
    const wrapper = mount(WInput, { props: { placeholder: 'Enter value' } });
    expect(wrapper.find('input').attributes('placeholder')).toBe('Enter value');
  });

  // --- Size ---

  it('defaults to medium size', () => {
    const wrapper = mount(WInput);
    expect(wrapper.classes()).toContain('w-input--medium');
  });

  it('applies small size', () => {
    const wrapper = mount(WInput, { props: { size: 'small' } });
    expect(wrapper.classes()).toContain('w-input--small');
  });

  it('applies large size', () => {
    const wrapper = mount(WInput, { props: { size: 'large' } });
    expect(wrapper.classes()).toContain('w-input--large');
  });

  // --- State ---

  it('applies valid state', () => {
    const wrapper = mount(WInput, { props: { state: 'valid' } });
    expect(wrapper.classes()).toContain('w-input--valid');
  });

  it('applies invalid state', () => {
    const wrapper = mount(WInput, { props: { state: 'invalid' } });
    expect(wrapper.classes()).toContain('w-input--invalid');
  });

  it('sets aria-invalid when state is invalid', () => {
    const wrapper = mount(WInput, { props: { state: 'invalid' } });
    expect(wrapper.find('input').attributes('aria-invalid')).toBe('true');
  });

  it('does not set aria-invalid for default state', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('input').attributes('aria-invalid')).toBeUndefined();
  });

  // --- Hide label ---

  it('hides label visually when hideLabel is true', () => {
    const wrapper = mount(WInput, {
      props: { label: 'Search', hideLabel: true },
    });
    expect(wrapper.find('.w-input__label').exists()).toBe(false);
  });

  it('sets aria-label when hideLabel is true', () => {
    const wrapper = mount(WInput, {
      props: { label: 'Search', hideLabel: true },
    });
    expect(wrapper.find('input').attributes('aria-label')).toBe('Search');
  });

  it('does not set aria-label when hideLabel is false', () => {
    const wrapper = mount(WInput, { props: { label: 'Search' } });
    expect(wrapper.find('input').attributes('aria-label')).toBeUndefined();
  });

  // --- Assistive text ---

  it('renders assistive text', () => {
    const wrapper = mount(WInput, {
      props: { assistiveText: 'Enter your email' },
    });
    expect(wrapper.find('.w-input__assistive').text()).toBe('Enter your email');
  });

  it('does not render assistive text when not provided', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('.w-input__assistive').exists()).toBe(false);
  });

  it('links assistive text via aria-describedby', () => {
    const wrapper = mount(WInput, { props: { assistiveText: 'Help' } });
    const assistiveId = wrapper.find('.w-input__assistive').attributes('id');
    expect(wrapper.find('input').attributes('aria-describedby')).toBe(
      assistiveId
    );
  });

  it('applies invalid class to assistive text', () => {
    const wrapper = mount(WInput, {
      props: { assistiveText: 'Error', state: 'invalid' },
    });
    expect(wrapper.find('.w-input__assistive').classes()).toContain(
      'w-input__assistive--invalid'
    );
  });

  it('applies valid class to assistive text', () => {
    const wrapper = mount(WInput, {
      props: { assistiveText: 'Good', state: 'valid' },
    });
    expect(wrapper.find('.w-input__assistive').classes()).toContain(
      'w-input__assistive--valid'
    );
  });

  it('sets role=alert on assistive text when invalid', () => {
    const wrapper = mount(WInput, {
      props: { assistiveText: 'Error', state: 'invalid' },
    });
    expect(wrapper.find('.w-input__assistive').attributes('role')).toBe(
      'alert'
    );
  });

  it('does not set role on assistive text when valid', () => {
    const wrapper = mount(WInput, {
      props: { assistiveText: 'OK', state: 'valid' },
    });
    expect(
      wrapper.find('.w-input__assistive').attributes('role')
    ).toBeUndefined();
  });

  // --- Icon slot ---

  it('does not render icon wrapper when no icon slot', () => {
    const wrapper = mount(WInput);
    expect(wrapper.find('.w-input__icon').exists()).toBe(false);
  });

  it('renders icon slot content', () => {
    const wrapper = mount(WInput, {
      slots: { icon: '<svg data-testid="icon"></svg>' },
    });
    expect(wrapper.find('.w-input__icon').exists()).toBe(true);
    expect(wrapper.find('[data-testid="icon"]').exists()).toBe(true);
  });

  it('adds has-icon class to field when icon slot is used', () => {
    const wrapper = mount(WInput, {
      slots: { icon: '<svg></svg>' },
    });
    expect(wrapper.find('.w-input__field').classes()).toContain(
      'w-input__field--has-icon'
    );
  });

  // --- Label / ID association ---

  it('associates label with input via for/id', () => {
    const wrapper = mount(WInput, { props: { label: 'Email' } });
    const label = wrapper.find('label');
    const input = wrapper.find('input');
    expect(label.attributes('for')).toBe(input.attributes('id'));
  });

  // --- Events ---

  it('emits focus event', async () => {
    const wrapper = mount(WInput);
    await wrapper.find('input').trigger('focus');
    expect(wrapper.emitted('focus')).toBeTruthy();
  });

  it('emits blur event', async () => {
    const wrapper = mount(WInput);
    await wrapper.find('input').trigger('blur');
    expect(wrapper.emitted('blur')).toBeTruthy();
  });

  // --- Attrs passthrough ---

  it('passes through additional attributes', () => {
    const wrapper = mount(WInput, {
      attrs: { 'data-testid': 'my-input', autocomplete: 'off' },
    });
    expect(wrapper.find('input').attributes('data-testid')).toBe('my-input');
    expect(wrapper.find('input').attributes('autocomplete')).toBe('off');
  });
});
