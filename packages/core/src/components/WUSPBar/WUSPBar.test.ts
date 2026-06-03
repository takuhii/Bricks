import { mount } from '@vue/test-utils';
import WUSPBar from './WUSPBar.vue';

const items = [
  { icon: 'mdi:truck-outline', title: 'Home Delivery', subtitle: 'From £4' },
  {
    icon: 'mdi:cursor-default-click-outline',
    title: 'Click & Collect',
    subtitle: 'FREE',
  },
  { title: 'Rapid Delivery', subtitle: 'Within 3 hours' },
];

describe('WUSPBar', () => {
  it('renders the bar container', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    expect(wrapper.find('.usp-bar').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    expect(wrapper.find('.usp-bar').attributes('aria-label')).toBe(
      'Key benefits'
    );
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WUSPBar, {
      props: { items, ariaLabel: 'Delivery info' },
    });
    expect(wrapper.attributes('aria-label')).toBe('Delivery info');
  });

  it('renders all items', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    expect(wrapper.findAll('.usp-bar__item')).toHaveLength(3);
  });

  it('renders item titles', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    const titles = wrapper.findAll('.usp-bar__title');
    expect(titles[0].text()).toBe('Home Delivery');
    expect(titles[1].text()).toBe('Click & Collect');
  });

  it('renders item subtitles', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    const subtitles = wrapper.findAll('.usp-bar__subtitle');
    expect(subtitles[0].text()).toBe('From £4');
  });

  it('renders icons when provided', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    const icons = wrapper.findAll('.usp-bar__icon');
    expect(icons).toHaveLength(2); // third item has no icon
  });

  it('applies default variant class', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    expect(wrapper.classes()).toContain('usp-bar--default');
  });

  it('applies compact variant class', () => {
    const wrapper = mount(WUSPBar, { props: { items, variant: 'compact' } });
    expect(wrapper.classes()).toContain('usp-bar--compact');
  });

  it('renders items as spans by default', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    const firstItem = wrapper.find('.usp-bar__item');
    expect(firstItem.element.tagName).toBe('SPAN');
  });

  it('renders items as links when href is provided', () => {
    const linkedItems = [
      { title: 'Delivery', href: '/delivery' },
      { title: 'Collect', href: '/collect' },
    ];
    const wrapper = mount(WUSPBar, { props: { items: linkedItems } });
    const firstItem = wrapper.find('.usp-bar__item');
    expect(firstItem.element.tagName).toBe('A');
    expect(firstItem.attributes('href')).toBe('/delivery');
    expect(firstItem.classes()).toContain('usp-bar__item--link');
  });

  it('does not render subtitle when not provided', () => {
    const noSubItems = [{ title: 'Delivery' }];
    const wrapper = mount(WUSPBar, { props: { items: noSubItems } });
    expect(wrapper.find('.usp-bar__subtitle').exists()).toBe(false);
  });

  it('has region role', () => {
    const wrapper = mount(WUSPBar, { props: { items } });
    expect(wrapper.attributes('role')).toBe('region');
  });
});
