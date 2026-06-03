import { mount } from '@vue/test-utils';
import WGridLayout from './WGridLayout.vue';

describe('WGridLayout', () => {
  it('renders as div element with grid-layout class', () => {
    const wrapper = mount(WGridLayout);
    expect(wrapper.element.tagName).toBe('DIV');
    expect(wrapper.classes()).toContain('grid-layout');
  });

  it('applies default variant class', () => {
    const wrapper = mount(WGridLayout);
    expect(wrapper.classes()).toContain('grid-layout--default');
  });

  it('applies custom variant class', () => {
    const wrapper = mount(WGridLayout, {
      props: { variant: 'compact' },
    });
    expect(wrapper.classes()).toContain('grid-layout--compact');
  });

  it('sets grid-template-columns style from columns prop', () => {
    const wrapper = mount(WGridLayout, {
      props: { columns: 'repeat(3, 1fr)' },
    });
    expect(wrapper.element.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
  });

  it('handles string columns', () => {
    const wrapper = mount(WGridLayout, {
      props: { columns: '1fr 2fr 1fr' },
    });
    expect(wrapper.element.style.gridTemplateColumns).toBe('1fr 2fr 1fr');
  });

  it('sets grid-template-rows style', () => {
    const wrapper = mount(WGridLayout, {
      props: { rows: 'auto 1fr auto' },
    });
    expect(wrapper.element.style.gridTemplateRows).toBe('auto 1fr auto');
  });

  it('sets grid-template-areas from areas prop', () => {
    const wrapper = mount(WGridLayout, {
      props: {
        areas: ['header header', 'sidebar main', 'footer footer'],
      },
    });
    expect(wrapper.element.style.gridTemplateAreas).toBe(
      '"header header" "sidebar main" "footer footer"'
    );
  });

  it('applies auto-fit with minColumnWidth', () => {
    const wrapper = mount(WGridLayout, {
      props: { autoFit: true, minColumnWidth: '200px' },
    });
    expect(wrapper.classes()).toContain('grid-layout--auto-fit');
    expect(wrapper.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fit, minmax(200px, 1fr))'
    );
  });

  it('applies auto-fill with minColumnWidth', () => {
    const wrapper = mount(WGridLayout, {
      props: { autoFill: true, minColumnWidth: '150px' },
    });
    expect(wrapper.classes()).toContain('grid-layout--auto-fill');
    expect(wrapper.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fill, minmax(150px, 1fr))'
    );
  });

  it('applies auto-fit with maxColumnWidth', () => {
    const wrapper = mount(WGridLayout, {
      props: {
        autoFit: true,
        minColumnWidth: '200px',
        maxColumnWidth: '400px',
      },
    });
    expect(wrapper.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fit, minmax(200px, 400px))'
    );
  });

  it('sets gap as number (px)', () => {
    const wrapper = mount(WGridLayout, { props: { gap: 16 } });
    expect(wrapper.element.style.gap).toBe('16px');
  });

  it('sets gap as string', () => {
    const wrapper = mount(WGridLayout, { props: { gap: '2rem' } });
    expect(wrapper.element.style.gap).toBe('2rem');
  });

  it('sets columnGap and rowGap separately', () => {
    const wrapper = mount(WGridLayout, {
      props: { columnGap: '2rem', rowGap: 10 },
    });
    expect(wrapper.element.style.columnGap).toBe('2rem');
    expect(wrapper.element.style.rowGap).toBe('10px');
  });

  it('applies alignment styles', () => {
    const wrapper = mount(WGridLayout, {
      props: {
        justifyItems: 'center',
        alignItems: 'end',
        justifyContent: 'space-between',
        alignContent: 'space-around',
      },
    });
    expect(wrapper.element.style.justifyItems).toBe('center');
    expect(wrapper.element.style.alignItems).toBe('end');
    expect(wrapper.element.style.justifyContent).toBe('space-between');
    expect(wrapper.element.style.alignContent).toBe('space-around');
  });

  it('applies dense grid auto flow', () => {
    const wrapper = mount(WGridLayout, { props: { dense: true } });
    expect(wrapper.element.style.gridAutoFlow).toBe('dense');
  });

  it('applies comfortable variant', () => {
    const wrapper = mount(WGridLayout, { props: { variant: 'comfortable' } });
    expect(wrapper.classes()).toContain('grid-layout--comfortable');
  });

  it('renders slot content', () => {
    const wrapper = mount(WGridLayout, {
      slots: { default: '<div class="child">Item</div>' },
    });
    expect(wrapper.find('.child').exists()).toBe(true);
  });

  it('uses default columns when no columns prop', () => {
    const wrapper = mount(WGridLayout);
    expect(wrapper.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fit, minmax(250px, 1fr))'
    );
  });

  it('uses default gap of 1rem', () => {
    const wrapper = mount(WGridLayout);
    expect(wrapper.element.style.gap).toBe('1rem');
  });

  it('uses default alignment stretch', () => {
    const wrapper = mount(WGridLayout);
    expect(wrapper.element.style.justifyItems).toBe('stretch');
    expect(wrapper.element.style.alignItems).toBe('stretch');
  });

  it('does not set gridAutoFlow when dense is false', () => {
    const wrapper = mount(WGridLayout, { props: { dense: false } });
    expect(wrapper.element.style.gridAutoFlow).toBe('');
  });

  it('does not set gridTemplateAreas when areas is empty', () => {
    const wrapper = mount(WGridLayout, { props: { areas: [] } });
    expect(wrapper.element.style.gridTemplateAreas).toBe('');
  });

  it('falls back to columns prop when autoFit is true but no minColumnWidth', () => {
    const wrapper = mount(WGridLayout, {
      props: { autoFit: true, columns: '1fr 2fr' },
    });
    expect(wrapper.element.style.gridTemplateColumns).toBe('1fr 2fr');
  });
});
