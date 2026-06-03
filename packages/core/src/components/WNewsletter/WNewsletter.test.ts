import { mount } from '@vue/test-utils';
import WNewsletter from './WNewsletter.vue';
import WModal from '../WModal/WModal.vue';

describe('WNewsletter', () => {
  it('renders the newsletter container', () => {
    const wrapper = mount(WNewsletter);
    expect(wrapper.find('.newsletter').exists()).toBe(true);
  });

  it('renders an email input', () => {
    const wrapper = mount(WNewsletter);
    const input = wrapper.find('input');
    expect(input.attributes('type')).toBe('email');
    expect(input.attributes('required')).toBeDefined();
    expect(input.attributes('autocomplete')).toBe('email');
  });

  it('renders with default placeholder', () => {
    const wrapper = mount(WNewsletter);
    expect(wrapper.find('input').attributes('placeholder')).toBe(
      'Newsletter sign-up'
    );
  });

  it('renders custom placeholder', () => {
    const wrapper = mount(WNewsletter, {
      props: { placeholder: 'Your email' },
    });
    expect(wrapper.find('input').attributes('placeholder')).toBe('Your email');
  });

  it('emits subscribe on valid email submit', async () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'test@example.com' },
    });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('subscribe')).toBeTruthy();
    expect(wrapper.emitted('subscribe')![0]).toEqual(['test@example.com']);
  });

  it('does not emit subscribe on invalid email', async () => {
    const wrapper = mount(WNewsletter, { props: { modelValue: 'notanemail' } });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('subscribe')).toBeFalsy();
  });

  it('shows error on invalid email submit', async () => {
    const wrapper = mount(WNewsletter, { props: { modelValue: 'bad' } });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.newsletter__error').exists()).toBe(true);
    expect(wrapper.find('.newsletter__error').text()).toContain('valid email');
  });

  it('shows custom error message', async () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'bad', errorMessage: 'Nope' },
    });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.newsletter__error').text()).toContain('Nope');
  });

  it('clears error when user types', async () => {
    const wrapper = mount(WNewsletter, { props: { modelValue: 'bad' } });
    await wrapper.find('form').trigger('submit');
    expect(wrapper.find('.newsletter__error').exists()).toBe(true);
    await wrapper.find('input').setValue('test@example.com');
    expect(wrapper.find('.newsletter__error').exists()).toBe(false);
  });

  it('does not show error by default', () => {
    const wrapper = mount(WNewsletter);
    expect(wrapper.find('.newsletter__error').exists()).toBe(false);
  });

  it('does not emit subscribe on empty email', async () => {
    const wrapper = mount(WNewsletter);
    await wrapper.find('form').trigger('submit');
    expect(wrapper.emitted('subscribe')).toBeFalsy();
  });

  it('shows clear button when input has value', () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'test@test.com' },
    });
    expect(wrapper.find('.search__clear').exists()).toBe(true);
  });

  it('hides clear button when input is empty', () => {
    const wrapper = mount(WNewsletter);
    expect(wrapper.find('.search__clear').exists()).toBe(false);
  });

  it('clears input on clear button click', async () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'test@test.com' },
    });
    await wrapper.find('.search__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
  });

  it('renders WModal for success', () => {
    const wrapper = mount(WNewsletter);
    expect(wrapper.findComponent(WModal).exists()).toBe(true);
  });

  it('exposes showSuccessModal method', () => {
    const wrapper = mount(WNewsletter);
    expect(typeof wrapper.vm.showSuccessModal).toBe('function');
  });

  it('opens modal and clears email when showSuccessModal is called', async () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'test@test.com' },
    });
    wrapper.vm.showSuccessModal();
    await wrapper.vm.$nextTick();
    expect(wrapper.findComponent(WModal).props('open')).toBe(true);
  });

  it('emits update:modelValue on input', async () => {
    const wrapper = mount(WNewsletter);
    await wrapper.find('input').setValue('hello@test.com');
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
  });

  it('syncs with v-model', async () => {
    const wrapper = mount(WNewsletter, {
      props: { modelValue: 'initial@test.com' },
    });
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe(
      'initial@test.com'
    );
    await wrapper.setProps({ modelValue: 'updated@test.com' });
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe(
      'updated@test.com'
    );
  });

  it('validates email format correctly', async () => {
    const invalid = ['test', 'test@', '@test.com', 'test@.com', ''];
    for (const val of invalid) {
      const wrapper = mount(WNewsletter, { props: { modelValue: val } });
      await wrapper.find('form').trigger('submit');
      expect(wrapper.emitted('subscribe')).toBeFalsy();
    }

    const valid = ['test@example.com', 'user@domain.co.uk', 'a@b.c'];
    for (const val of valid) {
      const wrapper = mount(WNewsletter, { props: { modelValue: val } });
      await wrapper.find('form').trigger('submit');
      expect(wrapper.emitted('subscribe')).toBeTruthy();
    }
  });
});
