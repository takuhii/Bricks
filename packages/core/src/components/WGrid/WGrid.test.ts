import { mount } from '@vue/test-utils';
import WGrid from './WGrid.vue';

describe('WGrid', () => {
  it('renders as div element with grid class', () => {
    const wrapper = mount(WGrid);

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('grid');
  });

  it('applies default variant class', () => {
    const wrapper = mount(WGrid);

    expect(wrapper.classes()).toContain('grid--default');
  });

  it('applies custom variant class', () => {
    const wrapper = mount(WGrid, {
      props: { variant: 'compact' },
    });

    expect(wrapper.classes()).toContain('grid--compact');
  });

  it('applies column class for numeric columns', () => {
    const wrapper = mount(WGrid, {
      props: { columns: 3 },
    });

    expect(wrapper.classes()).toContain('grid--cols-3');
  });

  it('sets grid-template-columns style for numeric columns', () => {
    const wrapper = mount(WGrid, {
      props: { columns: 4 },
    });

    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(4, 1fr)');
  });

  it('sets gap style from gap prop', () => {
    const wrapper = mount(WGrid, {
      props: { gap: '2rem' },
    });

    expect(wrapper.element.style.gap).toBe('2rem');
  });

  it('converts numeric gap to pixels', () => {
    const wrapper = mount(WGrid, {
      props: { gap: 16 },
    });

    expect(wrapper.element.style.gap).toBe('16px');
  });

  it('sets separate row and column gaps', () => {
    const wrapper = mount(WGrid, {
      props: {
        rowGap: '1rem',
        columnGap: '2rem',
      },
    });

    expect(wrapper.element.style.rowGap).toBe('1rem');
    expect(wrapper.element.style.columnGap).toBe('2rem');
  });

  it('handles responsive columns object with xs value', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: { xs: 1, sm: 2, md: 3 },
      },
    });

    // Should set base columns from xs
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(1, 1fr)');
  });

  it('renders slot content', () => {
    const wrapper = mount(WGrid, {
      slots: {
        default: '<div class="test-item">Grid Item</div>',
      },
    });

    expect(wrapper.find('.test-item').exists()).toBe(true);
    expect(wrapper.find('.test-item').text()).toBe('Grid Item');
  });

  it('supports all variant options', () => {
    const variants = ['default', 'compact', 'comfortable'] as const;

    for (const variant of variants) {
      const wrapper = mount(WGrid, {
        props: { variant },
      });

      expect(wrapper.classes()).toContain(`grid--${variant}`);
    }
  });

  it('combines multiple props correctly', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: 2,
        variant: 'comfortable',
        gap: '1.5rem',
        rowGap: '1rem',
        columnGap: '2rem',
      },
    });

    expect(wrapper.classes()).toContain('grid');
    expect(wrapper.classes()).toContain('grid--comfortable');
    expect(wrapper.classes()).toContain('grid--cols-2');
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(2, 1fr)');
    expect(wrapper.element.style.gap).toBe('1.5rem');
    expect(wrapper.element.style.rowGap).toBe('1rem');
    expect(wrapper.element.style.columnGap).toBe('2rem');
  });

  it('works with default props', () => {
    const wrapper = mount(WGrid);

    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('grid');
    expect(wrapper.classes()).toContain('grid--default');
    expect(wrapper.classes()).toContain('grid--cols-1');
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(1, 1fr)');
    expect(wrapper.element.style.gap).toBe('1rem');
  });

  it('handles different column numbers', () => {
    const columnCounts = [1, 2, 3, 4, 5, 6, 12];

    for (const columns of columnCounts) {
      const wrapper = mount(WGrid, {
        props: { columns },
      });

      expect(wrapper.classes()).toContain(`grid--cols-${columns}`);
      expect(wrapper.element.style.gridTemplateColumns).toBe(
        `repeat(${columns}, 1fr)`
      );
    }
  });

  it('handles responsive columns without xs value', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: { sm: 2, md: 3 },
      },
    });

    // Should fallback to first available value (sm: 2)
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(2, 1fr)');
  });

  it('handles empty responsive columns object', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: {},
      },
    });

    // Should fallback to default (1)
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(1, 1fr)');
  });

  it('prioritizes xs value in responsive object', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: { xs: 1, sm: 2, md: 3, lg: 4 },
      },
    });

    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(1, 1fr)');
  });

  it('falls back through responsive values correctly', () => {
    const wrapper = mount(WGrid, {
      props: {
        columns: { md: 3, lg: 4 },
      },
    });

    // Should use md value as first available
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
  });

  it('converts numeric gaps to pixels', () => {
    const wrapper = mount(WGrid, {
      props: {
        gap: 16,
        rowGap: 8,
        columnGap: 24,
      },
    });

    expect(wrapper.element.style.gap).toBe('16px');
    expect(wrapper.element.style.rowGap).toBe('8px');
    expect(wrapper.element.style.columnGap).toBe('24px');
  });
});
