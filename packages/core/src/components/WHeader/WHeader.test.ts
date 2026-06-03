import { mount } from '@vue/test-utils';
import WHeader from './WHeader.vue';
import WIconLink from '../WIconLink/WIconLink.vue';
import WLogo from '../WLogo/WLogo.vue';
import WMegaNav from '../WMegaNav/WMegaNav.vue';
import WSearch from '../WSearch/WSearch.vue';
import WUSPBar from '../WUSPBar/WUSPBar.vue';

const navItems = [
  {
    label: 'Kitchens',
    children: [{ label: 'Units', links: [{ label: 'Base Units', href: '#' }] }],
  },
  { label: 'Offers', href: '#' },
];

const actions = [
  { icon: 'mdi:account-outline', label: 'Sign In', href: '/login' },
  { icon: 'mdi:cart-outline', label: 'Basket', href: '/basket' },
];

const uspItems = [{ title: 'FREE delivery' }, { title: 'Click & Collect' }];

describe('WHeader', () => {
  it('renders as a header element', () => {
    const wrapper = mount(WHeader);
    expect(wrapper.element.tagName).toBe('HEADER');
  });

  it('renders WLogo', () => {
    const wrapper = mount(WHeader);
    expect(wrapper.findComponent(WLogo).exists()).toBe(true);
  });

  it('wraps logo in a link when logoHref is provided', () => {
    const wrapper = mount(WHeader, { props: { logoHref: '/' } });
    const logoLink = wrapper.find('.header__logo');
    expect(logoLink.element.tagName).toBe('A');
    expect(logoLink.attributes('href')).toBe('/');
  });

  it('renders WSearch', () => {
    const wrapper = mount(WHeader);
    expect(wrapper.findComponent(WSearch).exists()).toBe(true);
  });

  it('passes search placeholder', () => {
    const wrapper = mount(WHeader, {
      props: { searchPlaceholder: 'Search...' },
    });
    const search = wrapper.findComponent(WSearch);
    expect(search.props('placeholder')).toBe('Search...');
  });

  it('renders WMegaNav when navItems provided', () => {
    const wrapper = mount(WHeader, { props: { navItems } });
    expect(wrapper.findComponent(WMegaNav).exists()).toBe(true);
  });

  it('does not render WMegaNav when navItems is empty', () => {
    const wrapper = mount(WHeader, { props: { navItems: [] } });
    expect(wrapper.findComponent(WMegaNav).exists()).toBe(false);
  });

  it('renders action icon links', () => {
    const wrapper = mount(WHeader, { props: { actions } });
    const iconLinks = wrapper.findAllComponents(WIconLink);
    expect(iconLinks).toHaveLength(2);
    expect(iconLinks[0].props('icon')).toBe('mdi:account-outline');
    expect(iconLinks[0].props('label')).toBe('Sign In');
    expect(iconLinks[1].props('label')).toBe('Basket');
  });

  it('renders USP items', () => {
    const wrapper = mount(WHeader, { props: { uspItems } });
    const uspBar = wrapper.findComponent(WUSPBar);
    expect(uspBar.exists()).toBe(true);
    expect(uspBar.props('items')).toHaveLength(2);
  });

  it('does not render USP bar when uspItems is empty', () => {
    const wrapper = mount(WHeader, { props: { uspItems: [] } });
    expect(wrapper.findComponent(WUSPBar).exists()).toBe(false);
  });

  it('renders WToolbar when toolbarItems provided', () => {
    const toolbarItems = [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas', href: '#' },
    ];
    const wrapper = mount(WHeader, { props: { toolbarItems } });
    expect(wrapper.findComponent({ name: 'WToolbar' }).exists()).toBe(true);
  });

  it('does not render WToolbar when toolbarItems is empty', () => {
    const wrapper = mount(WHeader, { props: { toolbarItems: [] } });
    expect(wrapper.findComponent({ name: 'WToolbar' }).exists()).toBe(false);
  });

  it('renders utility slot in toolbar left area', () => {
    const toolbarItems = [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas', href: '#' },
    ];
    const wrapper = mount(WHeader, {
      props: { toolbarItems },
      slots: { utility: '<span class="test-utility">Admin</span>' },
    });
    expect(wrapper.find('.test-utility').text()).toBe('Admin');
  });

  it('emits search event', async () => {
    const wrapper = mount(WHeader);
    const search = wrapper.findComponent(WSearch);
    search.vm.$emit('search', 'kitchen');
    expect(wrapper.emitted('search')).toBeTruthy();
    expect(wrapper.emitted('search')![0]).toEqual(['kitchen']);
  });

  it('emits navigate event from mega nav', async () => {
    const wrapper = mount(WHeader, { props: { navItems } });
    const megaNav = wrapper.findComponent(WMegaNav);
    megaNav.vm.$emit('navigate', { label: 'Offers', href: '#' });
    expect(wrapper.emitted('navigate')).toBeTruthy();
  });

  it('applies default logo size xxlarge', () => {
    const wrapper = mount(WHeader);
    const logo = wrapper.findComponent(WLogo);
    expect(logo.props('size')).toBe('xxlarge');
  });

  it('accepts custom logo size', () => {
    const wrapper = mount(WHeader, { props: { logoSize: 'large' } });
    const logo = wrapper.findComponent(WLogo);
    expect(logo.props('size')).toBe('large');
  });
});
