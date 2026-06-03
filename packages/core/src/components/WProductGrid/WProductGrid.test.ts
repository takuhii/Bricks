import { mount } from '@vue/test-utils';
import WProductGrid from './WProductGrid.vue';

describe('WProductGrid', () => {
  it('renders as a section element', () => {
    const wrapper = mount(WProductGrid);
    expect(wrapper.element.tagName).toBe('SECTION');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WProductGrid);
    expect(wrapper.attributes('aria-label')).toBe('Product listing');
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WProductGrid, {
      props: { ariaLabel: 'Kitchen products' },
    });
    expect(wrapper.attributes('aria-label')).toBe('Kitchen products');
  });

  it('applies default variant class', () => {
    const wrapper = mount(WProductGrid);
    expect(wrapper.classes()).toContain('product-grid--default');
  });

  it('applies all variant options', () => {
    const variants = ['default', 'compact', 'comfortable'] as const;
    for (const variant of variants) {
      const wrapper = mount(WProductGrid, { props: { variant } });
      expect(wrapper.classes()).toContain(`product-grid--${variant}`);
    }
  });

  it('renders title when provided', () => {
    const wrapper = mount(WProductGrid, { props: { title: 'Paint' } });
    expect(wrapper.find('.product-grid__title').text()).toBe('Paint');
  });

  it('does not render header when no title or header slot', () => {
    const wrapper = mount(WProductGrid);
    expect(wrapper.find('.product-grid__header').exists()).toBe(false);
  });

  it('renders subtitle when provided', () => {
    const wrapper = mount(WProductGrid, {
      props: { title: 'Paint', subtitle: '42 results' },
    });
    expect(wrapper.find('.product-grid__subtitle').text()).toBe('42 results');
  });

  it('renders header slot', () => {
    const wrapper = mount(WProductGrid, {
      slots: { header: '<h2 class="custom-header">Custom</h2>' },
    });
    expect(wrapper.find('.custom-header').exists()).toBe(true);
  });

  it('renders toolbar slot', () => {
    const wrapper = mount(WProductGrid, {
      props: { title: 'Products' },
      slots: { toolbar: '<button class="sort-btn">Sort</button>' },
    });
    expect(wrapper.find('.sort-btn').exists()).toBe(true);
  });

  // Loading state
  it('shows skeleton loading state', () => {
    const wrapper = mount(WProductGrid, { props: { loading: true } });
    expect(wrapper.findAll('.product-grid__skeleton').length).toBe(8);
  });

  it('shows custom skeleton count', () => {
    const wrapper = mount(WProductGrid, {
      props: { loading: true, skeletonCount: 4 },
    });
    expect(wrapper.findAll('.product-grid__skeleton').length).toBe(4);
  });

  it('sets aria-busy when loading', () => {
    const wrapper = mount(WProductGrid, { props: { loading: true } });
    expect(wrapper.attributes('aria-busy')).toBe('true');
  });

  it('does not show slot content when loading', () => {
    const wrapper = mount(WProductGrid, {
      props: { loading: true },
      slots: { default: '<div class="product">Card</div>' },
    });
    expect(wrapper.find('.product').exists()).toBe(false);
  });

  // Empty state
  it('shows empty state when empty is true', () => {
    const wrapper = mount(WProductGrid, { props: { empty: true } });
    expect(wrapper.find('.product-grid__empty').exists()).toBe(true);
  });

  it('shows default empty text', () => {
    const wrapper = mount(WProductGrid, { props: { empty: true } });
    expect(wrapper.find('.product-grid__empty-text').text()).toBe(
      'No products found'
    );
  });

  it('shows custom empty text', () => {
    const wrapper = mount(WProductGrid, {
      props: { empty: true, emptyText: 'No results for "timber"' },
    });
    expect(wrapper.find('.product-grid__empty-text').text()).toBe(
      'No results for "timber"'
    );
  });

  it('renders empty slot override', () => {
    const wrapper = mount(WProductGrid, {
      props: { empty: true },
      slots: { empty: '<div class="custom-empty">Try again</div>' },
    });
    expect(wrapper.find('.custom-empty').exists()).toBe(true);
  });

  // Grid content
  it('renders slot content when not loading or empty', () => {
    const wrapper = mount(WProductGrid, {
      slots: { default: '<div class="product-card">Card</div>' },
    });
    expect(wrapper.find('.product-card').exists()).toBe(true);
  });

  it('renders footer slot', () => {
    const wrapper = mount(WProductGrid, {
      slots: { footer: '<button class="load-more">Load more</button>' },
    });
    expect(wrapper.find('.load-more').exists()).toBe(true);
  });

  // Grid styles
  it('applies auto-fill columns by default', () => {
    const wrapper = mount(WProductGrid);
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fill, minmax(260px, 1fr))'
    );
  });

  it('applies custom minColumnWidth', () => {
    const wrapper = mount(WProductGrid, {
      props: { minColumnWidth: '300px' },
    });
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gridTemplateColumns).toBe(
      'repeat(auto-fill, minmax(300px, 1fr))'
    );
  });

  it('applies numeric columns', () => {
    const wrapper = mount(WProductGrid, { props: { columns: 3 } });
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gridTemplateColumns).toBe('repeat(3, 1fr)');
  });

  it('applies string columns', () => {
    const wrapper = mount(WProductGrid, {
      props: { columns: '1fr 2fr 1fr' },
    });
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gridTemplateColumns).toBe('1fr 2fr 1fr');
  });

  it('applies custom gap', () => {
    const wrapper = mount(WProductGrid, { props: { gap: '2rem' } });
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gap).toBe('2rem');
  });

  it('applies variant-specific gap', () => {
    const wrapper = mount(WProductGrid, { props: { variant: 'compact' } });
    const grid = wrapper.find('.product-grid__grid');
    expect(grid.element.style.gap).toBe('12px');
  });
});
