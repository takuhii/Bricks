import { mount } from '@vue/test-utils';
import WBreadcrumbs from './WBreadcrumbs.vue';

const mockItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Current Page' },
];

describe('WBreadcrumbs', () => {
  it('renders breadcrumb items', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    expect(wrapper.text()).toContain('Home');
    expect(wrapper.text()).toContain('Products');
    expect(wrapper.text()).toContain('Current Page');
  });

  it('renders links for items with href', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const links = wrapper.findAll('a');
    expect(links).toHaveLength(2);
    expect(links[0].attributes('href')).toBe('/');
    expect(links[1].attributes('href')).toBe('/products');
  });

  it('renders span for items without href', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const spans = wrapper.findAll('span.breadcrumbs__link');
    expect(spans).toHaveLength(1);
    expect(spans[0].text()).toBe('Current Page');
  });

  it('marks current page with aria-current', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const currentItem = wrapper.find('.breadcrumbs__link--current');
    expect(currentItem.text()).toBe('Current Page');
    expect(currentItem.attributes('aria-current')).toBe('page');
  });

  it('displays arrow separators', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const separators = wrapper.findAll('.breadcrumbs__separator');
    expect(separators).toHaveLength(2); // Two separators for three items

    const arrows = wrapper.findAll('.breadcrumbs__arrow');
    expect(arrows).toHaveLength(2); // Two arrow icons
  });

  it('emits click event when item is clicked', async () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const firstLink = wrapper.find('a');
    await firstLink.trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')![0]).toEqual([
      mockItems[0],
      0,
      expect.any(Event),
    ]);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const nav = wrapper.find('nav');
    expect(nav.attributes('aria-label')).toBe('Breadcrumb');

    const separators = wrapper.findAll('.breadcrumbs__separator');
    for (const separator of separators) {
      expect(separator.attributes('aria-hidden')).toBe('true');
    }
  });

  it('emits click event when non-link span item is clicked', async () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: mockItems },
    });

    const spans = wrapper.findAll('span.breadcrumbs__link');
    await spans[0].trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')![0][0]).toEqual({ label: 'Current Page' });
    expect(wrapper.emitted('click')![0][1]).toBe(2);
  });

  it('renders single item without separator', () => {
    const wrapper = mount(WBreadcrumbs, {
      props: { items: [{ label: 'Home' }] },
    });

    expect(wrapper.findAll('.breadcrumbs__separator')).toHaveLength(0);
    expect(wrapper.find('.breadcrumbs__link--current').text()).toBe('Home');
  });

  it('renders all items as links except the last', () => {
    const items = [
      { label: 'A', href: '/a' },
      { label: 'B', href: '/b' },
      { label: 'C', href: '/c' },
      { label: 'D' },
    ];
    const wrapper = mount(WBreadcrumbs, { props: { items } });

    expect(wrapper.findAll('a')).toHaveLength(3);
    expect(wrapper.findAll('span.breadcrumbs__link')).toHaveLength(1);
  });
});
