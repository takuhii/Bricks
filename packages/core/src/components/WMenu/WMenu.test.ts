import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import WMenu from './WMenu.vue';
import WIcons from '../WIcons/WIcons.vue';

describe('WMenu', () => {
  it('renders basic menu items', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          { label: 'Home', href: '/' },
          { label: 'About', href: '/about' },
        ],
      },
      global: {
        components: { WIcons },
      },
    });

    expect(wrapper.find('.menu').exists()).toBe(true);
    expect(wrapper.text()).toContain('Home');
    expect(wrapper.text()).toContain('About');
  });

  it('applies vertical class when vertical prop is true', () => {
    const wrapper = mount(WMenu, {
      props: {
        vertical: true,
        items: [{ label: 'Home', href: '/' }],
      },
      global: {
        components: { WIcons },
      },
    });

    expect(wrapper.find('.menu--vertical').exists()).toBe(true);
  });

  it('renders menu items with icons', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Home', href: '/', icon: 'mdi:home' }],
      },
      global: {
        components: { WIcons },
      },
    });

    const icon = wrapper.findComponent(WIcons);
    expect(icon.exists()).toBe(true);
    expect(icon.props('icon')).toBe('mdi:home');
  });

  it('renders dividers', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          { label: 'Home', href: '/' },
          { type: 'divider' },
          { label: 'About', href: '/about' },
        ],
      },
      global: {
        components: { WIcons },
      },
    });

    expect(wrapper.find('.menu-divider').exists()).toBe(true);
  });

  it('renders groups with titles', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'group',
            title: 'Navigation',
            items: [{ label: 'Home', href: '/' }],
          },
        ],
      },
      global: {
        components: { WIcons },
      },
    });

    expect(wrapper.find('.menu-group').exists()).toBe(true);
    expect(wrapper.find('.menu-group__title').text()).toBe('Navigation');
  });

  it('renders submenus and toggles them', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            items: [{ label: 'Tools', href: '/tools' }],
          },
        ],
      },
      global: {
        components: { WIcons },
      },
    });

    const submenu = wrapper.find('.menu-sub');
    const trigger = wrapper.find('.menu-sub__trigger');

    expect(submenu.exists()).toBe(true);
    expect(trigger.text()).toContain('Products');

    // Initially closed
    expect(wrapper.find('.menu-sub__menu').attributes('style')).toContain(
      'display: none'
    );

    // Click to open
    await trigger.trigger('click');
    await nextTick();
    expect(wrapper.find('.menu-sub__menu').attributes('style')).not.toContain(
      'display: none'
    );
  });

  it('emits click events for menu items', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Home', href: '/', data: { id: 1 } }],
      },
      global: {
        components: { WIcons },
      },
    });

    await wrapper.find('.menu-item__link').trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
    const clickEvent = wrapper.emitted('click')?.[0];
    expect(clickEvent?.[0]).toEqual({
      label: 'Home',
      href: '/',
      data: { id: 1 },
    });
  });

  it('collapses an expanded submenu on second click', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            items: [{ label: 'Tools', href: '/tools' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    const trigger = wrapper.find('.menu-sub__trigger');

    await trigger.trigger('click');
    await nextTick();
    expect(wrapper.find('.menu-sub__menu').attributes('style')).not.toContain(
      'display: none'
    );

    await trigger.trigger('click');
    await nextTick();
    expect(wrapper.find('.menu-sub__menu').attributes('style')).toContain(
      'display: none'
    );
  });

  it('renders group without title', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'group',
            items: [{ label: 'Item 1', href: '/item1' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    expect(wrapper.find('.menu-group').exists()).toBe(true);
    expect(wrapper.find('.menu-group__title').exists()).toBe(false);
  });

  it('renders item as button when no href or to', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Action' }],
      },
      global: { components: { WIcons } },
    });

    expect(wrapper.find('.menu-item__link').element.tagName).toBe('BUTTON');
  });

  it('renders item as router-link when to is provided', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Page', to: '/page' }],
      },
      global: {
        components: { WIcons },
        stubs: {
          'router-link': {
            template: '<a class="menu-item__link"><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.find('.menu-item__link').exists()).toBe(true);
  });

  it('applies selected state to menu item', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Home', href: '/', selected: true }],
      },
      global: { components: { WIcons } },
    });

    expect(wrapper.find('.menu-item__link--selected').exists()).toBe(true);
    expect(wrapper.find('.menu-item__link').attributes('aria-current')).toBe(
      'page'
    );
  });

  it('applies size class', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WMenu, {
        props: { items: [{ label: 'Test' }], size },
        global: { components: { WIcons } },
      });
      expect(wrapper.classes()).toContain(`menu--${size}`);
    }
  });

  it('renders submenu with icon', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            icon: 'mdi:cart',
            items: [{ label: 'Tools' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    const icons = wrapper.findAllComponents(WIcons);
    expect(icons.some((i) => i.props('icon') === 'mdi:cart')).toBe(true);
  });

  it('emits click for group item', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'group',
            title: 'Nav',
            items: [{ label: 'Home', href: '/' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    await wrapper.find('.menu-item__link').trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('emits click for submenu item', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            items: [{ label: 'Tools', href: '/tools' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    // Open submenu first
    await wrapper.find('.menu-sub__trigger').trigger('click');
    await wrapper.find('.menu-sub__menu .menu-item__link').trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('renders group item with icon', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'group',
            title: 'Nav',
            items: [{ label: 'Home', href: '/', icon: 'mdi:home' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    const icons = wrapper.findAllComponents(WIcons);
    expect(icons.some((i) => i.props('icon') === 'mdi:home')).toBe(true);
  });

  it('renders submenu item with icon', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            items: [{ label: 'Tools', href: '/tools', icon: 'mdi:wrench' }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    await wrapper.find('.menu-sub__trigger').trigger('click');
    const icons = wrapper.findAllComponents(WIcons);
    expect(icons.some((i) => i.props('icon') === 'mdi:wrench')).toBe(true);
  });

  it('renders with custom aria-label', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [{ label: 'Home' }],
        ariaLabel: 'Main navigation',
      },
      global: { components: { WIcons } },
    });

    expect(wrapper.find('nav').attributes('aria-label')).toBe(
      'Main navigation'
    );
  });

  it('renders selected submenu item', async () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'submenu',
            title: 'Products',
            items: [{ label: 'Tools', href: '/tools', selected: true }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    await wrapper.find('.menu-sub__trigger').trigger('click');
    expect(
      wrapper.find('.menu-sub__menu .menu-item__link--selected').exists()
    ).toBe(true);
  });

  it('renders selected group item', () => {
    const wrapper = mount(WMenu, {
      props: {
        items: [
          {
            type: 'group',
            title: 'Nav',
            items: [{ label: 'Home', href: '/', selected: true }],
          },
        ],
      },
      global: { components: { WIcons } },
    });

    expect(wrapper.find('.menu-item__link--selected').exists()).toBe(true);
    expect(wrapper.find('.menu-item__link').attributes('aria-current')).toBe(
      'page'
    );
  });
});
