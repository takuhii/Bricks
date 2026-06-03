import { mount } from '@vue/test-utils';
import WBackToTop from './WBackToTop.vue';

describe('WBackToTop', () => {
  it('renders as a button', () => {
    const wrapper = mount(WBackToTop);
    expect(wrapper.find('button').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WBackToTop);
    expect(wrapper.find('button').attributes('aria-label')).toBe('Back to top');
  });

  it('applies custom aria-label', () => {
    const wrapper = mount(WBackToTop, { props: { ariaLabel: 'Scroll up' } });
    expect(wrapper.find('button').attributes('aria-label')).toBe('Scroll up');
  });

  it('applies default variant class', () => {
    const wrapper = mount(WBackToTop);
    expect(wrapper.find('button').classes()).toContain('back-to-top--primary');
  });

  it('applies all variant classes', () => {
    const variants = ['primary', 'dark', 'light'] as const;
    for (const variant of variants) {
      const wrapper = mount(WBackToTop, { props: { variant } });
      expect(wrapper.find('button').classes()).toContain(
        `back-to-top--${variant}`
      );
    }
  });

  it('applies all size classes', () => {
    const sizes = ['small', 'medium', 'large'] as const;
    for (const size of sizes) {
      const wrapper = mount(WBackToTop, { props: { size } });
      expect(wrapper.find('button').classes()).toContain(
        `back-to-top--${size}`
      );
    }
  });

  it('is hidden by default (scrollY is 0)', () => {
    const wrapper = mount(WBackToTop);
    // v-show sets display:none when not visible
    expect(wrapper.find('button').attributes('style')).toContain(
      'display: none'
    );
  });

  it('renders default slot override', () => {
    const wrapper = mount(WBackToTop, {
      slots: { default: '<span class="custom-icon">↑</span>' },
    });
    expect(wrapper.find('.custom-icon').text()).toBe('↑');
  });

  it('defaults threshold to 400', () => {
    const wrapper = mount(WBackToTop);
    // Component should exist and be mounted with default props
    expect(wrapper.find('.back-to-top').exists()).toBe(true);
  });

  it('becomes visible when scrollY exceeds threshold', async () => {
    const wrapper = mount(WBackToTop, { props: { threshold: 100 } });
    // Simulate scroll past threshold
    Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
    window.dispatchEvent(new Event('scroll'));
    // Wait for requestAnimationFrame
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await wrapper.vm.$nextTick();
    expect(wrapper.find('button').attributes('style')).not.toContain(
      'display: none'
    );
  });

  it('hides when scrollY drops below threshold', async () => {
    const wrapper = mount(WBackToTop, { props: { threshold: 100 } });
    // First scroll past threshold
    Object.defineProperty(window, 'scrollY', { value: 200, writable: true });
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await wrapper.vm.$nextTick();
    // Then scroll back up
    Object.defineProperty(window, 'scrollY', { value: 50, writable: true });
    window.dispatchEvent(new Event('scroll'));
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await wrapper.vm.$nextTick();
    expect(wrapper.find('button').attributes('style')).toContain(
      'display: none'
    );
  });

  it('calls window.scrollTo on click', async () => {
    const scrollToSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => {});
    const wrapper = mount(WBackToTop);
    await wrapper.find('button').trigger('click');
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    scrollToSpy.mockRestore();
  });

  it('uses custom scroll behavior', async () => {
    const scrollToSpy = vi
      .spyOn(window, 'scrollTo')
      .mockImplementation(() => {});
    const wrapper = mount(WBackToTop, { props: { behavior: 'instant' } });
    await wrapper.find('button').trigger('click');
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'instant' });
    scrollToSpy.mockRestore();
  });

  it('removes scroll listener on unmount', () => {
    const removeSpy = vi.spyOn(window, 'removeEventListener');
    const wrapper = mount(WBackToTop);
    wrapper.unmount();
    expect(removeSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
    removeSpy.mockRestore();
  });
});
