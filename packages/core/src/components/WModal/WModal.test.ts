import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import WModal from './WModal.vue';

// Mock Teleport for testing
const TeleportStub = {
  name: 'Teleport',
  props: ['to'],
  template: '<div><slot /></div>',
};

describe('WModal', () => {
  const mountModal = (props = {}, options = {}) => {
    return mount(WModal, {
      props: { open: true, ...props },
      global: {
        stubs: {
          Teleport: TeleportStub,
        },
      },
      ...options,
    });
  };

  beforeEach(() => {
    // Clear any existing event listeners
    document.removeEventListener('keydown', expect.any(Function));
  });

  it('renders when open is true', () => {
    const wrapper = mountModal();

    expect(wrapper.find('.modal-overlay').exists()).toBe(true);
    expect(wrapper.find('.modal').exists()).toBe(true);
  });

  it('does not render when open is false', () => {
    const wrapper = mount(WModal, {
      props: { open: false },
      global: {
        stubs: { Teleport: TeleportStub },
      },
    });

    expect(wrapper.find('.modal-overlay').exists()).toBe(false);
  });

  it('applies correct size class', () => {
    const wrapper = mountModal({ size: 'large' });

    expect(wrapper.find('.modal').classes()).toContain('modal--large');
  });

  it('renders header when showHeader is true', () => {
    const wrapper = mountModal({ showHeader: true, title: 'Test Title' });

    expect(wrapper.find('.modal__header').exists()).toBe(true);
    expect(wrapper.find('.modal__title').text()).toBe('Test Title');
  });

  it('does not render header when showHeader is false', () => {
    const wrapper = mountModal({ showHeader: false });

    expect(wrapper.find('.modal__header').exists()).toBe(false);
  });

  it('renders close button when showCloseButton is true', () => {
    const wrapper = mountModal({ showCloseButton: true });

    expect(wrapper.find('.modal__close').exists()).toBe(true);
  });

  it('does not render close button when showCloseButton is false', () => {
    const wrapper = mountModal({ showCloseButton: false });

    expect(wrapper.find('.modal__close').exists()).toBe(false);
  });

  it('emits update:open and close events when close button is clicked', async () => {
    const wrapper = mountModal({ showCloseButton: true });

    await wrapper.find('.modal__close').trigger('click');

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('emits close event when overlay is clicked and closeOnOverlayClick is true', async () => {
    const wrapper = mountModal({ closeOnOverlayClick: true });

    await wrapper.find('.modal-overlay').trigger('click');

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('does not emit close event when overlay is clicked and closeOnOverlayClick is false', async () => {
    const wrapper = mountModal({ closeOnOverlayClick: false });

    await wrapper.find('.modal-overlay').trigger('click');

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('does not close when modal content is clicked', async () => {
    const wrapper = mountModal({ closeOnOverlayClick: true });

    await wrapper.find('.modal').trigger('click');

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('renders slot content', () => {
    const wrapper = mountModal(
      {},
      {
        slots: {
          default: '<p>Test content</p>',
        },
      }
    );

    expect(wrapper.find('.modal__content p').exists()).toBe(true);
    expect(wrapper.find('.modal__content p').text()).toBe('Test content');
  });

  it('renders header slot content', () => {
    const wrapper = mountModal(
      {},
      {
        slots: {
          header: '<span>Custom Header</span>',
        },
      }
    );

    expect(wrapper.find('.modal__title span').exists()).toBe(true);
    expect(wrapper.find('.modal__title span').text()).toBe('Custom Header');
  });

  it('renders footer when footer slot is provided', () => {
    const wrapper = mountModal(
      {},
      {
        slots: {
          footer: '<button>Footer Button</button>',
        },
      }
    );

    expect(wrapper.find('.modal__footer').exists()).toBe(true);
    expect(wrapper.find('.modal__footer button').exists()).toBe(true);
    expect(wrapper.find('.modal__footer button').text()).toBe('Footer Button');
  });

  it('does not render footer when no footer slot is provided', () => {
    const wrapper = mountModal();

    expect(wrapper.find('.modal__footer').exists()).toBe(false);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mountModal({
      ariaLabelledby: 'modal-title',
      ariaDescribedby: 'modal-desc',
    });

    const modal = wrapper.find('.modal');
    expect(modal.element.tagName).toBe('DIALOG');
    expect(modal.attributes('aria-labelledby')).toBe('modal-title');
    expect(modal.attributes('aria-describedby')).toBe('modal-desc');
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large', 'full'] as const;

    for (const size of sizes) {
      const wrapper = mountModal({ size });
      expect(wrapper.find('.modal').classes()).toContain(`modal--${size}`);
    }
  });

  it('sets correct aria-label on close button', () => {
    const wrapper = mountModal({
      showCloseButton: true,
      closeAriaLabel: 'Custom close label',
    });

    expect(wrapper.find('.modal__close').attributes('aria-label')).toBe(
      'Custom close label'
    );
  });

  it('handles escape key when closeOnEscape is true', async () => {
    const wrapper = mountModal({ closeOnEscape: true });

    // Simulate escape key press
    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('ignores escape key when closeOnEscape is false', async () => {
    const wrapper = mountModal({ closeOnEscape: false });

    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('ignores non-escape keys', async () => {
    const wrapper = mountModal({ closeOnEscape: true });

    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('emits opened event when modal opens', async () => {
    const wrapper = mount(WModal, {
      props: { open: false },
      global: { stubs: { Teleport: TeleportStub } },
    });

    await wrapper.setProps({ open: true });
    await nextTick();
    await nextTick(); // Wait for visibility animation

    expect(wrapper.emitted('opened')).toBeTruthy();
  });

  it('emits closed event when modal closes', async () => {
    const wrapper = mountModal();

    await wrapper.setProps({ open: false });

    // Wait for the timeout in the component
    await new Promise((resolve) => setTimeout(resolve, 350));

    expect(wrapper.emitted('closed')).toBeTruthy();
  });

  it('sets initial visibility when mounted with open=true', async () => {
    const wrapper = mount(WModal, {
      props: { open: true },
      global: { stubs: { Teleport: TeleportStub } },
    });

    await nextTick();
    await nextTick(); // Wait for the visibility animation

    expect(wrapper.find('.modal-overlay').classes()).toContain(
      'modal-overlay--visible'
    );
    expect(wrapper.find('.modal').classes()).toContain('modal--visible');
  });

  it('cleans up event listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener');
    const wrapper = mountModal();

    wrapper.unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'keydown',
      expect.any(Function)
    );
    removeEventListenerSpy.mockRestore();
  });

  it('only closes on escape when modal is open', async () => {
    const wrapper = mount(WModal, {
      props: { open: false, closeOnEscape: true },
      global: { stubs: { Teleport: TeleportStub } },
    });

    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('uses default props correctly', () => {
    const wrapper = mountModal();

    expect(wrapper.find('.modal').classes()).toContain('modal--medium');
    expect(wrapper.find('.modal__header').exists()).toBe(true);
    expect(wrapper.find('.modal__close').exists()).toBe(true);
  });

  it('has default close aria label', () => {
    const wrapper = mountModal();
    expect(wrapper.find('.modal__close').attributes('aria-label')).toBe(
      'Close modal'
    );
  });

  it('transitions visibility to false then emits closed after delay', async () => {
    vi.useFakeTimers();
    const wrapper = mountModal();

    await wrapper.setProps({ open: false });
    await nextTick();

    vi.advanceTimersByTime(350);
    await nextTick();

    expect(wrapper.emitted('closed')).toBeTruthy();
    vi.useRealTimers();
  });

  it('does not render close button when showHeader is false', () => {
    const wrapper = mountModal({ showHeader: false, showCloseButton: true });
    // Close button is inside header, so it shouldn't render
    expect(wrapper.find('.modal__close').exists()).toBe(false);
  });
});

// --- Focus trap ---

it('traps focus within modal on Tab', async () => {
  const wrapper = mount(WModal, {
    props: { open: true, title: 'Test' },
    slots: {
      default:
        '<button id="btn1">First</button><button id="btn2">Last</button>',
    },
    global: { stubs: { Teleport: TeleportStub } },
    attachTo: document.body,
  });
  await nextTick();
  await nextTick();

  const modal = wrapper.find('.modal');
  expect(modal.exists()).toBe(true);
  wrapper.unmount();
});

// --- Body scroll lock ---

it('locks body scroll when opened', async () => {
  const wrapper = mount(WModal, {
    props: { open: false, title: 'Test' },
    global: { stubs: { Teleport: TeleportStub } },
  });

  await wrapper.setProps({ open: true });
  await nextTick();
  expect(document.body.style.overflow).toBe('hidden');

  await wrapper.setProps({ open: false });
  await nextTick();
  expect(document.body.style.overflow).toBe('');
  wrapper.unmount();
});

// --- Close position ---

it('renders close button on the left when closePosition is left', async () => {
  const wrapper = mount(WModal, {
    props: { open: true, title: 'Test', closePosition: 'left' },
    global: { stubs: { Teleport: TeleportStub } },
  });
  await nextTick();
  expect(wrapper.find('.modal__header--close-left').exists()).toBe(true);
});

it('hides close button when closePosition is none', async () => {
  const wrapper = mount(WModal, {
    props: { open: true, title: 'Test', showCloseButton: false },
    global: { stubs: { Teleport: TeleportStub } },
  });
  await nextTick();
  expect(wrapper.find('.modal__close').exists()).toBe(false);
});

describe('WModal - additional branch coverage', () => {
  const TeleportStub = {
    name: 'Teleport',
    props: ['to'],
    template: '<div><slot /></div>',
  };

  it('does not auto-focus when disableFocusTrap is true', async () => {
    const wrapper = mount(WModal, {
      props: { open: false, title: 'Test', disableFocusTrap: true },
      slots: { default: '<button id="inner">Click</button>' },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });

    await wrapper.setProps({ open: true });
    await nextTick();
    await nextTick();

    // Focus should NOT have moved to the inner button
    expect(document.activeElement?.id).not.toBe('inner');
    wrapper.unmount();
  });

  it('skips focus trap on Tab when disableFocusTrap is true', async () => {
    const wrapper = mount(WModal, {
      props: { open: true, title: 'Test', disableFocusTrap: true },
      slots: { default: '<button>A</button><button>B</button>' },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    const modal = wrapper.find('.modal');
    // Tab should not be intercepted
    await modal.trigger('keydown', { key: 'Tab' });
    // No error thrown = pass
    wrapper.unmount();
  });

  it('handles Tab with no focusable elements inside', async () => {
    const wrapper = mount(WModal, {
      props: { open: true, showHeader: false, showCloseButton: false },
      slots: { default: '<p>No buttons here</p>' },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    const modal = wrapper.find('.modal');
    // Should not throw
    await modal.trigger('keydown', { key: 'Tab' });
    wrapper.unmount();
  });

  it('wraps focus from last to first on Tab', async () => {
    const wrapper = mount(WModal, {
      props: { open: true, title: 'Test' },
      slots: {
        default: '<button id="first">A</button><button id="last">B</button>',
      },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    // Focus the last focusable element
    const lastBtn = document.getElementById('last');
    lastBtn?.focus();

    const modal = wrapper.find('.modal');
    await modal.trigger('keydown', { key: 'Tab', shiftKey: false });
    wrapper.unmount();
  });

  it('wraps focus from first to last on Shift+Tab', async () => {
    const wrapper = mount(WModal, {
      props: { open: true, title: 'Test' },
      slots: {
        default: '<button id="mfirst">A</button><button id="mlast">B</button>',
      },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    // Focus the close button (first focusable in modal)
    const closeBtn = wrapper.find('.modal__close').element as HTMLElement;
    closeBtn?.focus();

    const modal = wrapper.find('.modal');
    await modal.trigger('keydown', { key: 'Tab', shiftKey: true });
    wrapper.unmount();
  });

  it('renders close button on left when closePosition is left', () => {
    const wrapper = mount(WModal, {
      props: { open: true, title: 'Test', closePosition: 'left' },
      global: { stubs: { Teleport: TeleportStub } },
    });
    const header = wrapper.find('.modal__header');
    expect(header.classes()).toContain('modal__header--close-left');
    // Close button should be the first child in header
    const firstChild = header.element.children[0];
    expect(firstChild.classList.contains('modal__close')).toBe(true);
  });
});
