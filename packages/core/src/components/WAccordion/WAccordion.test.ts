import { mount } from '@vue/test-utils';
import WAccordion from './WAccordion.vue';

describe('WAccordion', () => {
  it('renders with label and content', () => {
    const wrapper = mount(WAccordion, {
      props: { label: 'Test Label' },
      slots: { default: 'Test Content' },
    });

    expect(wrapper.text()).toContain('Test Label');
    expect(wrapper.text()).toContain('Test Content');
  });

  it('starts collapsed by default', () => {
    const wrapper = mount(WAccordion, {
      props: { label: 'Test' },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.attributes('aria-hidden')).toBe('true');
    // Height is managed by JavaScript, so we check the class instead
    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(false);
  });

  it('can start expanded', () => {
    const wrapper = mount(WAccordion, {
      props: { label: 'Test', expanded: true },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.attributes('aria-hidden')).toBe('false');
    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(true);
  });

  it('toggles when header is clicked', async () => {
    const wrapper = mount(WAccordion, {
      props: { label: 'Test' },
    });

    const header = wrapper.find('.accordion-item__header');
    await header.trigger('click');

    expect(wrapper.emitted('toggle')).toBeTruthy();
    expect(wrapper.emitted('toggle')![0]).toEqual([true]);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mount(WAccordion, {
      props: { label: 'Test' },
    });

    const header = wrapper.find('.accordion-item__header');
    const content = wrapper.find('.accordion-item__content');

    expect(header.attributes('aria-expanded')).toBe('false');
    expect(header.attributes('aria-controls')).toBe(content.attributes('id'));
    expect(content.attributes('aria-hidden')).toBe('true');
  });
});
