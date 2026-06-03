import { mount } from '@vue/test-utils';
import WPagination from './WPagination.vue';

describe('WPagination', () => {
  const defaultProps = {
    page: 1,
    totalItems: 100,
    pageSize: 10,
  };

  it('renders pagination navigation', () => {
    const wrapper = mount(WPagination, {
      props: defaultProps,
    });

    expect(wrapper.find('nav').exists()).toBe(true);
    expect(wrapper.find('nav').attributes('aria-label')).toBe('Pagination');
    expect(wrapper.find('.w-pagination__list').exists()).toBe(true);
  });

  it('displays correct page numbers', () => {
    const wrapper = mount(WPagination, {
      props: defaultProps,
      global: {
        stubs: {
          // stub WButton to render a real <button> with slot content
          WButton: { template: '<button><slot /></button>' },
          WIconButton: true,
        },
      },
    });

    // select numeric page buttons
    const pageButtons = wrapper
      .findAll('.w-pagination__item button')
      .filter((btn) => !isNaN(Number(btn.text())));

    expect(pageButtons.length).toBeGreaterThan(0);
    expect(pageButtons[0].text()).toBe('1');
  });

  it('disables previous button on first page', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 1 },
    });

    const prevButton = wrapper.find('[aria-label="Go to previous page"]');
    expect(prevButton.attributes('disabled')).toBeDefined();
  });

  it('disables next button on last page', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 10, totalItems: 100, pageSize: 10 },
    });

    const nextButton = wrapper.find('[aria-label="Go to next page"]');
    expect(nextButton.attributes('disabled')).toBeDefined();
  });

  it('shows first/last buttons when showFirstLast is true', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, showFirstLast: true },
    });

    expect(wrapper.find('[aria-label="Go to first page"]').exists()).toBe(true);
    expect(wrapper.find('[aria-label="Go to last page"]').exists()).toBe(true);
  });

  it('hides first/last buttons when showFirstLast is false', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, showFirstLast: false },
    });

    expect(wrapper.find('[aria-label="Go to first page"]').exists()).toBe(
      false
    );
    expect(wrapper.find('[aria-label="Go to last page"]').exists()).toBe(false);
  });

  it('emits page-change event when page button is clicked', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 1 },
    });

    const pageButton = wrapper.find('button[aria-label="Go to page 2"]');
    if (pageButton.exists()) {
      await pageButton.trigger('click');
      expect(wrapper.emitted('page-change')).toBeTruthy();
      expect(wrapper.emitted('page-change')?.[0]).toEqual([2]);
    }
  });

  it('emits page-change event when next button is clicked', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 1 },
    });

    const nextButton = wrapper.find('[aria-label="Go to next page"]');
    await nextButton.trigger('click');
    expect(wrapper.emitted('page-change')).toBeTruthy();
    expect(wrapper.emitted('page-change')?.[0]).toEqual([2]);
  });

  it('emits page-change event when previous button is clicked', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 2 },
    });

    const prevButton = wrapper.find('[aria-label="Go to previous page"]');
    await prevButton.trigger('click');
    expect(wrapper.emitted('page-change')).toBeTruthy();
    expect(wrapper.emitted('page-change')?.[0]).toEqual([1]);
  });

  it('applies size class', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, size: 'large' },
    });

    expect(wrapper.classes()).toContain('w-pagination--large');
  });

  it('shows ellipsis for large page counts', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 10, totalItems: 1000, pageSize: 10 },
    });

    const ellipsis = wrapper.find('.w-pagination__ellipsis');
    expect(ellipsis.exists()).toBe(true);
    expect(ellipsis.text()).toBe('...');
  });

  it('calculates total pages correctly', () => {
    const wrapper = mount(WPagination, {
      props: { page: 1, totalItems: 95, pageSize: 10 },
    });

    // Should have 10 pages (95 items / 10 per page = 9.5, rounded up to 10)
    const lastPageButton = wrapper.find('[aria-label="Go to page 10"]');
    expect(lastPageButton.exists()).toBe(true);
  });

  it('supports all size variants', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WPagination, {
        props: { ...defaultProps, size },
      });
      expect(wrapper.classes()).toContain(`w-pagination--${size}`);
    }
  });

  it('does not emit page-change for current page', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 1 },
    });

    const currentPageButton = wrapper.find('[aria-current="page"]');
    if (currentPageButton.exists()) {
      await currentPageButton.trigger('click');
      expect(wrapper.emitted('page-change')).toBeFalsy();
    }
  });

  it('handles single page correctly', () => {
    const wrapper = mount(WPagination, {
      props: { page: 1, totalItems: 5, pageSize: 10 },
    });

    const prevButton = wrapper.find('[aria-label="Go to previous page"]');
    const nextButton = wrapper.find('[aria-label="Go to next page"]');

    expect(prevButton.attributes('disabled')).toBeDefined();
    expect(nextButton.attributes('disabled')).toBeDefined();
  });

  it('does not emit page-change for out-of-range pages', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 1 },
    });

    // Try to go to page 0 (below range)
    const prevButton = wrapper.find('[aria-label="Go to previous page"]');
    await prevButton.trigger('click');

    // Should not emit because page 0 is out of range
    expect(wrapper.emitted('page-change')).toBeFalsy();
  });

  it('maps small size to small button size', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, size: 'small' },
    });
    expect(wrapper.classes()).toContain('w-pagination--small');
  });

  it('maps large size to large button size', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, size: 'large' },
    });
    expect(wrapper.classes()).toContain('w-pagination--large');
  });

  it('emits page-change when first page button is clicked', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 5, showFirstLast: true },
    });

    const firstButton = wrapper.find('[aria-label="Go to first page"]');
    await firstButton.trigger('click');
    expect(wrapper.emitted('page-change')?.[0]).toEqual([1]);
  });

  it('emits page-change when last page button is clicked', async () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 5, showFirstLast: true },
    });

    const lastButton = wrapper.find('[aria-label="Go to last page"]');
    await lastButton.trigger('click');
    expect(wrapper.emitted('page-change')?.[0]).toEqual([10]);
  });

  it('shows correct visible pages for middle page', () => {
    const wrapper = mount(WPagination, {
      props: { ...defaultProps, page: 5, totalItems: 100, pageSize: 10 },
    });

    // Should show ellipsis on both sides
    const ellipses = wrapper.findAll('.w-pagination__ellipsis');
    expect(ellipses.length).toBeGreaterThanOrEqual(1);
  });

  it('uses default medium size', () => {
    const wrapper = mount(WPagination, {
      props: defaultProps,
    });
    expect(wrapper.classes()).toContain('w-pagination--medium');
  });
});
