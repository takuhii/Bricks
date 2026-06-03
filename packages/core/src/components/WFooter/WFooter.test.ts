import { mount } from '@vue/test-utils';
import WFooter from './WFooter.vue';

const columns = [
  {
    title: 'About',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
    ],
  },
];

const socialLinks = [
  { icon: 'mdi:instagram', href: 'https://instagram.com', label: 'Instagram' },
  { icon: 'mdi:facebook', href: 'https://facebook.com', label: 'Facebook' },
];

const paymentIcons = [
  { src: '/visa.svg', alt: 'Visa' },
  { src: '/mc.svg', alt: 'Mastercard' },
];

describe('WFooter', () => {
  it('renders as a footer element', () => {
    const wrapper = mount(WFooter);
    expect(wrapper.element.tagName).toBe('FOOTER');
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WFooter);
    expect(wrapper.attributes('aria-label')).toBe('Site footer');
  });

  it('renders column headings', () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const headings = wrapper.findAll('.footer__heading--desktop');
    expect(headings).toHaveLength(2);
    expect(headings[0].text()).toBe('About');
    expect(headings[1].text()).toBe('Help');
  });

  it('renders column links', () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const links = wrapper.findAll('.footer__links--desktop .footer__link');
    expect(links).toHaveLength(4);
    expect(links[0].text()).toBe('About Us');
    expect(links[0].attributes('href')).toBe('/about');
  });

  it('renders mobile accordion buttons', () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const mobileHeadings = wrapper.findAll('.footer__heading--mobile');
    expect(mobileHeadings).toHaveLength(2);
    expect(mobileHeadings[0].attributes('aria-expanded')).toBe('false');
  });

  it('toggles mobile accordion on click', async () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const btn = wrapper.findAll('.footer__heading--mobile')[0];
    await btn.trigger('click');
    expect(btn.attributes('aria-expanded')).toBe('true');
    await btn.trigger('click');
    expect(btn.attributes('aria-expanded')).toBe('false');
  });

  it('only expands one column at a time', async () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const buttons = wrapper.findAll('.footer__heading--mobile');
    await buttons[0].trigger('click');
    expect(buttons[0].attributes('aria-expanded')).toBe('true');
    await buttons[1].trigger('click');
    expect(buttons[0].attributes('aria-expanded')).toBe('false');
    expect(buttons[1].attributes('aria-expanded')).toBe('true');
  });

  it('renders social links', () => {
    const wrapper = mount(WFooter, { props: { socialLinks } });
    const socials = wrapper.findAll('.footer__social-link');
    expect(socials).toHaveLength(2);
    expect(socials[0].attributes('aria-label')).toBe('Instagram');
    expect(socials[0].attributes('href')).toBe('https://instagram.com');
    expect(socials[0].attributes('target')).toBe('_blank');
    expect(socials[0].attributes('rel')).toBe('noopener noreferrer');
  });

  it('does not render social section when empty', () => {
    const wrapper = mount(WFooter, { props: { socialLinks: [] } });
    expect(wrapper.find('.footer__social').exists()).toBe(false);
  });

  it('renders payment icons', () => {
    const wrapper = mount(WFooter, { props: { paymentIcons } });
    const icons = wrapper.findAll('.footer__payment-icon');
    expect(icons).toHaveLength(2);
    expect(icons[0].attributes('src')).toBe('/visa.svg');
    expect(icons[0].attributes('alt')).toBe('Visa');
  });

  it('renders payments label', () => {
    const wrapper = mount(WFooter, { props: { paymentIcons } });
    expect(wrapper.find('.footer__payments-label').text()).toBe('Ways to Pay');
  });

  it('does not render payments section when empty', () => {
    const wrapper = mount(WFooter, { props: { paymentIcons: [] } });
    expect(wrapper.find('.footer__payments').exists()).toBe(false);
  });

  it('renders copyright text', () => {
    const wrapper = mount(WFooter, { props: { copyright: '© 2026 Bricks' } });
    expect(wrapper.find('.footer__copyright').text()).toBe('© 2026 Bricks');
  });

  it('does not render copyright when empty', () => {
    const wrapper = mount(WFooter, { props: { copyright: '' } });
    expect(wrapper.find('.footer__copyright').exists()).toBe(false);
  });

  it('emits navigate on link click', async () => {
    const wrapper = mount(WFooter, { props: { columns } });
    const link = wrapper.find('.footer__link');
    await link.trigger('click');
    expect(wrapper.emitted('navigate')).toBeTruthy();
    expect(wrapper.emitted('navigate')![0][0]).toEqual({
      label: 'About Us',
      href: '/about',
    });
  });

  it('renders default slot content', () => {
    const wrapper = mount(WFooter, {
      slots: { default: '<div class="custom-footer">Extra content</div>' },
    });
    expect(wrapper.find('.custom-footer').text()).toBe('Extra content');
  });
});
