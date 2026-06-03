import { mount } from '@vue/test-utils';
import WAccordionGroup from './WAccordionGroup.vue';
import WAccordionItem from '../WAccordionItem/WAccordionItem.vue';

describe('WAccordionGroup', () => {
  it('renders accordion items', () => {
    const wrapper = mount(WAccordionGroup, {
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    expect(wrapper.findAllComponents(WAccordionItem)).toHaveLength(2);
  });

  it('applies variant class', () => {
    const wrapper = mount(WAccordionGroup, {
      props: { variant: 'bordered' },
    });

    expect(wrapper.classes()).toContain('accordion-group--bordered');
  });

  it('handles multiple mode by default', async () => {
    const wrapper = mount(WAccordionGroup, {
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const items = wrapper.findAllComponents(WAccordionItem);

    // Click first item
    await items[0].find('button').trigger('click');
    // Click second item
    await items[1].find('button').trigger('click');

    // Both should be expanded in multiple mode
    expect(items[0].vm.isItemExpanded).toBe(true);
    expect(items[1].vm.isItemExpanded).toBe(true);
  });

  it('handles single mode correctly', async () => {
    const wrapper = mount(WAccordionGroup, {
      props: { mode: 'single' },
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const items = wrapper.findAllComponents(WAccordionItem);

    // Click first item
    await items[0].find('button').trigger('click');
    expect(items[0].vm.isItemExpanded).toBe(true);

    // Click second item
    await items[1].find('button').trigger('click');

    // Only second should be expanded in single mode
    expect(items[0].vm.isItemExpanded).toBe(false);
    expect(items[1].vm.isItemExpanded).toBe(true);
  });

  it('handles toggle mode correctly', async () => {
    const wrapper = mount(WAccordionGroup, {
      props: { mode: 'toggle' },
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const item = wrapper.findComponent(WAccordionItem);
    const button = item.find('button');

    // Click to expand
    await button.trigger('click');
    expect(item.vm.isItemExpanded).toBe(true);

    // Click again to collapse
    await button.trigger('click');
    expect(item.vm.isItemExpanded).toBe(false);
  });

  it('emits change event when items are toggled', async () => {
    const wrapper = mount(WAccordionGroup, {
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const item = wrapper.findComponent(WAccordionItem);
    await item.find('button').trigger('click');

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0]).toEqual([['test1']]);
  });

  it('supports controlled mode with expanded prop', () => {
    const wrapper = mount(WAccordionGroup, {
      props: { expanded: ['test1'] },
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const items = wrapper.findAllComponents(WAccordionItem);

    expect(items[0].vm.isItemExpanded).toBe(true);
    expect(items[1].vm.isItemExpanded).toBe(false);
  });

  it('collapses an item in multiple mode', async () => {
    const wrapper = mount(WAccordionGroup, {
      props: { mode: 'multiple', expanded: ['test1'] },
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const items = wrapper.findAllComponents(WAccordionItem);
    expect(items[0].vm.isItemExpanded).toBe(true);

    // Click first item again to collapse it
    await items[0].find('button').trigger('click');
    expect(items[0].vm.isItemExpanded).toBe(false);
    expect(wrapper.emitted('change')![0]).toEqual([[]]);
  });

  it('updates when expanded prop changes externally', async () => {
    const wrapper = mount(WAccordionGroup, {
      props: { expanded: ['test1'] },
      slots: {
        default: `
          <WAccordionItem label="Test 1" id="test1">Content 1</WAccordionItem>
          <WAccordionItem label="Test 2" id="test2">Content 2</WAccordionItem>
        `,
      },
      global: {
        components: { WAccordionItem },
      },
    });

    const items = wrapper.findAllComponents(WAccordionItem);
    expect(items[0].vm.isItemExpanded).toBe(true);
    expect(items[1].vm.isItemExpanded).toBe(false);

    await wrapper.setProps({ expanded: ['test2'] });

    expect(items[0].vm.isItemExpanded).toBe(false);
    expect(items[1].vm.isItemExpanded).toBe(true);
  });

  it('applies all variant classes', () => {
    const variants = ['default', 'bordered', 'filled'] as const;
    for (const variant of variants) {
      const wrapper = mount(WAccordionGroup, { props: { variant } });
      expect(wrapper.classes()).toContain(`accordion-group--${variant}`);
    }
  });
});
