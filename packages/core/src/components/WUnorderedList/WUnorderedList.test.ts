import { mount } from '@vue/test-utils';
import WUnorderedList from './WUnorderedList.vue';

describe('WUnorderedList', () => {
  const defaultItems = ['First item', 'Second item', 'Third item'];

  it('renders as an unordered list element', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems },
    });

    expect(wrapper.find('ul').exists()).toBe(true);
  });

  it('renders all provided items', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems },
    });

    const listItems = wrapper.findAll('li');
    expect(listItems).toHaveLength(3);
    expect(listItems[0].text()).toBe('First item');
    expect(listItems[1].text()).toBe('Second item');
    expect(listItems[2].text()).toBe('Third item');
  });

  it('applies correct size class', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems, size: 'large' },
    });

    expect(wrapper.find('ul').classes()).toContain('unordered-list--large');
  });

  it('applies correct variant class', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems, variant: 'compact' },
    });

    expect(wrapper.find('ul').classes()).toContain('unordered-list--compact');
  });

  it('uses default props when not provided', () => {
    const wrapper = mount(WUnorderedList);

    expect(wrapper.find('ul').classes()).toContain('unordered-list--default');
    expect(wrapper.find('ul').classes()).toContain('unordered-list--medium');
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('supports all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WUnorderedList, {
        props: { items: defaultItems, size },
      });
      expect(wrapper.find('ul').classes()).toContain(`unordered-list--${size}`);
    }
  });

  it('supports all variant options', () => {
    const variants = ['default', 'compact', 'comfortable'] as const;

    for (const variant of variants) {
      const wrapper = mount(WUnorderedList, {
        props: { items: defaultItems, variant },
      });
      expect(wrapper.find('ul').classes()).toContain(
        `unordered-list--${variant}`
      );
    }
  });

  it('renders custom content via item slot', () => {
    const wrapper = mount(WUnorderedList, {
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
    const wrapper = mount(WUnorderedList, {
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
    const wrapper = mount(WUnorderedList, {
      props: { items: [] },
    });

    expect(wrapper.find('ul').exists()).toBe(true);
    expect(wrapper.findAll('li')).toHaveLength(0);
  });

  it('handles numeric items', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: [1, 2, 3] },
    });

    const listItems = wrapper.findAll('li');
    expect(listItems[0].text()).toBe('1');
    expect(listItems[1].text()).toBe('2');
    expect(listItems[2].text()).toBe('3');
  });

  it('has proper CSS classes structure', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems },
    });

    expect(wrapper.find('ul').classes()).toContain('unordered-list');
    expect(wrapper.find('li').classes()).toContain('unordered-list__item');
  });

  it('maintains semantic HTML structure', () => {
    const wrapper = mount(WUnorderedList, {
      props: { items: defaultItems },
    });

    const ul = wrapper.find('ul');
    const lis = wrapper.findAll('li');

    expect(ul.element.tagName).toBe('UL');
    lis.forEach((li) => {
      expect(li.element.tagName).toBe('LI');
    });
  });
});
