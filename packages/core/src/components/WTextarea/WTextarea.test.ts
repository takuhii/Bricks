import { mount } from '@vue/test-utils';
import WTextarea from './WTextarea.vue';

describe('WTextarea', () => {
  it('renders textarea element', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').exists()).toBe(true);
  });

  it('renders label when provided', () => {
    const wrapper = mount(WTextarea, {
      props: { label: 'Test Label' },
    });
    expect(wrapper.find('.w-textarea__label').text()).toContain('Test Label');
  });

  it('does not render label when not provided', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('.w-textarea__label').exists()).toBe(false);
  });

  it('binds modelValue correctly', () => {
    const wrapper = mount(WTextarea, {
      props: { modelValue: 'test content' },
    });
    expect(wrapper.find('textarea').element.value).toBe('test content');
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(WTextarea);
    await wrapper.find('textarea').setValue('new content');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['new content']);
  });

  it('defaults modelValue to empty string', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').element.value).toBe('');
  });

  // --- Disabled / readonly / required ---

  it('applies disabled state', () => {
    const wrapper = mount(WTextarea, { props: { disabled: true } });
    expect(wrapper.find('textarea').attributes('disabled')).toBeDefined();
    expect(wrapper.classes()).toContain('w-textarea--disabled');
  });

  it('is not disabled by default', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').attributes('disabled')).toBeUndefined();
  });

  it('applies readonly state', () => {
    const wrapper = mount(WTextarea, { props: { readonly: true } });
    expect(wrapper.find('textarea').attributes('readonly')).toBeDefined();
  });

  it('applies required attribute', () => {
    const wrapper = mount(WTextarea, { props: { required: true } });
    expect(wrapper.find('textarea').attributes('required')).toBeDefined();
  });

  it('is not required by default', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').attributes('required')).toBeUndefined();
  });

  it('shows required indicator in label', () => {
    const wrapper = mount(WTextarea, {
      props: { label: 'Name', required: true },
    });
    expect(wrapper.find('.w-textarea__required').exists()).toBe(true);
    expect(wrapper.find('.w-textarea__required').text()).toBe('*');
  });

  it('hides required indicator from screen readers', () => {
    const wrapper = mount(WTextarea, {
      props: { label: 'Name', required: true },
    });
    expect(
      wrapper.find('.w-textarea__required').attributes('aria-hidden')
    ).toBe('true');
  });

  // --- Placeholder / rows ---

  it('applies placeholder', () => {
    const wrapper = mount(WTextarea, {
      props: { placeholder: 'Enter text...' },
    });
    expect(wrapper.find('textarea').attributes('placeholder')).toBe(
      'Enter text...'
    );
  });

  it('sets rows attribute', () => {
    const wrapper = mount(WTextarea, { props: { rows: 5 } });
    expect(wrapper.find('textarea').attributes('rows')).toBe('5');
  });

  it('defaults to 3 rows', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').attributes('rows')).toBe('3');
  });

  // --- Size ---

  it('defaults to medium size', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.classes()).toContain('w-textarea--medium');
  });

  it('applies small size class', () => {
    const wrapper = mount(WTextarea, { props: { size: 'small' } });
    expect(wrapper.classes()).toContain('w-textarea--small');
  });

  it('applies large size class', () => {
    const wrapper = mount(WTextarea, { props: { size: 'large' } });
    expect(wrapper.classes()).toContain('w-textarea--large');
  });

  // --- State ---

  it('applies valid state class', () => {
    const wrapper = mount(WTextarea, { props: { state: 'valid' } });
    expect(wrapper.classes()).toContain('w-textarea--valid');
  });

  it('applies invalid state class', () => {
    const wrapper = mount(WTextarea, { props: { state: 'invalid' } });
    expect(wrapper.classes()).toContain('w-textarea--invalid');
  });

  it('sets aria-invalid when state is invalid', () => {
    const wrapper = mount(WTextarea, { props: { state: 'invalid' } });
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBe('true');
  });

  it('does not set aria-invalid for default state', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('textarea').attributes('aria-invalid')).toBeUndefined();
  });

  // --- Resize ---

  it('defaults to vertical resize', () => {
    const wrapper = mount(WTextarea);
    const style = wrapper.find('textarea').attributes('style');
    expect(style).toContain('resize: vertical');
  });

  it('applies none resize', () => {
    const wrapper = mount(WTextarea, { props: { resize: 'none' } });
    const style = wrapper.find('textarea').attributes('style');
    expect(style).toContain('resize: none');
  });

  it('applies horizontal resize', () => {
    const wrapper = mount(WTextarea, { props: { resize: 'horizontal' } });
    const style = wrapper.find('textarea').attributes('style');
    expect(style).toContain('resize: horizontal');
  });

  it('applies both resize', () => {
    const wrapper = mount(WTextarea, { props: { resize: 'both' } });
    const style = wrapper.find('textarea').attributes('style');
    expect(style).toContain('resize: both');
  });

  // --- Character count ---

  it('shows character count when maxLength and showCharCount are set', () => {
    const wrapper = mount(WTextarea, {
      props: { maxLength: 100, showCharCount: true, modelValue: 'hello' },
    });
    expect(wrapper.find('.w-textarea__count').exists()).toBe(true);
    expect(wrapper.find('.w-textarea__count').text()).toBe('5/100');
  });

  it('does not show character count by default', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('.w-textarea__count').exists()).toBe(false);
  });

  it('sets maxlength attribute on textarea', () => {
    const wrapper = mount(WTextarea, { props: { maxLength: 200 } });
    expect(wrapper.find('textarea').attributes('maxlength')).toBe('200');
  });

  it('uses assertive aria-live when at max length', () => {
    const wrapper = mount(WTextarea, {
      props: { maxLength: 5, showCharCount: true, modelValue: 'hello' },
    });
    expect(wrapper.find('.w-textarea__count').attributes('aria-live')).toBe(
      'assertive'
    );
  });

  it('uses polite aria-live when below max length', () => {
    const wrapper = mount(WTextarea, {
      props: { maxLength: 100, showCharCount: true, modelValue: 'hi' },
    });
    expect(wrapper.find('.w-textarea__count').attributes('aria-live')).toBe(
      'polite'
    );
  });

  // --- Helper text ---

  it('renders helper text', () => {
    const wrapper = mount(WTextarea, { props: { helperText: 'Some help' } });
    expect(wrapper.find('.w-textarea__helper').text()).toBe('Some help');
  });

  it('does not render helper text when not provided', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.find('.w-textarea__helper').exists()).toBe(false);
  });

  it('applies invalid class to helper text', () => {
    const wrapper = mount(WTextarea, {
      props: { helperText: 'Error', state: 'invalid' },
    });
    expect(wrapper.find('.w-textarea__helper').classes()).toContain(
      'w-textarea__helper--invalid'
    );
  });

  it('applies valid class to helper text', () => {
    const wrapper = mount(WTextarea, {
      props: { helperText: 'Good', state: 'valid' },
    });
    expect(wrapper.find('.w-textarea__helper').classes()).toContain(
      'w-textarea__helper--valid'
    );
  });

  it('links helper text to textarea via aria-describedby', () => {
    const wrapper = mount(WTextarea, {
      props: { helperText: 'Help text', label: 'Field' },
    });
    const textarea = wrapper.find('textarea');
    const helperId = wrapper.find('.w-textarea__helper').attributes('id');
    expect(textarea.attributes('aria-describedby')).toBe(helperId);
  });

  it('does not set aria-describedby without helper text', () => {
    const wrapper = mount(WTextarea);
    expect(
      wrapper.find('textarea').attributes('aria-describedby')
    ).toBeUndefined();
  });

  // --- Label / ID association ---

  it('links label to textarea with matching id', () => {
    const wrapper = mount(WTextarea, { props: { label: 'Test' } });
    const label = wrapper.find('label');
    const textarea = wrapper.find('textarea');
    expect(label.attributes('for')).toBe(textarea.attributes('id'));
  });

  it('generates a unique id for textarea', () => {
    const wrapper = mount(WTextarea, { props: { label: 'Label' } });
    expect(wrapper.find('textarea').attributes('id')).toBeTruthy();
  });

  // --- Events ---

  it('emits focus event', async () => {
    const wrapper = mount(WTextarea);
    await wrapper.find('textarea').trigger('focus');
    expect(wrapper.emitted('focus')).toBeTruthy();
  });

  it('emits blur event', async () => {
    const wrapper = mount(WTextarea);
    await wrapper.find('textarea').trigger('blur');
    expect(wrapper.emitted('blur')).toBeTruthy();
  });

  // --- Attrs passthrough ---

  it('passes through additional attributes to textarea', () => {
    const wrapper = mount(WTextarea, {
      attrs: { 'data-testid': 'custom-textarea' },
    });
    expect(wrapper.find('textarea').attributes('data-testid')).toBe(
      'custom-textarea'
    );
  });

  // --- Root element ---

  it('has w-textarea root class', () => {
    const wrapper = mount(WTextarea);
    expect(wrapper.classes()).toContain('w-textarea');
  });
});
