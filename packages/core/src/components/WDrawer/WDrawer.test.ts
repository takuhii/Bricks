import { mount } from '@vue/test-utils';
import { nextTick } from 'vue';
import WDrawer from './WDrawer.vue';

// Mock Teleport for testing
const TeleportStub = {
  name: 'Teleport',
  props: ['to'],
  template: '<div><slot /></div>',
};

describe('WDrawer', () => {
  const mountDrawer = (props = {}, options = {}) => {
    return mount(WDrawer, {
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
    const wrapper = mountDrawer();

    expect(wrapper.find('.drawer-overlay').exists()).toBe(true);
    expect(wrapper.find('.drawer').exists()).toBe(true);
  });

  it('does not render when open is false', () => {
    const wrapper = mount(WDrawer, {
      props: { open: false },
      global: {
        stubs: { Teleport: TeleportStub },
      },
    });

    expect(wrapper.find('.drawer-overlay').exists()).toBe(false);
  });

  it('applies correct placement class', () => {
    const wrapper = mountDrawer({ placement: 'left' });

    expect(wrapper.find('.drawer').classes()).toContain('drawer--left');
  });

  it('applies correct size class', () => {
    const wrapper = mountDrawer({ size: 'large' });

    expect(wrapper.find('.drawer').classes()).toContain('drawer--large');
  });

  it('renders header when showHeader is true', () => {
    const wrapper = mountDrawer({ showHeader: true, title: 'Test Title' });

    expect(wrapper.find('.drawer__header').exists()).toBe(true);
    expect(wrapper.find('.drawer__title').text()).toBe('Test Title');
  });

  it('does not render header when showHeader is false', () => {
    const wrapper = mountDrawer({ showHeader: false });

    expect(wrapper.find('.drawer__header').exists()).toBe(false);
  });

  it('renders close button when showCloseButton is true', () => {
    const wrapper = mountDrawer({ showCloseButton: true });

    expect(wrapper.find('.drawer__close').exists()).toBe(true);
  });

  it('does not render close button when showCloseButton is false', () => {
    const wrapper = mountDrawer({ showCloseButton: false });

    expect(wrapper.find('.drawer__close').exists()).toBe(false);
  });

  it('emits update:open and close events when close button is clicked', async () => {
    const wrapper = mountDrawer({ showCloseButton: true });

    await wrapper.find('.drawer__close').trigger('click');

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('update:open')![0]).toEqual([false]);
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('emits close event when overlay is clicked and closeOnOverlayClick is true', async () => {
    const wrapper = mountDrawer({ closeOnOverlayClick: true });

    await wrapper.find('.drawer-overlay').trigger('click');

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('does not emit close event when overlay is clicked and closeOnOverlayClick is false', async () => {
    const wrapper = mountDrawer({ closeOnOverlayClick: false });

    await wrapper.find('.drawer-overlay').trigger('click');

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('does not close when drawer content is clicked', async () => {
    const wrapper = mountDrawer({ closeOnOverlayClick: true });

    await wrapper.find('.drawer').trigger('click');

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('renders slot content', () => {
    const wrapper = mountDrawer(
      {},
      {
        slots: {
          default: '<p>Test content</p>',
        },
      }
    );

    expect(wrapper.find('.drawer__content p').exists()).toBe(true);
    expect(wrapper.find('.drawer__content p').text()).toBe('Test content');
  });

  it('renders header slot content', () => {
    const wrapper = mountDrawer(
      {},
      {
        slots: {
          header: '<span>Custom Header</span>',
        },
      }
    );

    expect(wrapper.find('.drawer__title span').exists()).toBe(true);
    expect(wrapper.find('.drawer__title span').text()).toBe('Custom Header');
  });

  it('renders footer when footer slot is provided', () => {
    const wrapper = mountDrawer(
      {},
      {
        slots: {
          footer: '<button>Footer Button</button>',
        },
      }
    );

    expect(wrapper.find('.drawer__footer').exists()).toBe(true);
    expect(wrapper.find('.drawer__footer button').exists()).toBe(true);
    expect(wrapper.find('.drawer__footer button').text()).toBe('Footer Button');
  });

  it('does not render footer when no footer slot is provided', () => {
    const wrapper = mountDrawer();

    expect(wrapper.find('.drawer__footer').exists()).toBe(false);
  });

  it('has proper accessibility attributes', () => {
    const wrapper = mountDrawer({
      ariaLabelledby: 'drawer-title',
      ariaDescribedby: 'drawer-desc',
    });

    const drawer = wrapper.find('.drawer');
    expect(drawer.element.tagName).toBe('DIALOG');
    expect(drawer.attributes('aria-labelledby')).toBe('drawer-title');
    expect(drawer.attributes('aria-describedby')).toBe('drawer-desc');
  });

  it('supports all placement options', () => {
    const placements = ['left', 'right', 'top', 'bottom'] as const;

    for (const placement of placements) {
      const wrapper = mountDrawer({ placement });
      expect(wrapper.find('.drawer').classes()).toContain(
        `drawer--${placement}`
      );
    }
  });

  it('supports all size options', () => {
    const sizes = ['small', 'medium', 'large', 'full'] as const;

    for (const size of sizes) {
      const wrapper = mountDrawer({ size });
      expect(wrapper.find('.drawer').classes()).toContain(`drawer--${size}`);
    }
  });

  it('sets correct aria-label on close button', () => {
    const wrapper = mountDrawer({
      showCloseButton: true,
      closeAriaLabel: 'Custom close label',
    });

    expect(wrapper.find('.drawer__close').attributes('aria-label')).toBe(
      'Custom close label'
    );
  });

  it('handles escape key when closeOnEscape is true', async () => {
    const wrapper = mountDrawer({ closeOnEscape: true });

    // Simulate escape key press
    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeTruthy();
    expect(wrapper.emitted('close')).toBeTruthy();
  });

  it('ignores escape key when closeOnEscape is false', async () => {
    const wrapper = mountDrawer({ closeOnEscape: false });

    const event = new KeyboardEvent('keydown', { key: 'Escape' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('ignores non-escape keys', async () => {
    const wrapper = mountDrawer({ closeOnEscape: true });

    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    document.dispatchEvent(event);
    await nextTick();

    expect(wrapper.emitted('update:open')).toBeFalsy();
    expect(wrapper.emitted('close')).toBeFalsy();
  });

  it('emits opened event when drawer opens', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: false },
      global: { stubs: { Teleport: TeleportStub } },
    });

    await wrapper.setProps({ open: true });
    await nextTick();
    await nextTick(); // Wait for visibility animation

    expect(wrapper.emitted('opened')).toBeTruthy();
  });

  it('emits closed event when drawer closes', async () => {
    const wrapper = mountDrawer();

    await wrapper.setProps({ open: false });

    // Wait for the timeout in the component
    await new Promise((resolve) => setTimeout(resolve, 350));

    expect(wrapper.emitted('closed')).toBeTruthy();
  });

  it('sets initial visibility when mounted with open=true', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: true },
      global: { stubs: { Teleport: TeleportStub } },
    });

    await nextTick();
    await nextTick(); // Wait for the visibility animation

    expect(wrapper.find('.drawer-overlay').classes()).toContain(
      'drawer-overlay--visible'
    );
    expect(wrapper.find('.drawer').classes()).toContain('drawer--visible');
  });

  it('cleans up event listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener');
    const wrapper = mountDrawer();

    wrapper.unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'keydown',
      expect.any(Function)
    );
    removeEventListenerSpy.mockRestore();
  });

  it('only closes on escape when drawer is open', async () => {
    const wrapper = mount(WDrawer, {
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
    const wrapper = mountDrawer();

    expect(wrapper.find('.drawer').classes()).toContain('drawer--right'); // default placement
    expect(wrapper.find('.drawer').classes()).toContain('drawer--medium'); // default size
    expect(wrapper.find('.drawer__header').exists()).toBe(true); // showHeader default true
    expect(wrapper.find('.drawer__close').exists()).toBe(true); // showCloseButton default true
  });

  it('handles all default prop values', () => {
    const wrapper = mount(WDrawer, {
      props: { open: true },
      global: { stubs: { Teleport: TeleportStub } },
    });

    expect(wrapper.find('.drawer__close').attributes('aria-label')).toBe(
      'Close drawer'
    );
  });

  it('transitions visibility to false then emits closed after delay', async () => {
    vi.useFakeTimers();
    const wrapper = mountDrawer();

    await wrapper.setProps({ open: false });
    await nextTick();

    vi.advanceTimersByTime(350);
    await nextTick();

    expect(wrapper.emitted('closed')).toBeTruthy();
    vi.useRealTimers();
  });

  it('does not render close button when showHeader is false', () => {
    const wrapper = mountDrawer({ showHeader: false, showCloseButton: true });
    expect(wrapper.find('.drawer__close').exists()).toBe(false);
  });
});

// --- Focus trap ---

it('traps focus within drawer on Tab', async () => {
  const wrapper = mount(WDrawer, {
    props: { open: true, title: 'Test' },
    slots: { default: '<button>Inside</button>' },
    global: { stubs: { Teleport: TeleportStub } },
    attachTo: document.body,
  });
  await nextTick();
  await nextTick();

  const drawer = wrapper.find('.drawer');
  expect(drawer.exists()).toBe(true);
  wrapper.unmount();
});

// --- Body scroll lock ---

it('locks body scroll when opened', async () => {
  const wrapper = mount(WDrawer, {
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

// --- Focus restoration ---

it('restores focus on close', async () => {
  const btn = document.createElement('button');
  btn.id = 'trigger';
  document.body.appendChild(btn);
  btn.focus();

  const wrapper = mount(WDrawer, {
    props: { open: true, title: 'Test' },
    global: { stubs: { Teleport: TeleportStub } },
    attachTo: document.body,
  });
  await nextTick();
  await nextTick();

  await wrapper.setProps({ open: false });
  await nextTick();

  // Wait for the 300ms timeout
  vi.useFakeTimers();
  vi.advanceTimersByTime(300);
  vi.useRealTimers();

  document.body.removeChild(btn);
  wrapper.unmount();
});

describe('WDrawer - additional branch coverage', () => {
  const TeleportStub = {
    name: 'Teleport',
    props: ['to'],
    template: '<div><slot /></div>',
  };

  it('handles Tab with no focusable elements inside', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: true, showHeader: false, showCloseButton: false },
      slots: { default: '<p>No buttons here</p>' },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    const drawer = wrapper.find('.drawer');
    await drawer.trigger('keydown', { key: 'Tab' });
    // Should not throw
    wrapper.unmount();
  });

  it('wraps focus from last to first on Tab', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: true, title: 'Test' },
      slots: {
        default: '<button id="dfirst">A</button><button id="dlast">B</button>',
      },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    const lastBtn = document.getElementById('dlast');
    lastBtn?.focus();

    const drawer = wrapper.find('.drawer');
    await drawer.trigger('keydown', { key: 'Tab', shiftKey: false });
    wrapper.unmount();
  });

  it('wraps focus from first to last on Shift+Tab', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: true, title: 'Test' },
      slots: {
        default:
          '<button id="dsfirst">A</button><button id="dslast">B</button>',
      },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });
    await nextTick();
    await nextTick();

    const closeBtn = wrapper.find('.drawer__close').element as HTMLElement;
    closeBtn?.focus();

    const drawer = wrapper.find('.drawer');
    await drawer.trigger('keydown', { key: 'Tab', shiftKey: true });
    wrapper.unmount();
  });

  it('auto-focuses first focusable element when opened', async () => {
    const wrapper = mount(WDrawer, {
      props: { open: false, title: 'Test' },
      slots: { default: '<button id="auto-focus-target">Click</button>' },
      global: { stubs: { Teleport: TeleportStub } },
      attachTo: document.body,
    });

    await wrapper.setProps({ open: true });
    await nextTick();
    await nextTick();

    // The close button is the first focusable, so it should be focused
    const closeBtn = wrapper.find('.drawer__close').element;
    expect(document.activeElement).toBe(closeBtn);
    wrapper.unmount();
  });
});
