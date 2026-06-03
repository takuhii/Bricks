import { mount } from '@vue/test-utils';
import WGridItem from './WGridItem.vue';

describe('WGridItem', () => {
  it('renders as div element with grid-item class', () => {
    const wrapper = mount(WGridItem);

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('grid-item');
  });

  it('sets grid-column style from column prop', () => {
    const wrapper = mount(WGridItem, {
      props: { column: '1 / 3' },
    });

    expect(wrapper.element.style.gridColumn).toBe('1 / 3');
  });

  it('sets grid-row style from row prop', () => {
    const wrapper = mount(WGridItem, {
      props: { row: '2 / 4' },
    });

    expect(wrapper.element.style.gridRow).toBe('2 / 4');
  });

  it('sets grid-column-start and grid-column-end separately', () => {
    const wrapper = mount(WGridItem, {
      props: {
        columnStart: '2',
        columnEnd: '5',
      },
    });

    expect(wrapper.element.style.gridColumnStart).toBe('2');
    expect(wrapper.element.style.gridColumnEnd).toBe('5');
  });

  it('sets grid-row-start and grid-row-end separately', () => {
    const wrapper = mount(WGridItem, {
      props: {
        rowStart: '1',
        rowEnd: '3',
      },
    });

    expect(wrapper.element.style.gridRowStart).toBe('1');
    expect(wrapper.element.style.gridRowEnd).toBe('3');
  });

  it('sets grid-area from area prop', () => {
    const wrapper = mount(WGridItem, {
      props: { area: 'header' },
    });

    expect(wrapper.element.style.gridArea).toBe('header');
  });

  it('sets justify-self and align-self', () => {
    const wrapper = mount(WGridItem, {
      props: {
        justifySelf: 'center',
        alignSelf: 'end',
      },
    });

    expect(wrapper.element.style.justifySelf).toBe('center');
    expect(wrapper.element.style.alignSelf).toBe('end');
  });

  it('sets order from order prop', () => {
    const wrapper = mount(WGridItem, {
      props: { order: 3 },
    });

    expect(wrapper.element.style.order).toBe('3');
  });

  it('renders slot content', () => {
    const wrapper = mount(WGridItem, {
      slots: {
        default: '<span class="test-content">Item Content</span>',
      },
    });

    expect(wrapper.find('.test-content').exists()).toBe(true);
    expect(wrapper.find('.test-content').text()).toBe('Item Content');
  });

  it('handles numeric values for props', () => {
    const wrapper = mount(WGridItem, {
      props: {
        column: 2,
        row: 1,
        order: 5,
      },
    });

    expect(wrapper.element.style.gridColumn).toBe('2');
    expect(wrapper.element.style.gridRow).toBe('1');
    expect(wrapper.element.style.order).toBe('5');
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WGridItem, {
      props: {
        column: 'span 2',
        row: '1 / 3',
        justifySelf: 'stretch',
        alignSelf: 'center',
        order: 1,
      },
    });

    expect(wrapper.classes()).toContain('grid-item');
    expect(wrapper.element.style.gridColumn).toBe('span 2');
    expect(wrapper.element.style.gridRow).toBe('1 / 3');
    expect(wrapper.element.style.justifySelf).toBe('stretch');
    expect(wrapper.element.style.alignSelf).toBe('center');
    expect(wrapper.element.style.order).toBe('1');
  });

  it('works without any props', () => {
    const wrapper = mount(WGridItem);

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('grid-item');
    // Should not have any inline styles when no props are provided
    expect(wrapper.element.style.length).toBe(0);
  });

  it('supports all alignment options', () => {
    const alignments = ['start', 'end', 'center', 'stretch'] as const;

    for (const alignment of alignments) {
      const wrapper = mount(WGridItem, {
        props: {
          justifySelf: alignment,
          alignSelf: alignment,
        },
      });

      expect(wrapper.element.style.justifySelf).toBe(alignment);
      expect(wrapper.element.style.alignSelf).toBe(alignment);
    }
  });

  it('handles responsive object for column prop', () => {
    const wrapper = mount(WGridItem, {
      props: { column: { xs: 1, sm: 2, md: 3 } },
    });
    expect(wrapper.element.style.gridColumn).toBe('1');
  });

  it('handles responsive object for row prop', () => {
    const wrapper = mount(WGridItem, {
      props: { row: { md: 2, lg: 4 } },
    });
    // Falls through xs (undefined), sm (undefined), then finds md=2
    expect(wrapper.element.style.gridRow).toBe('2');
  });

  it('falls back to auto for empty responsive object', () => {
    const wrapper = mount(WGridItem, {
      props: { column: {} },
    });
    expect(wrapper.element.style.gridColumn).toBe('auto');
  });
});
