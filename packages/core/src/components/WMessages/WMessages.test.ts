import { mount } from '@vue/test-utils';
import WMessages from './WMessages.vue';

describe('WMessages', () => {
  it('renders with default props', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
      },
    });

    expect(wrapper.find('.messages').exists()).toBe(true);
    expect(wrapper.find('.messages--informative').exists()).toBe(true);
    expect(wrapper.find('.messages--medium').exists()).toBe(true);
    expect(wrapper.text()).toContain('Test message');
  });

  it('applies intent classes correctly', () => {
    const intents = ['informative', 'positive', 'negative', 'notice'] as const;

    for (const intent of intents) {
      const wrapper = mount(WMessages, {
        props: { intent, message: 'Test' },
      });

      expect(wrapper.find(`.messages--${intent}`).exists()).toBe(true);
    }
  });

  it('applies size classes correctly', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WMessages, {
        props: { size, message: 'Test' },
      });

      expect(wrapper.find(`.messages--${size}`).exists()).toBe(true);
    }
  });

  it('renders title when provided', () => {
    const wrapper = mount(WMessages, {
      props: {
        title: 'Test Title',
        message: 'Test message',
      },
    });

    expect(wrapper.find('.messages__title').exists()).toBe(true);
    expect(wrapper.find('.messages__title').text()).toBe('Test Title');
  });

  it('does not render title when not provided', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
      },
    });

    expect(wrapper.find('.messages__title').exists()).toBe(false);
  });

  it('renders message content', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message content',
      },
    });

    expect(wrapper.find('.messages__message').exists()).toBe(true);
    expect(wrapper.find('.messages__message').text()).toBe(
      'Test message content'
    );
  });

  it('renders slot content instead of message prop', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'This should not appear',
      },
      slots: {
        default: '<p>Slot content</p>',
      },
    });

    expect(wrapper.text()).toContain('Slot content');
    expect(wrapper.text()).not.toContain('This should not appear');
  });

  it('shows icon by default', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
      },
    });

    expect(wrapper.find('.messages__icon').exists()).toBe(true);
    expect(wrapper.find('.messages--icon').exists()).toBe(true);
  });

  it('hides icon when hideIcon is true', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
        hideIcon: true,
      },
    });

    expect(wrapper.find('.messages__icon').exists()).toBe(false);
    expect(wrapper.find('.messages--icon').exists()).toBe(false);
  });

  it('uses custom icon when provided', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
        icon: 'mdi:star',
      },
    });

    const iconComponent = wrapper.findComponent({ name: 'WIcons' });
    expect(iconComponent.exists()).toBe(true);
    expect(iconComponent.props('icon')).toBe('mdi:star');
  });

  it('uses default icons for each intent', () => {
    const intentIcons = {
      informative: 'mdi:information',
      positive: 'mdi:check-circle',
      negative: 'mdi:alert-circle',
      notice: 'mdi:alert',
    } as const;

    for (const [intent, expectedIcon] of Object.entries(intentIcons)) {
      const wrapper = mount(WMessages, {
        props: {
          intent: intent as keyof typeof intentIcons,
          message: 'Test',
        },
      });

      const iconComponent = wrapper.findComponent({ name: 'WIcons' });
      expect(iconComponent.props('icon')).toBe(expectedIcon);
    }
  });

  it('sets correct icon size based on message size', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WMessages, {
        props: { size, message: 'Test' },
      });

      const iconComponent = wrapper.findComponent({ name: 'WIcons' });
      expect(iconComponent.props('size')).toBe(size);
    }
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
      },
    });

    const messageEl = wrapper.find('.messages');
    expect(messageEl.attributes('role')).toBe('alert');
    expect(messageEl.attributes('aria-live')).toBe('polite');
  });

  it('uses assertive aria-live for non-informative intents', () => {
    const assertiveIntents = ['positive', 'negative', 'notice'] as const;

    for (const intent of assertiveIntents) {
      const wrapper = mount(WMessages, {
        props: { intent, message: 'Test' },
      });

      expect(wrapper.find('.messages').attributes('aria-live')).toBe(
        'assertive'
      );
    }
  });

  it('sets aria-hidden on icon', () => {
    const wrapper = mount(WMessages, {
      props: {
        message: 'Test message',
      },
    });

    const iconComponent = wrapper.findComponent({ name: 'WIcons' });
    expect(iconComponent.attributes('aria-hidden')).toBe('true');
  });
});
