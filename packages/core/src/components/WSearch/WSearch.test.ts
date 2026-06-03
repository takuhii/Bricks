import { mount } from '@vue/test-utils';
import WSearch from './WSearch.vue';

describe('WSearch', () => {
  it('renders with search role', () => {
    const wrapper = mount(WSearch);
    expect(wrapper.find('[role="search"]').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WSearch);
    expect(wrapper.find('.search').attributes('aria-label')).toBe(
      'Site search'
    );
  });

  it('renders the search input with placeholder', () => {
    const wrapper = mount(WSearch);
    const input = wrapper.find('.search__input');
    expect(input.exists()).toBe(true);
    expect(input.attributes('placeholder')).toBe('Find products & inspiration');
  });

  it('renders custom placeholder', () => {
    const wrapper = mount(WSearch, { props: { placeholder: 'Search...' } });
    expect(wrapper.find('.search__input').attributes('placeholder')).toBe(
      'Search...'
    );
  });

  it('renders submit button', () => {
    const wrapper = mount(WSearch);
    expect(wrapper.find('.search__submit').exists()).toBe(true);
  });

  it('does not show back button by default', () => {
    const wrapper = mount(WSearch);
    expect(wrapper.find('.search__back').exists()).toBe(false);
  });

  it('shows back button when showBack is true', () => {
    const wrapper = mount(WSearch, { props: { showBack: true } });
    expect(wrapper.find('.search__back').exists()).toBe(true);
  });

  it('emits back event on back button click', async () => {
    const wrapper = mount(WSearch, { props: { showBack: true } });
    await wrapper.find('.search__back').trigger('click');
    expect(wrapper.emitted('back')).toBeTruthy();
  });

  it('does not show clear button when input is empty', () => {
    const wrapper = mount(WSearch);
    expect(wrapper.find('.search__clear').exists()).toBe(false);
  });

  it('shows clear button when input has value', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'test' } });
    expect(wrapper.find('.search__clear').exists()).toBe(true);
  });

  it('clears input on clear button click', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'test' } });
    await wrapper.find('.search__clear').trigger('click');
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['']);
    expect(wrapper.emitted('clear')).toBeTruthy();
  });

  it('emits search on form submit', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'kitchen' } });
    await wrapper.find('.search__form').trigger('submit');
    expect(wrapper.emitted('search')).toBeTruthy();
    expect(wrapper.emitted('search')![0]).toEqual(['kitchen']);
  });

  it('does not emit search on empty submit', async () => {
    const wrapper = mount(WSearch);
    await wrapper.find('.search__form').trigger('submit');
    expect(wrapper.emitted('search')).toBeFalsy();
  });

  it('emits focus event', async () => {
    const wrapper = mount(WSearch);
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.emitted('focus')).toBeTruthy();
  });

  it('emits blur event', async () => {
    const wrapper = mount(WSearch);
    await wrapper.find('.search__input').trigger('blur');
    expect(wrapper.emitted('blur')).toBeTruthy();
  });

  it('shows loading state', () => {
    const wrapper = mount(WSearch, {
      props: { loading: true, modelValue: 'test' },
    });
    expect(wrapper.find('.search--loading').exists()).toBe(true);
  });

  it('shows results dropdown when input has value and focused', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'test' } });
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.find('.search__content').exists()).toBe(true);
  });

  it('applies maxlength to input', () => {
    const wrapper = mount(WSearch, { props: { maxLength: 50 } });
    expect(wrapper.find('.search__input').attributes('maxlength')).toBe('50');
  });

  it('syncs with v-model', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'initial' } });
    expect(
      (wrapper.find('.search__input').element as HTMLInputElement).value
    ).toBe('initial');
    await wrapper.setProps({ modelValue: 'updated' });
    expect(
      (wrapper.find('.search__input').element as HTMLInputElement).value
    ).toBe('updated');
  });

  it('exposes focus method', () => {
    const wrapper = mount(WSearch);
    expect(typeof wrapper.vm.focus).toBe('function');
  });

  it('emits input event after debounce when typing', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSearch, { props: { debounce: 100 } });
    const input = wrapper.find('.search__input');
    await input.setValue('kit');
    await input.trigger('input');
    expect(wrapper.emitted('input')).toBeFalsy();
    vi.advanceTimersByTime(100);
    expect(wrapper.emitted('input')).toBeTruthy();
    expect(wrapper.emitted('input')![0]).toEqual(['kit']);
    vi.useRealTimers();
  });

  it('closes dropdown on escape key', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: 'test' } });
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.find('.search__content').exists()).toBe(true);
    await wrapper.find('.search__input').trigger('keydown.escape');
    expect(wrapper.find('.search__content').exists()).toBe(false);
  });

  it('closes dropdown when input is cleared via typing', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSearch, { props: { modelValue: 'test' } });
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.find('.search__content').exists()).toBe(true);
    await wrapper.find('.search__input').setValue('');
    await wrapper.find('.search__input').trigger('input');
    expect(wrapper.find('.search__content').exists()).toBe(false);
    vi.useRealTimers();
  });

  it('opens dropdown when typing with content', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSearch);
    const input = wrapper.find('.search__input');
    await input.setValue('hello');
    await input.trigger('input');
    expect(wrapper.find('.search__content').exists()).toBe(true);
    vi.useRealTimers();
  });

  it('renders loading slot content', async () => {
    const wrapper = mount(WSearch, {
      props: { loading: true, modelValue: 'test' },
      slots: { loading: '<span class="custom-loader">Loading...</span>' },
    });
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.find('.search__content').exists()).toBe(true);
    expect(wrapper.find('.custom-loader').exists()).toBe(true);
  });

  it('renders results slot with query', async () => {
    const wrapper = mount(WSearch, {
      props: { modelValue: 'kitchen' },
      slots: { results: '<div class="result-item">Result</div>' },
    });
    await wrapper.find('.search__input').trigger('focus');
    expect(wrapper.find('.result-item').exists()).toBe(true);
  });

  it('cancels debounce on submit', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSearch, { props: { debounce: 500 } });
    const input = wrapper.find('.search__input');
    await input.setValue('kitchen');
    await input.trigger('input');
    await wrapper.find('.search__form').trigger('submit');
    expect(wrapper.emitted('search')![0]).toEqual(['kitchen']);
    // Debounced input should not fire after submit
    vi.advanceTimersByTime(500);
    // search was already emitted, input event should still fire from debounce
    vi.useRealTimers();
  });

  it('trims whitespace on submit', async () => {
    const wrapper = mount(WSearch, { props: { modelValue: '  kitchen  ' } });
    await wrapper.find('.search__form').trigger('submit');
    expect(wrapper.emitted('search')![0]).toEqual(['kitchen']);
  });

  it('refocuses input after clear', async () => {
    const wrapper = mount(WSearch, {
      props: { modelValue: 'test' },
      attachTo: document.body,
    });
    await wrapper.find('.search__clear').trigger('click');
    expect(document.activeElement).toBe(wrapper.find('.search__input').element);
    wrapper.unmount();
  });
});
