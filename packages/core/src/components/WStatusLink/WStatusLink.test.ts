import { mount } from '@vue/test-utils';
import WStatusLink from './WStatusLink.vue';

const inactiveState = {
  icon: 'mdi:account-outline',
  label: 'Sign In',
  href: '/login',
};

const activeState = {
  icon: 'mdi:account-circle',
  label: 'My Account',
  href: '/account',
};

describe('WStatusLink', () => {
  it('renders inactive state by default', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState },
    });
    expect(wrapper.text()).toContain('Sign In');
  });

  it('renders active state when active is true', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: true },
    });
    expect(wrapper.text()).toContain('My Account');
  });

  it('uses inactive href when not active', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState },
    });
    expect(wrapper.find('a').attributes('href')).toBe('/login');
  });

  it('uses active href when active', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: true },
    });
    expect(wrapper.find('a').attributes('href')).toBe('/account');
  });

  it('emits click with active state', async () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: true },
    });
    await wrapper.find('a').trigger('click');
    expect(wrapper.emitted('click')).toBeTruthy();
    expect(wrapper.emitted('click')![0]![1]).toBe(true);
  });

  it('emits click with inactive state', async () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: false },
    });
    await wrapper.find('a').trigger('click');
    expect(wrapper.emitted('click')![0]![1]).toBe(false);
  });

  it('switches state reactively', async () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: false },
    });
    expect(wrapper.text()).toContain('Sign In');
    await wrapper.setProps({ active: true });
    expect(wrapper.text()).toContain('My Account');
  });

  it('renders default slot with state context', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, active: true },
      slots: { default: '<span class="custom">Custom</span>' },
    });
    expect(wrapper.find('.custom').text()).toBe('Custom');
  });

  it('applies size prop', () => {
    const wrapper = mount(WStatusLink, {
      props: { inactiveState, activeState, size: 'small' },
    });
    expect(wrapper.find('.icon-link--small').exists()).toBe(true);
  });
});
