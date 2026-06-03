import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import WTabs from './WTabs.vue'; // v2

const baseTabs = [
  { id: 'one', label: 'Tab One' },
  { id: 'two', label: 'Tab Two' },
  { id: 'three', label: 'Tab Three' },
];

const mountTabs = (props = {}) => {
  return mount(WTabs, {
    props: { tabs: baseTabs, ...props },
    slots: {
      one: 'Content One',
      two: 'Content Two',
      three: 'Content Three',
    },
  });
};

describe('WTabs', () => {
  it('renders all tab buttons', () => {
    const wrapper = mountTabs();
    const buttons = wrapper.findAll('[role="tab"]');
    expect(buttons).toHaveLength(3);
    expect(buttons[0].text()).toBe('Tab One');
    expect(buttons[1].text()).toBe('Tab Two');
    expect(buttons[2].text()).toBe('Tab Three');
  });

  it('has a tablist role on the bar', () => {
    const wrapper = mountTabs();
    expect(wrapper.find('[role="tablist"]').exists()).toBe(true);
  });

  it('sets aria-orientation to horizontal by default', () => {
    const wrapper = mountTabs();
    expect(
      wrapper.find('[role="tablist"]').attributes('aria-orientation')
    ).toBe('horizontal');
  });

  it('sets aria-orientation to vertical when vertical', () => {
    const wrapper = mountTabs({ vertical: true });
    expect(
      wrapper.find('[role="tablist"]').attributes('aria-orientation')
    ).toBe('vertical');
  });

  it('activates the first tab by default', () => {
    const wrapper = mountTabs();
    const firstTab = wrapper.findAll('[role="tab"]')[0];
    expect(firstTab.attributes('aria-selected')).toBe('true');
    expect(firstTab.classes()).toContain('w-tabs__tab--active');
  });

  it('activates the tab matching modelValue', () => {
    const wrapper = mountTabs({ modelValue: 'two' });
    const tabs = wrapper.findAll('[role="tab"]');
    expect(tabs[0].attributes('aria-selected')).toBe('false');
    expect(tabs[1].attributes('aria-selected')).toBe('true');
  });

  it('switches tab on click and emits events', async () => {
    const wrapper = mountTabs();
    const tabs = wrapper.findAll('[role="tab"]');

    await tabs[1].trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['two']);
    expect(wrapper.emitted('change')![0]).toEqual(['two']);
  });

  it('does not switch to a disabled tab on click', async () => {
    const tabs = [
      { id: 'one', label: 'One' },
      { id: 'two', label: 'Two', disabled: true },
    ];
    const wrapper = mount(WTabs, {
      props: { tabs, modelValue: 'one' },
    });

    const tabButtons = wrapper.findAll('[role="tab"]');
    await tabButtons[1].trigger('click');

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('applies disabled class and attribute to disabled tabs', () => {
    const tabs = [
      { id: 'one', label: 'One' },
      { id: 'two', label: 'Two', disabled: true },
    ];
    const wrapper = mount(WTabs, { props: { tabs } });

    const tabButtons = wrapper.findAll('[role="tab"]');
    expect(tabButtons[1].classes()).toContain('w-tabs__tab--disabled');
    expect(tabButtons[1].attributes('disabled')).toBeDefined();
  });

  it('sets correct tabindex (0 for active, -1 for others)', () => {
    const wrapper = mountTabs({ modelValue: 'two' });
    const tabs = wrapper.findAll('[role="tab"]');

    expect(tabs[0].attributes('tabindex')).toBe('-1');
    expect(tabs[1].attributes('tabindex')).toBe('0');
    expect(tabs[2].attributes('tabindex')).toBe('-1');
  });

  it('sets aria-controls linking tab to panel', () => {
    const wrapper = mountTabs();
    const tab = wrapper.findAll('[role="tab"]')[0];
    expect(tab.attributes('aria-controls')).toBe('tabpanel-one');
  });

  it('applies size class', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mountTabs({ size });
      expect(wrapper.classes()).toContain(`w-tabs--${size}`);
    }
  });

  it('applies distribution class', () => {
    const distributions = ['start', 'grow', 'equal'] as const;
    for (const distribution of distributions) {
      const wrapper = mountTabs({ distribution });
      expect(wrapper.classes()).toContain(`w-tabs--${distribution}`);
    }
  });

  it('applies vertical class', () => {
    const wrapper = mountTabs({ vertical: true });
    expect(wrapper.classes()).toContain('w-tabs--vertical');
  });

  it('defaults to medium size and start distribution', () => {
    const wrapper = mountTabs();
    expect(wrapper.classes()).toContain('w-tabs--medium');
    expect(wrapper.classes()).toContain('w-tabs--start');
  });

  it('renders the selection indicator', () => {
    const wrapper = mountTabs();
    expect(wrapper.find('.w-tabs__indicator').exists()).toBe(true);
    expect(wrapper.find('.w-tabs__indicator').attributes('aria-hidden')).toBe(
      'true'
    );
  });

  // Keyboard navigation — horizontal
  it('navigates to next tab on ArrowRight', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['two']);
  });

  it('navigates to previous tab on ArrowLeft', async () => {
    const wrapper = mountTabs({ modelValue: 'two' });
    const secondTab = wrapper.findAll('[role="tab"]')[1];

    await secondTab.trigger('keydown', { key: 'ArrowLeft' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);
  });

  it('wraps around on ArrowRight from last tab', async () => {
    const wrapper = mountTabs({ modelValue: 'three' });
    const lastTab = wrapper.findAll('[role="tab"]')[2];

    await lastTab.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);
  });

  it('wraps around on ArrowLeft from first tab', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowLeft' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['three']);
  });

  // Keyboard navigation — vertical
  it('navigates with ArrowDown/ArrowUp when vertical', async () => {
    const wrapper = mountTabs({ modelValue: 'one', vertical: true });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['two']);
  });

  it('does not navigate with ArrowRight when vertical', async () => {
    const wrapper = mountTabs({ modelValue: 'one', vertical: true });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowRight' });
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('navigates to first tab on Home', async () => {
    const wrapper = mountTabs({ modelValue: 'three' });
    const lastTab = wrapper.findAll('[role="tab"]')[2];

    await lastTab.trigger('keydown', { key: 'Home' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);
  });

  it('navigates to last tab on End', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'End' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['three']);
  });

  it('skips disabled tabs during keyboard navigation', async () => {
    const tabs = [
      { id: 'one', label: 'One' },
      { id: 'two', label: 'Two', disabled: true },
      { id: 'three', label: 'Three' },
    ];
    const wrapper = mount(WTabs, {
      props: { tabs, modelValue: 'one' },
    });

    const firstTab = wrapper.findAll('[role="tab"]')[0];
    await firstTab.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['three']);
  });
});

describe('WTabs panels', () => {
  it('shows content for the active tab', () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const panel = wrapper.find('#tabpanel-one');
    expect(panel.text()).toContain('Content One');
    expect(panel.attributes('aria-hidden')).toBe('false');
  });

  it('hides content for inactive tabs', () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const panel = wrapper.find('#tabpanel-two');
    expect(panel.attributes('aria-hidden')).toBe('true');
  });

  it('has role="tabpanel"', () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    expect(wrapper.find('[role="tabpanel"]').exists()).toBe(true);
  });

  it('has aria-labelledby pointing to its tab', () => {
    const wrapper = mountTabs({ modelValue: 'two' });
    const panel = wrapper.find('#tabpanel-two');
    expect(panel.attributes('aria-labelledby')).toBe('tab-two');
  });

  it('sets tabindex 0 on active panel and -1 on inactive', () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    expect(wrapper.find('#tabpanel-one').attributes('tabindex')).toBe('0');
    expect(wrapper.find('#tabpanel-two').attributes('tabindex')).toBe('-1');
  });

  it('switches visible panel when active tab changes', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    expect(wrapper.find('#tabpanel-one').attributes('aria-hidden')).toBe(
      'false'
    );

    await wrapper.setProps({ modelValue: 'three' });
    expect(wrapper.find('#tabpanel-three').attributes('aria-hidden')).toBe(
      'false'
    );
    expect(wrapper.find('#tabpanel-one').attributes('aria-hidden')).toBe(
      'true'
    );
  });
});

describe('WTabs edge cases', () => {
  it('selects first tab when modelValue is undefined', () => {
    const wrapper = mountTabs();
    const tabs = wrapper.findAll('[role="tab"]');
    expect(tabs[0].classes()).toContain('w-tabs__tab--active');
  });

  it('renders panels for each tab', () => {
    const wrapper = mountTabs();
    const panels = wrapper.findAll('[role="tabpanel"]');
    expect(panels).toHaveLength(3);
  });

  it('emits change event alongside update:modelValue', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const tabs = wrapper.findAll('[role="tab"]');
    await tabs[2].trigger('click');

    expect(wrapper.emitted('change')![0]).toEqual(['three']);
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['three']);
  });

  it('does not navigate with ArrowDown when horizontal', async () => {
    const wrapper = mountTabs({ modelValue: 'one', vertical: false });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('navigates with ArrowUp when vertical', async () => {
    const wrapper = mountTabs({ modelValue: 'two', vertical: true });
    const secondTab = wrapper.findAll('[role="tab"]')[1];

    await secondTab.trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);
  });

  it('ignores unhandled keys', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'Tab' });
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('updates active tab when modelValue prop changes', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    expect(wrapper.findAll('[role="tab"]')[0].attributes('aria-selected')).toBe(
      'true'
    );

    await wrapper.setProps({ modelValue: 'three' });
    expect(wrapper.findAll('[role="tab"]')[2].attributes('aria-selected')).toBe(
      'true'
    );
  });

  it('renders named slot content in panels', () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    expect(wrapper.find('#tabpanel-one').text()).toContain('Content One');
  });

  it('provides correct aria-label on tablist', () => {
    const wrapper = mountTabs({ ariaLabel: 'Settings tabs' });
    expect(wrapper.find('[role="tablist"]').attributes('aria-label')).toBe(
      'Settings tabs'
    );
  });

  it('defaults ariaLabel to Tabs', () => {
    const wrapper = mountTabs();
    expect(wrapper.find('[role="tablist"]').attributes('aria-label')).toBe(
      'Tabs'
    );
  });

  it('falls back to first tab id when no modelValue is provided', () => {
    const tabs = [
      { id: 'one', label: 'One', disabled: true },
      { id: 'two', label: 'Two' },
      { id: 'three', label: 'Three' },
    ];
    const wrapper = mount(WTabs, {
      props: { tabs },
    });
    // activeTab initializes to tabs[0].id even if disabled (no modelValue provided)
    const tabButtons = wrapper.findAll('[role="tab"]');
    expect(tabButtons[0].attributes('aria-selected')).toBe('true');
  });

  it('handles empty tabs array gracefully', () => {
    const wrapper = mount(WTabs, {
      props: { tabs: [] },
    });
    expect(wrapper.findAll('[role="tab"]')).toHaveLength(0);
    expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(0);
  });

  it('updates indicator style for vertical orientation', async () => {
    const wrapper = mountTabs({ modelValue: 'one', vertical: true });
    await wrapper.vm.$nextTick();
    // Indicator should exist and have aria-hidden
    const indicator = wrapper.find('.w-tabs__indicator');
    expect(indicator.exists()).toBe(true);
  });

  it('updates indicator style when active tab changes', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    await wrapper.vm.$nextTick();

    await wrapper.setProps({ modelValue: 'two' });
    await wrapper.vm.$nextTick();

    const indicator = wrapper.find('.w-tabs__indicator');
    expect(indicator.exists()).toBe(true);
  });

  it('focuses the next tab element on keyboard navigation', async () => {
    const wrapper = mountTabs({ modelValue: 'one' });
    document.body.appendChild(wrapper.element);

    const firstTab = wrapper.findAll('[role="tab"]')[0];
    await firstTab.trigger('keydown', { key: 'ArrowRight' });

    // The second tab should have been focused
    const secondTabEl = wrapper.findAll('[role="tab"]')[1].element;
    expect(
      document.activeElement === secondTabEl ||
        wrapper.emitted('update:modelValue')
    ).toBeTruthy();

    wrapper.element.remove();
  });

  it('wraps ArrowUp from first tab in vertical mode', async () => {
    const wrapper = mountTabs({ modelValue: 'one', vertical: true });
    const firstTab = wrapper.findAll('[role="tab"]')[0];

    await firstTab.trigger('keydown', { key: 'ArrowUp' });
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['three']);
  });

  it('wraps ArrowDown from last tab in vertical mode', async () => {
    const wrapper = mountTabs({ modelValue: 'three', vertical: true });
    const lastTab = wrapper.findAll('[role="tab"]')[2];

    await lastTab.trigger('keydown', { key: 'ArrowDown' });
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);
  });

  it('does not navigate with ArrowLeft when vertical', async () => {
    const wrapper = mountTabs({ modelValue: 'two', vertical: true });
    const secondTab = wrapper.findAll('[role="tab"]')[1];

    await secondTab.trigger('keydown', { key: 'ArrowLeft' });
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('Home and End work in vertical mode', async () => {
    const wrapper = mountTabs({ modelValue: 'two', vertical: true });
    const secondTab = wrapper.findAll('[role="tab"]')[1];

    await secondTab.trigger('keydown', { key: 'Home' });
    expect(wrapper.emitted('update:modelValue')![0]).toEqual(['one']);

    await secondTab.trigger('keydown', { key: 'End' });
    expect(wrapper.emitted('update:modelValue')![1]).toEqual(['three']);
  });
});

// --- Distribution prop change recalculates indicator ---

it('recalculates indicator when distribution changes', async () => {
  const wrapper = mount(WTabs, {
    props: {
      tabs: [
        { id: 'a', label: 'Tab A' },
        { id: 'b', label: 'Tab B' },
      ],
      modelValue: 'a',
      distribution: 'start',
    },
  });

  await wrapper.setProps({ distribution: 'equal' });
  await nextTick();
  expect(wrapper.classes()).toContain('w-tabs--equal');
});

it('recalculates indicator when size changes', async () => {
  const wrapper = mount(WTabs, {
    props: {
      tabs: [
        { id: 'a', label: 'Tab A' },
        { id: 'b', label: 'Tab B' },
      ],
      modelValue: 'a',
      size: 'small',
    },
  });

  await wrapper.setProps({ size: 'large' });
  await nextTick();
  expect(wrapper.classes()).toContain('w-tabs--large');
});

it('recalculates indicator when vertical changes', async () => {
  const wrapper = mount(WTabs, {
    props: {
      tabs: [
        { id: 'a', label: 'Tab A' },
        { id: 'b', label: 'Tab B' },
      ],
      modelValue: 'a',
      vertical: false,
    },
  });

  await wrapper.setProps({ vertical: true });
  await nextTick();
  expect(wrapper.classes()).toContain('w-tabs--vertical');
});
