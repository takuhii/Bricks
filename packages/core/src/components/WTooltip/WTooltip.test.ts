import { mount } from '@vue/test-utils';
import WTooltip from './WTooltip.vue';

describe('WTooltip', () => {
  const mountTooltip = (props = {}, slots = {}) =>
    mount(WTooltip, {
      props: { content: 'Tip text', ...props },
      slots: { default: '<button>Hover me</button>', ...slots },
    });

  // --- Basic rendering ---

  it('renders trigger slot', () => {
    const wrapper = mountTooltip();
    expect(wrapper.find('.w-tooltip__trigger button').text()).toBe('Hover me');
  });

  it('has root class', () => {
    const wrapper = mountTooltip();
    expect(wrapper.find('.w-tooltip').exists()).toBe(true);
  });

  it('does not show tooltip by default', () => {
    const wrapper = mountTooltip();
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  // --- Hover trigger ---

  it('shows tooltip on mouseenter', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
  });

  it('hides tooltip on mouseleave', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
    await wrapper.find('.w-tooltip').trigger('mouseleave');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  // --- Focus trigger ---

  it('shows tooltip on focusin', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('focusin');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
  });

  it('hides tooltip on focusout', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('focusin');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
    await wrapper.find('.w-tooltip').trigger('focusout');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  // --- Escape key ---

  it('hides tooltip on Escape key', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
    await wrapper.find('.w-tooltip').trigger('keydown.escape');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  // --- Trigger prop ---

  it('does not show on hover when trigger is focus only', async () => {
    const wrapper = mountTooltip({ showDelay: 0, trigger: ['focus'] });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  it('does not show on focus when trigger is hover only', async () => {
    const wrapper = mountTooltip({ showDelay: 0, trigger: ['hover'] });
    await wrapper.find('.w-tooltip').trigger('focusin');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });

  // --- Content ---

  it('renders content prop as text', async () => {
    const wrapper = mountTooltip({ showDelay: 0, content: 'Hello tooltip' });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').text()).toContain('Hello tooltip');
  });

  it('renders content slot over content prop', async () => {
    const wrapper = mount(WTooltip, {
      props: { content: 'Prop text', showDelay: 0 },
      slots: {
        default: '<button>Trigger</button>',
        content: 'Slot text',
      },
    });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').text()).toContain('Slot text');
  });

  // --- Placement ---

  it('defaults to top placement', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').classes()).toContain(
      'w-tooltip__panel--top'
    );
  });

  it('applies all placement classes', async () => {
    const placements = ['top', 'bottom', 'left', 'right'] as const;
    for (const placement of placements) {
      const wrapper = mountTooltip({ showDelay: 0, placement });
      await wrapper.find('.w-tooltip').trigger('mouseenter');
      expect(wrapper.find('.w-tooltip__panel').classes()).toContain(
        `w-tooltip__panel--${placement}`
      );
    }
  });

  // --- ARIA (description mode) ---

  it('sets aria-describedby on trigger when visible', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    const id = wrapper.find('.w-tooltip__panel').attributes('id');
    expect(
      wrapper.find('.w-tooltip__trigger').attributes('aria-describedby')
    ).toBe(id);
  });

  it('does not set aria-describedby when hidden', () => {
    const wrapper = mountTooltip();
    expect(
      wrapper.find('.w-tooltip__trigger').attributes('aria-describedby')
    ).toBeUndefined();
  });

  it('sets role=tooltip on panel', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').attributes('role')).toBe(
      'tooltip'
    );
  });

  it('sets aria-hidden on panel', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').attributes('aria-hidden')).toBe(
      'true'
    );
  });

  // --- ARIA (label mode) ---

  it('sets aria-labelledby instead of aria-describedby when asLabel', async () => {
    const wrapper = mountTooltip({ showDelay: 0, asLabel: true });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    const id = wrapper.find('.w-tooltip__panel').attributes('id');
    expect(
      wrapper.find('.w-tooltip__trigger').attributes('aria-labelledby')
    ).toBe(id);
    expect(
      wrapper.find('.w-tooltip__trigger').attributes('aria-describedby')
    ).toBeUndefined();
  });

  it('does not set role=tooltip when asLabel', async () => {
    const wrapper = mountTooltip({ showDelay: 0, asLabel: true });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(
      wrapper.find('.w-tooltip__panel').attributes('role')
    ).toBeUndefined();
  });

  it('does not set aria-hidden when asLabel', async () => {
    const wrapper = mountTooltip({ showDelay: 0, asLabel: true });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(
      wrapper.find('.w-tooltip__panel').attributes('aria-hidden')
    ).toBeUndefined();
  });

  // --- Show/hide delay ---

  it('respects showDelay', async () => {
    vi.useFakeTimers();
    const wrapper = mountTooltip({ showDelay: 500 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
    vi.advanceTimersByTime(500);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
    vi.useRealTimers();
  });

  it('cancels show on mouseleave before delay', async () => {
    vi.useFakeTimers();
    const wrapper = mountTooltip({ showDelay: 500 });
    await wrapper.find('.w-tooltip').trigger('mouseenter');
    await wrapper.find('.w-tooltip').trigger('mouseleave');
    vi.advanceTimersByTime(500);
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
    vi.useRealTimers();
  });

  // --- Expose ---

  it('exposes show and hide methods', async () => {
    const wrapper = mountTooltip({ showDelay: 0 });
    (wrapper.vm as any).show();
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(true);
    (wrapper.vm as any).hide();
    await wrapper.vm.$nextTick();
    expect(wrapper.find('.w-tooltip__panel').exists()).toBe(false);
  });
});
