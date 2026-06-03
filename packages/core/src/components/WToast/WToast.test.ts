import { mount } from '@vue/test-utils';
import WToast from './WToast.vue';

describe('WToast', () => {
  // --- Basic rendering ---

  it('renders with root class', () => {
    const wrapper = mount(WToast, { slots: { default: 'Message' } });
    expect(wrapper.find('.w-toast').exists()).toBe(true);
  });

  it('renders message slot content', () => {
    const wrapper = mount(WToast, { slots: { default: 'Something happened' } });
    expect(wrapper.find('.w-toast__message').text()).toBe('Something happened');
  });

  it('renders title when provided', () => {
    const wrapper = mount(WToast, {
      props: { title: 'Success' },
      slots: { default: 'Done' },
    });
    expect(wrapper.find('.w-toast__title').text()).toBe('Success');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast__title').exists()).toBe(false);
  });

  // --- Intent ---

  it('defaults to informative intent', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.classes()).toContain('w-toast--informative');
  });

  it('applies all intent classes', () => {
    const intents = ['informative', 'positive', 'negative', 'notice'] as const;
    for (const intent of intents) {
      const wrapper = mount(WToast, {
        props: { intent },
        slots: { default: 'Msg' },
      });
      expect(wrapper.classes()).toContain(`w-toast--${intent}`);
    }
  });

  // --- Dismissible ---

  it('shows close button by default', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast__close').exists()).toBe(true);
  });

  it('hides close button when dismissible is false', () => {
    const wrapper = mount(WToast, {
      props: { dismissible: false },
      slots: { default: 'Msg' },
    });
    expect(wrapper.find('.w-toast__close').exists()).toBe(false);
  });

  it('dismisses on close button click', async () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    await wrapper.find('.w-toast__close').trigger('click');
    expect(wrapper.find('.w-toast').exists()).toBe(false);
    expect(wrapper.emitted('dismiss')).toBeTruthy();
  });

  it('close button has aria-label', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast__close').attributes('aria-label')).toBe(
      'Dismiss'
    );
  });

  // --- Auto-hide ---

  it('auto-hides after duration', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WToast, {
      props: { autoHideDuration: 3000 },
      slots: { default: 'Msg' },
    });
    expect(wrapper.find('.w-toast').exists()).toBe(true);
    vi.advanceTimersByTime(3000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-toast').exists()).toBe(false);
    vi.useRealTimers();
  });

  it('does not auto-hide when autoHideDuration is 0', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WToast, {
      props: { autoHideDuration: 0 },
      slots: { default: 'Msg' },
    });
    vi.advanceTimersByTime(10000);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-toast').exists()).toBe(true);
    vi.useRealTimers();
  });

  it('emits dismiss on auto-hide', async () => {
    vi.useFakeTimers();
    const wrapper = mount(WToast, {
      props: { autoHideDuration: 1000 },
      slots: { default: 'Msg' },
    });
    vi.advanceTimersByTime(1000);
    await wrapper.vm.$nextTick();
    expect(wrapper.emitted('dismiss')).toBeTruthy();
    vi.useRealTimers();
  });

  // --- ARIA ---

  it('defaults to role=status', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast').attributes('role')).toBe('status');
  });

  it('applies role=alert', () => {
    const wrapper = mount(WToast, {
      props: { role: 'alert' },
      slots: { default: 'Msg' },
    });
    expect(wrapper.find('.w-toast').attributes('role')).toBe('alert');
  });

  it('defaults to aria-live=polite', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast').attributes('aria-live')).toBe('polite');
  });

  it('applies aria-live=assertive', () => {
    const wrapper = mount(WToast, {
      props: { ariaLive: 'assertive' },
      slots: { default: 'Msg' },
    });
    expect(wrapper.find('.w-toast').attributes('aria-live')).toBe('assertive');
  });

  // --- Icon slot ---

  it('does not render icon wrapper when no icon slot', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast__icon').exists()).toBe(false);
  });

  it('renders icon slot content', () => {
    const wrapper = mount(WToast, {
      slots: { default: 'Msg', icon: '<svg data-testid="icon"></svg>' },
    });
    expect(wrapper.find('.w-toast__icon').exists()).toBe(true);
    expect(wrapper.find('[data-testid="icon"]').exists()).toBe(true);
  });

  it('hides icon from screen readers', () => {
    const wrapper = mount(WToast, {
      slots: { default: 'Msg', icon: '<svg></svg>' },
    });
    expect(wrapper.find('.w-toast__icon').attributes('aria-hidden')).toBe(
      'true'
    );
  });

  // --- Action slot ---

  it('does not render actions when no action slot', () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast__actions').exists()).toBe(false);
  });

  it('renders action slot content', () => {
    const wrapper = mount(WToast, {
      slots: { default: 'Msg', action: '<button>Undo</button>' },
    });
    expect(wrapper.find('.w-toast__actions').exists()).toBe(true);
    expect(wrapper.find('.w-toast__actions button').text()).toBe('Undo');
  });

  // --- Expose ---

  it('exposes dismiss method', async () => {
    const wrapper = mount(WToast, { slots: { default: 'Msg' } });
    expect(wrapper.find('.w-toast').exists()).toBe(true);
    (wrapper.vm as any).dismiss();
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-toast').exists()).toBe(false);
  });
});
