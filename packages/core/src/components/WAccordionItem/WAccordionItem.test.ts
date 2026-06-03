import { mount } from '@vue/test-utils';
import WAccordionItem from './WAccordionItem.vue';

describe('WAccordionItem', () => {
  it('renders with label and content', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test Label' },
      slots: { default: 'Test Content' },
    });

    expect(wrapper.text()).toContain('Test Label');
    expect(wrapper.text()).toContain('Test Content');
  });

  it('starts collapsed by default', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test' },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.attributes('aria-hidden')).toBe('true');
    // Height is managed by JavaScript, so we check the class instead
    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(false);
  });

  it('can start expanded', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: true },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.attributes('aria-hidden')).toBe('false');
    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(true);
  });

  it('toggles when header is clicked', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test' },
    });

    const header = wrapper.find('.accordion-item__header');
    await header.trigger('click');

    expect(wrapper.emitted('toggle')).toBeTruthy();
  });

  it('handles keyboard events', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test' },
    });

    const header = wrapper.find('.accordion-item__header');

    await header.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('toggle')).toBeTruthy();

    await header.trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('toggle')).toHaveLength(2);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', id: 'test-item' },
    });

    const header = wrapper.find('.accordion-item__header');
    const content = wrapper.find('.accordion-item__content');

    expect(header.attributes('aria-expanded')).toBe('false');
    expect(header.attributes('aria-controls')).toBe(
      'accordion-content-test-item'
    );
    expect(content.attributes('aria-hidden')).toBe('true');
    expect(content.attributes('id')).toBe('accordion-content-test-item');
  });

  it('generates unique IDs when not provided', () => {
    const wrapper1 = mount(WAccordionItem, {
      props: { label: 'Test 1' },
    });
    const wrapper2 = mount(WAccordionItem, {
      props: { label: 'Test 2' },
    });

    const content1 = wrapper1.find('.accordion-item__content');
    const content2 = wrapper2.find('.accordion-item__content');

    expect(content1.attributes('id')).not.toBe(content2.attributes('id'));
  });

  it('uses provided ID', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', id: 'custom-id' },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.attributes('id')).toBe('accordion-content-custom-id');
  });

  it('ignores non-Enter/Space keyboard events', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test' },
    });

    const header = wrapper.find('.accordion-item__header');
    await header.trigger('keydown', { key: 'Tab' });

    expect(wrapper.emitted('toggle')).toBeFalsy();
  });

  it('updates expanded state when prop changes', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: false },
    });

    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(false);

    await wrapper.setProps({ expanded: true });

    expect(wrapper.find('.accordion-item--expanded').exists()).toBe(true);
  });

  it('applies expanded icon class when expanded', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: true },
    });

    expect(wrapper.find('.accordion-item__icon--expanded').exists()).toBe(true);
  });

  it('does not apply expanded icon class when collapsed', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: false },
    });

    expect(wrapper.find('.accordion-item__icon--expanded').exists()).toBe(
      false
    );
  });

  it('emits toggle event with correct parameters', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', id: 'test-id' },
    });

    await wrapper.find('.accordion-item__header').trigger('click');

    const toggleEvents = wrapper.emitted('toggle') as any[];
    expect(toggleEvents).toHaveLength(1);
    expect(toggleEvents[0]).toEqual(['test-id', true]);
  });

  it('sets initial height to auto when expanded on mount', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: true },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.element.style.height).toBe('auto');
  });

  it('sets initial height to 0px when collapsed on mount', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: false },
    });

    const content = wrapper.find('.accordion-item__content');
    expect(content.element.style.height).toBe('0px');
    expect(content.element.style.overflow).toBe('hidden');
  });

  it('toggles expanded state on click and emits correct second toggle', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', id: 'toggle-test' },
    });

    const header = wrapper.find('.accordion-item__header');

    await header.trigger('click');
    expect(wrapper.emitted('toggle')![0]).toEqual(['toggle-test', true]);

    await header.trigger('click');
    expect(wrapper.emitted('toggle')![1]).toEqual(['toggle-test', false]);
  });

  it('does not re-animate when prop changes to same value', async () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test', expanded: false },
    });

    // Setting to same value should not trigger animation
    await wrapper.setProps({ expanded: false });
    const content = wrapper.find('.accordion-item__content');
    expect(content.element.style.height).toBe('0px');
  });

  it('renders WIcons chevron icon', () => {
    const wrapper = mount(WAccordionItem, {
      props: { label: 'Test' },
    });

    expect(wrapper.find('.accordion-item__icon').exists()).toBe(true);
  });
});
