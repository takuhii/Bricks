import { mount } from '@vue/test-utils';
import WOrderedList from './WOrderedList.vue';

describe('WOrderedList', () => {
  const defaultItems = ['First item', 'Second item', 'Third item'];

  it('renders as an ordered list element', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems },
    });

    expect(wrapper.find('ol').exists()).toBe(true);
  });

  it('renders all provided items', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems },
    });

    const listItems = wrapper.findAll('li');
    expect(listItems).toHaveLength(3);
    expect(listItems[0].text()).toBe('First item');
    expect(listItems[1].text()).toBe('Second item');
    expect(listItems[2].text()).toBe('Third item');
  });

  it('applies correct size class', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems, size: 'large' },
    });

    expect(wrapper.find('ol').classes()).toContain('ordered-list--large');
  });

  it('applies correct variant class', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems, variant: 'compact' },
    });

    expect(wrapper.find('ol').classes()).toContain('ordered-list--compact');
  });

  it('uses default props when not provided', () => {
    const wrapper = mount(WOrderedList);

    expect(wrapper.find('ol').classes()).toContain('ordered-list--default');
    expect(wrapper.find('ol').classes()).toContain('ordered-list--medium');
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('supports all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WOrderedList, {
        props: { items: defaultItems, size },
      });
      expect(wrapper.find('ol').classes()).toContain(`ordered-list--${size}`);
    }
  });

  it('supports all variant options', () => {
    const variants = ['default', 'compact', 'comfortable'] as const;

    for (const variant of variants) {
      const wrapper = mount(WOrderedList, {
        props: { items: defaultItems, variant },
      });
      expect(wrapper.find('ol').classes()).toContain(
        `ordered-list--${variant}`
      );
    }
  });

  it('renders custom content via item slot', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: ['Item 1', 'Item 2'] },
      slots: {
        item: '<strong>Custom: {{ item }}</strong>',
      },
    });

    const listItems = wrapper.findAll('li');
    expect(listItems[0].html()).toContain('<strong>Custom: Item 1</strong>');
    expect(listItems[1].html()).toContain('<strong>Custom: Item 2</strong>');
  });

  it('provides correct slot props', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: ['Test Item'] },
      slots: {
        item: `
          <div>
            <span class="item-content">{{ item }}</span>
            <span class="item-index">{{ index }}</span>
          </div>
        `,
      },
    });

    expect(wrapper.find('.item-content').text()).toBe('Test Item');
    expect(wrapper.find('.item-index').text()).toBe('0');
  });

  it('handles empty items array', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: [] },
    });

    expect(wrapper.find('ol').exists()).toBe(true);
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('handles numeric items', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: [1, 2, 3] },
    });

    const listItems = wrapper.findAll('li');
    expect(listItems[0].text()).toBe('1');
    expect(listItems[1].text()).toBe('2');
    expect(listItems[2].text()).toBe('3');
  });

  it('has proper CSS classes structure', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems },
    });

    expect(wrapper.find('ol').classes()).toContain('ordered-list');
    expect(wrapper.find('li').classes()).toContain('ordered-list__item');
  });

  it('maintains semantic HTML structure', () => {
    const wrapper = mount(WOrderedList, {
      props: { items: defaultItems },
    });

    const ol = wrapper.find('ol');
    const lis = wrapper.findAll('li');

    expect(ol.element.tagName).toBe('OL');
    lis.forEach((li) => {
      expect(li.element.tagName).toBe('LI');
    });
  });
});
