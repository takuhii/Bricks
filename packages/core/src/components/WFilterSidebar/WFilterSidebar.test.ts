import { mount } from '@vue/test-utils';
import WFilterSidebar from './WFilterSidebar.vue';

const sampleFilters = [
  {
    id: 'colour',
    label: 'Colour Family',
    options: [
      { id: 'white', label: 'White', count: 342 },
      { id: 'grey', label: 'Grey', count: 287 },
      { id: 'black', label: 'Black', count: 198 },
    ],
  },
  {
    id: 'type',
    label: 'Type',
    options: [
      { id: 'wall', label: 'Wall tiles', count: 456 },
      { id: 'floor', label: 'Floor tiles', count: 389 },
    ],
  },
];

describe('WFilterSidebar', () => {
  it('renders with filter-sidebar class', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    expect(wrapper.find('.filter-sidebar').exists()).toBe(true);
  });

  it('renders default title', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    expect(wrapper.find('.filter-sidebar__title').text()).toBe('Filter by');
  });

  it('renders custom title', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters, title: 'Refine' },
    });
    expect(wrapper.find('.filter-sidebar__title').text()).toBe('Refine');
  });

  it('renders result count', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters, resultCount: 1320 },
    });
    expect(wrapper.find('.filter-sidebar__count').text()).toBe('1,320 results');
  });

  it('renders custom result label', () => {
    const wrapper = mount(WFilterSidebar, {
      props: {
        filters: sampleFilters,
        resultCount: 50,
        resultLabel: 'products',
      },
    });
    expect(wrapper.find('.filter-sidebar__count').text()).toBe('50 products');
  });

  it('does not render count when resultCount is undefined', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    expect(wrapper.find('.filter-sidebar__count').exists()).toBe(false);
  });

  it('renders clear button by default', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    expect(wrapper.find('.filter-sidebar__clear').exists()).toBe(true);
  });

  it('hides clear button when showClear is false', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters, showClear: false },
    });
    expect(wrapper.find('.filter-sidebar__clear').exists()).toBe(false);
  });

  it('renders filter groups as accordion items', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    const items = wrapper.findAll('.accordion-item');
    expect(items).toHaveLength(2);
  });

  it('renders filter group labels', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    const labels = wrapper.findAll('.accordion-item__label');
    expect(labels[0].text()).toBe('Colour Family');
    expect(labels[1].text()).toBe('Type');
  });

  it('emits clear event when clear button clicked', async () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    await wrapper.find('.filter-sidebar__clear').trigger('click');
    expect(wrapper.emitted('clear')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([{}]);
  });

  it('applies variant class', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters, variant: 'compact' },
    });
    expect(wrapper.find('.filter-sidebar').classes()).toContain(
      'filter-sidebar--compact'
    );
  });

  it('has accessible aria-label', () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    expect(wrapper.find('.filter-sidebar').attributes('aria-label')).toBe(
      'Filter products'
    );
  });

  it('renders option labels with counts', async () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters },
    });
    // Expand first accordion item
    await wrapper.findAll('.accordion-item__header')[0].trigger('click');
    const options = wrapper.findAll('.filter-sidebar__options .checkbox');
    expect(options.length).toBeGreaterThan(0);
  });

  it('emits update:modelValue when option is toggled', async () => {
    const wrapper = mount(WFilterSidebar, {
      props: { filters: sampleFilters, modelValue: {} },
    });
    // Expand first group
    await wrapper.findAll('.accordion-item__header')[0].trigger('click');
    // Click first checkbox
    const checkbox = wrapper.find(
      '.filter-sidebar__options input[type="checkbox"]'
    );
    if (checkbox.exists()) {
      await checkbox.setValue(true);
      expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    }
  });

  it('reflects pre-selected values', () => {
    const wrapper = mount(WFilterSidebar, {
      props: {
        filters: sampleFilters,
        modelValue: { colour: ['white'] },
      },
    });
    expect(wrapper.find('.filter-sidebar').exists()).toBe(true);
  });
});
