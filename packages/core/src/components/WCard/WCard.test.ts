import { mount } from '@vue/test-utils';
import WCard from './WCard.vue';

describe('WCard', () => {
  it('renders default slot content', () => {
    const wrapper = mount(WCard, {
      slots: { default: 'Card content' },
    });

    expect(wrapper.text()).toContain('Card content');
  });

  it('applies variant class', () => {
    const wrapper = mount(WCard, {
      props: { variant: 'outlined' },
    });

    expect(wrapper.classes()).toContain('card--outlined');
  });

  it('renders media slot', () => {
    const wrapper = mount(WCard, {
      slots: {
        media: '<img src="test.jpg" alt="test" />',
        default: 'Content',
      },
    });

    expect(wrapper.find('.card__media').exists()).toBe(true);
    expect(wrapper.find('img').exists()).toBe(true);
  });

  it('renders header slot', () => {
    const wrapper = mount(WCard, {
      slots: {
        header: '<h3>Card Title</h3>',
        default: 'Content',
      },
    });

    expect(wrapper.find('.card__header').exists()).toBe(true);
    expect(wrapper.find('h3').text()).toBe('Card Title');
  });

  it('renders actions slot', () => {
    const wrapper = mount(WCard, {
      slots: {
        actions: '<button>Action</button>',
        default: 'Content',
      },
    });

    expect(wrapper.find('.card__actions').exists()).toBe(true);
    expect(wrapper.find('button').exists()).toBe(true);
  });

  it('handles interactive state', () => {
    const wrapper = mount(WCard, {
      props: { interactive: true },
    });

    expect(wrapper.classes()).toContain('card--interactive');
    expect(wrapper.attributes('role')).toBe('button');
    expect(wrapper.attributes('tabindex')).toBe('0');
  });

  it('emits click event when interactive', async () => {
    const wrapper = mount(WCard, {
      props: { interactive: true },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeTruthy();
  });

  it('does not emit click when not interactive', async () => {
    const wrapper = mount(WCard, {
      props: { interactive: false },
    });

    await wrapper.trigger('click');

    expect(wrapper.emitted('click')).toBeFalsy();
  });

  it('handles keyboard events when interactive', async () => {
    const wrapper = mount(WCard, {
      props: { interactive: true },
    });

    await wrapper.trigger('keydown', { key: 'Enter' });
    expect(wrapper.emitted('click')).toBeTruthy();

    await wrapper.trigger('keydown', { key: ' ' });
    expect(wrapper.emitted('click')).toHaveLength(2);
  });

  it('does not handle keyboard events when not interactive', async () => {
    const wrapper = mount(WCard, {
      props: { interactive: false },
    });

    await wrapper.trigger('keydown', { key: 'Enter' });

    expect(wrapper.emitted('click')).toBeFalsy();
  });

  it('defaults to elevated variant', () => {
    const wrapper = mount(WCard);

    expect(wrapper.classes()).toContain('card--elevated');
  });

  it('supports all variant options', () => {
    const variants = ['elevated', 'outlined', 'filled'] as const;
    for (const variant of variants) {
      const wrapper = mount(WCard, { props: { variant } });
      expect(wrapper.classes()).toContain(`card--${variant}`);
    }
  });

  it('does not set role or tabindex when not interactive', () => {
    const wrapper = mount(WCard, { props: { interactive: false } });
    expect(wrapper.attributes('role')).toBeUndefined();
    expect(wrapper.attributes('tabindex')).toBeUndefined();
  });

  it('prevents default on Space key when interactive', async () => {
    const wrapper = mount(WCard, { props: { interactive: true } });
    const event = new KeyboardEvent('keydown', { key: ' ', cancelable: true });
    const spy = vi.spyOn(event, 'preventDefault');
    wrapper.element.dispatchEvent(event);
    expect(spy).toHaveBeenCalled();
  });

  it('ignores non-Enter/Space keys when interactive', async () => {
    const wrapper = mount(WCard, { props: { interactive: true } });
    await wrapper.trigger('keydown', { key: 'Tab' });
    expect(wrapper.emitted('click')).toBeFalsy();
  });
});
