import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import WSelect from './WSelect.vue';

const defaultOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
];

describe('WSelect', () => {
  it('renders with placeholder', () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        placeholder: 'Choose an option',
        teleport: false,
      },
    });

    expect(wrapper.find('.w-select__value').text()).toBe('Choose an option');
  });

  it('displays selected option label', () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        modelValue: 'banana',
        teleport: false,
      },
    });

    expect(wrapper.find('.w-select__value').text()).toBe('Banana');
  });

  it('opens dropdown when button is clicked', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(true);
  });

  it('closes dropdown when option is selected', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    await wrapper.find('.w-select__option').trigger('click');
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('emits update:modelValue when option is selected', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    await wrapper.findAll('.w-select__option')[1].trigger('click');
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')?.[0]).toEqual(['banana']);
  });

  it('emits change event with value and option', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    await wrapper.findAll('.w-select__option')[1].trigger('click');
    await nextTick();

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')?.[0]).toEqual([
      {
        value: 'banana',
        option: { value: 'banana', label: 'Banana' },
      },
    ]);
  });

  it('applies size classes', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WSelect, {
        props: { options: defaultOptions, size, teleport: false },
      });

      expect(wrapper.classes()).toContain(`w-select--${size}`);
      expect(wrapper.find('.w-select__button').classes()).toContain(
        `w-select__button--${size}`
      );
    }
  });

  it('applies state classes', () => {
    const states = ['default', 'valid', 'invalid'] as const;

    for (const state of states) {
      const wrapper = mount(WSelect, {
        props: { options: defaultOptions, state, teleport: false },
      });

      expect(wrapper.classes()).toContain(`w-select--${state}`);
      expect(wrapper.find('.w-select__button').classes()).toContain(
        `w-select__button--${state}`
      );
    }
  });

  it('disables button when disabled prop is true', () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        disabled: true,
        teleport: false,
      },
    });

    expect(
      wrapper.find('.w-select__button').attributes('disabled')
    ).toBeDefined();
    expect(wrapper.classes()).toContain('w-select--disabled');
  });

  it('does not open dropdown when disabled', async () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        disabled: true,
        teleport: false,
      },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('handles keyboard navigation', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');

    // Open with Enter
    await button.trigger('keydown', { key: 'Enter' });
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(true);

    // Close with Escape
    await button.trigger('keydown', { key: 'Escape' });
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('highlights selected option', async () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        modelValue: 'banana',
        teleport: false,
      },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    const selectedOption = wrapper.findAll('.w-select__option')[1];

    expect(selectedOption.classes()).toContain('w-select__option--selected');
    expect(selectedOption.attributes('aria-selected')).toBe('true');
  });

  it('does not select disabled options', async () => {
    const optionsWithDisabled = [
      { value: 'apple', label: 'Apple' },
      { value: 'banana', label: 'Banana', disabled: true },
      { value: 'cherry', label: 'Cherry' },
    ];

    const wrapper = mount(WSelect, {
      props: { options: optionsWithDisabled, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    const disabledOption = wrapper.findAll('.w-select__option')[1];

    expect(disabledOption.classes()).toContain('w-select__option--disabled');

    await disabledOption.trigger('click');
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('sets proper ARIA attributes', () => {
    const wrapper = mount(WSelect, {
      props: {
        options: defaultOptions,
        labelId: 'test-label',
        teleport: false,
      },
    });

    const button = wrapper.find('.w-select__button');
    expect(button.attributes('aria-expanded')).toBe('false');
    expect(button.attributes('aria-haspopup')).toBe('listbox');
    expect(button.attributes('aria-labelledby')).toBe('test-label');
  });

  it('updates aria-expanded when opened', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    expect(wrapper.find('.w-select__button').attributes('aria-expanded')).toBe(
      'true'
    );
  });

  it('renders all options in dropdown', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    const options = wrapper.findAll('.w-select__option');

    expect(options).toHaveLength(3);
    expect(options[0].text()).toBe('Apple');
    expect(options[1].text()).toBe('Banana');
    expect(options[2].text()).toBe('Cherry');
  });

  it('emits open and close events', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();
    expect(wrapper.emitted('open')).toBeTruthy();

    await wrapper.find('.w-select__option').trigger('click');
    await nextTick();
    expect(wrapper.emitted('close')).toBeTruthy();
  });
});

describe('WSelect keyboard navigation', () => {
  it('opens dropdown with ArrowDown when closed', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(true);
  });

  it('navigates down with ArrowDown when open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    await button.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();

    const highlighted = wrapper.find('.w-select__option--highlighted');
    expect(highlighted.exists()).toBe(true);
  });

  it('navigates up with ArrowUp when open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, modelValue: 'cherry', teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    // highlighted starts at cherry (index 2), go up
    await button.trigger('keydown', { key: 'ArrowUp' });
    await nextTick();

    const options = wrapper.findAll('.w-select__option');
    expect(options[1].classes()).toContain('w-select__option--highlighted');
  });

  it('selects highlighted option with Enter when open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    // Highlight first option (index 0 by default), then press Enter
    await button.trigger('keydown', { key: 'Enter' });
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['apple']);
  });

  it('selects highlighted option with Space when open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    await button.trigger('keydown', { key: ' ' });
    await nextTick();

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
  });

  it('does not handle keydown when disabled', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, disabled: true, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('highlights option on mouseenter', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    const options = wrapper.findAll('.w-select__option');
    await options[2].trigger('mouseenter');
    await nextTick();

    expect(options[2].classes()).toContain('w-select__option--highlighted');
  });

  it('applies focused class on focus', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('focus');
    expect(wrapper.classes()).toContain('w-select--focused');
  });

  it('removes focused class on blur', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('focus');
    expect(wrapper.classes()).toContain('w-select--focused');

    await wrapper.find('.w-select__button').trigger('blur');
    expect(wrapper.classes()).not.toContain('w-select--focused');

    vi.advanceTimersByTime(200);
    vi.useRealTimers();
  });

  it('applies open class when dropdown is open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    expect(wrapper.classes()).toContain('w-select--open');
    expect(wrapper.find('.w-select__button').classes()).toContain(
      'w-select__button--open'
    );
  });

  it('shows default placeholder when none provided', () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    expect(wrapper.find('.w-select__value').text()).toBe('Select an option');
  });

  it('toggles dropdown closed on second click', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(true);

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('cleans up event listeners on unmount', () => {
    const docSpy = vi.spyOn(document, 'removeEventListener');
    const winSpy = vi.spyOn(window, 'removeEventListener');

    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    wrapper.unmount();

    expect(docSpy).toHaveBeenCalledWith('click', expect.any(Function));
    expect(winSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    expect(winSpy).toHaveBeenCalledWith('resize', expect.any(Function));

    docSpy.mockRestore();
    winSpy.mockRestore();
  });

  it('closes dropdown on blur after delay', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(true);

    await wrapper.find('.w-select__button').trigger('blur');
    vi.advanceTimersByTime(200);
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
    vi.useRealTimers();
  });

  it('closes dropdown on click outside', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
      attachTo: document.body,
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();
    expect(wrapper.find('.w-select__panel').exists()).toBe(true);

    // Click outside
    document.body.click();
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
    wrapper.unmount();
  });

  it('does not navigate ArrowUp when dropdown is closed', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('keydown', { key: 'ArrowUp' });
    await nextTick();

    // Should not open
    expect(wrapper.find('.w-select__panel').exists()).toBe(false);
  });

  it('clamps ArrowDown highlight at last option', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, modelValue: 'cherry', teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    // highlighted starts at cherry (index 2), try to go further
    await button.trigger('keydown', { key: 'ArrowDown' });
    await nextTick();

    const options = wrapper.findAll('.w-select__option');
    expect(options[2].classes()).toContain('w-select__option--highlighted');
  });

  it('clamps ArrowUp highlight at first option', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, modelValue: 'apple', teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('click');
    await nextTick();

    // highlighted starts at apple (index 0), try to go up
    await button.trigger('keydown', { key: 'ArrowUp' });
    await nextTick();

    const options = wrapper.findAll('.w-select__option');
    expect(options[0].classes()).toContain('w-select__option--highlighted');
  });

  it('opens with Space when closed', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    const button = wrapper.find('.w-select__button');
    await button.trigger('keydown', { key: ' ' });
    await nextTick();

    expect(wrapper.find('.w-select__panel').exists()).toBe(true);
  });

  it('highlights first option when no modelValue on open', async () => {
    const wrapper = mount(WSelect, {
      props: { options: defaultOptions, teleport: false },
    });

    await wrapper.find('.w-select__button').trigger('click');
    await nextTick();

    const options = wrapper.findAll('.w-select__option');
    expect(options[0].classes()).toContain('w-select__option--highlighted');
  });
});
