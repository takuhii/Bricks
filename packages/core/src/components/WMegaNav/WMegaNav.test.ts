import { mount, flushPromises } from '@vue/test-utils';
import WMegaNav from './WMegaNav.vue';
import type { MegaNavItem } from './WMegaNav.vue';

const items: MegaNavItem[] = [
  {
    label: 'Kitchens',
    children: [
      {
        label: 'Units',
        href: '#',
        links: [
          { label: 'Base Units', href: '#' },
          { label: 'Wall Units', href: '#' },
        ],
      },
    ],
    featured: {
      label: 'Kitchen sale',
      href: '#',
      image: '/sale.jpg',
    },
  },
  {
    label: 'Bathrooms',
    children: [
      {
        label: 'Suites',
        links: [{ label: 'Complete Suites', href: '#' }],
      },
    ],
  },
  { label: 'Offers', href: '/offers' },
];

describe('WMegaNav', () => {
  it('renders as a nav element', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    expect(wrapper.element.tagName).toBe('NAV');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    expect(wrapper.attributes('aria-label')).toBe('Main navigation');
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WMegaNav, {
      props: { items, ariaLabel: 'Site navigation' },
    });
    expect(wrapper.attributes('aria-label')).toBe('Site navigation');
  });

  it('renders all top-level items', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const triggers = wrapper.findAll('.mega-nav__trigger');
    expect(triggers).toHaveLength(3);
    expect(triggers[0].text()).toContain('Kitchens');
    expect(triggers[1].text()).toContain('Bathrooms');
    expect(triggers[2].text()).toContain('Offers');
  });

  it('renders items with children as buttons', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const triggers = wrapper.findAll('.mega-nav__trigger');
    expect(triggers[0].element.tagName).toBe('BUTTON');
    expect(triggers[0].attributes('aria-haspopup')).toBe('true');
  });

  it('renders items without children as links', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const triggers = wrapper.findAll('.mega-nav__trigger');
    expect(triggers[2].element.tagName).toBe('A');
    expect(triggers[2].attributes('href')).toBe('/offers');
  });

  it('does not show panel by default', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const panels = wrapper.findAll('.mega-nav__panel');
    panels.forEach((panel) => expect(panel.isVisible()).toBe(false));
  });

  it('shows panel on trigger click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[0].trigger('click');
    expect(wrapper.find('.mega-nav__panel').exists()).toBe(true);
  });

  it('renders column titles in the panel', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[0].trigger('click');
    expect(wrapper.find('.mega-nav__column-title').text()).toBe('Units');
  });

  it('renders subcategory links in the panel', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[0].trigger('click');
    const visiblePanel = wrapper
      .findAll('.mega-nav__panel')
      .find((p) => p.isVisible());
    const links = visiblePanel!.findAll('.mega-nav__link');
    expect(links).toHaveLength(2);
    expect(links[0]!.text()).toBe('Base Units');
  });

  it('renders featured area when provided', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[0].trigger('click');
    expect(wrapper.find('.mega-nav__featured').exists()).toBe(true);
    expect(wrapper.find('.mega-nav__featured-image').attributes('src')).toBe(
      '/sale.jpg'
    );
    expect(wrapper.find('.mega-nav__featured-link').text()).toBe(
      'Kitchen sale'
    );
  });

  it('does not render featured area when not provided', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[1].trigger('click');
    const visiblePanel = wrapper
      .findAll('.mega-nav__panel')
      .find((p) => p.isVisible());
    expect(visiblePanel!.find('.mega-nav__featured').exists()).toBe(false);
  });

  it('closes panel on second click (toggle)', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const trigger = wrapper.findAll('.mega-nav__trigger')[0];
    await trigger!.trigger('click');
    await flushPromises();
    // Panel for first item should be visible (no display:none)
    const panels = wrapper.findAll('.mega-nav__panel');
    expect(panels[0]!.attributes('style')).not.toContain('display: none');
    await trigger!.trigger('click');
    await flushPromises();
    // All panels should be hidden
    wrapper.findAll('.mega-nav__panel').forEach((p) => {
      expect(p.attributes('style')).toContain('display: none');
    });
  });

  it('closes panel on Escape key', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const trigger = wrapper.findAll('.mega-nav__trigger')[0];
    await trigger!.trigger('click');
    await flushPromises();
    expect(
      wrapper.findAll('.mega-nav__panel')[0]!.attributes('style')
    ).not.toContain('display: none');
    await trigger!.trigger('keydown', { key: 'Escape' });
    await flushPromises();
    wrapper.findAll('.mega-nav__panel').forEach((p) => {
      expect(p.attributes('style')).toContain('display: none');
    });
  });

  it('emits navigate on link click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.findAll('.mega-nav__trigger')[0].trigger('click');
    await wrapper.findAll('.mega-nav__link')[0].trigger('click');
    expect(wrapper.emitted('navigate')).toBeTruthy();
    expect(wrapper.emitted('navigate')![0][0]).toEqual({
      label: 'Base Units',
      href: '#',
    });
  });

  // Mobile tests
  it('renders hamburger button', () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    expect(wrapper.find('.mega-nav__hamburger').exists()).toBe(true);
    expect(
      wrapper.find('.mega-nav__hamburger').attributes('aria-expanded')
    ).toBe('false');
  });

  it('toggles mobile drawer on hamburger click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    const hamburger = wrapper.find('.mega-nav__hamburger');
    await hamburger.trigger('click');
    expect(wrapper.find('.mega-nav__mobile--open').exists()).toBe(true);
    expect(hamburger.attributes('aria-expanded')).toBe('true');
  });

  it('renders mobile items', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.find('.mega-nav__hamburger').trigger('click');
    const mobileItems = wrapper.findAll('.mega-nav__mobile-trigger');
    expect(mobileItems).toHaveLength(3);
  });

  it('expands mobile accordion on click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.find('.mega-nav__hamburger').trigger('click');
    const mobileTriggers = wrapper.findAll('.mega-nav__mobile-trigger');
    await mobileTriggers[0].trigger('click');
    expect(wrapper.find('.mega-nav__mobile-panel').exists()).toBe(true);
    expect(wrapper.find('.mega-nav__mobile-group-title').text()).toBe('Units');
  });

  it('collapses mobile accordion on second click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.find('.mega-nav__hamburger').trigger('click');
    const mobileTriggers = wrapper.findAll('.mega-nav__mobile-trigger');
    await mobileTriggers[0].trigger('click');
    expect(wrapper.find('.mega-nav__mobile-panel').exists()).toBe(true);
    await mobileTriggers[0].trigger('click');
    expect(wrapper.find('.mega-nav__mobile-panel').exists()).toBe(false);
  });

  it('closes mobile drawer on overlay click', async () => {
    const wrapper = mount(WMegaNav, { props: { items } });
    await wrapper.find('.mega-nav__hamburger').trigger('click');
    expect(wrapper.find('.mega-nav__mobile--open').exists()).toBe(true);
    await wrapper.find('.mega-nav__overlay').trigger('click');
    expect(wrapper.find('.mega-nav__mobile--open').exists()).toBe(false);
  });
});
