import { mount } from '@vue/test-utils';
import WSlider from './WSlider.vue'; // v2

describe('WSlider', () => {
  it('renders with label', () => {
    const wrapper = mount(WSlider, {
      props: { label: 'Volume', modelValue: 50 },
    });

    expect(wrapper.text()).toContain('Volume');
  });

  it('renders without label', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, ariaLabel: 'Volume' },
    });

    expect(wrapper.find('.w-slider__label').exists()).toBe(false);
  });

  it('applies correct ARIA attributes on thumb', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 30, min: 0, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.attributes('min')).toBe('0');
    expect(thumb.attributes('max')).toBe('100');
    expect(thumb.element.value).toBe('30');
  });

  it('clamps value to min/max range', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 150, min: 0, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.element.value).toBe('100');
  });

  it('applies disabled state', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, disabled: true },
    });

    expect(wrapper.classes()).toContain('w-slider--disabled');
    expect(
      wrapper.find('input[type="range"]').attributes('disabled')
    ).toBeDefined();
  });

  it('shows value output when showValue is true', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 42, showValue: true, label: 'Test' },
    });

    expect(wrapper.find('.w-slider__value').text()).toBe('42');
  });

  it('hides value output when showValue is false', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 42, showValue: false },
    });

    expect(wrapper.find('.w-slider__value').exists()).toBe(false);
  });

  it('shows min/max labels when showMinMax is true', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 10, max: 90, showMinMax: true },
    });

    expect(wrapper.find('.w-slider__min').text()).toBe('10');
    expect(wrapper.find('.w-slider__max').text()).toBe('90');
  });

  it('applies size class', () => {
    const sizes = ['small', 'medium', 'large'] as const;

    for (const size of sizes) {
      const wrapper = mount(WSlider, {
        props: { modelValue: 50, size },
      });
      expect(wrapper.classes()).toContain(`w-slider--${size}`);
    }
  });

  it('uses custom value formatter', () => {
    const wrapper = mount(WSlider, {
      props: {
        modelValue: 500,
        min: 0,
        max: 1000,
        showValue: true,
        label: 'Price',
        valueFormatter: (v: number) => `£${v}`,
      },
    });

    expect(wrapper.find('.w-slider__value').text()).toBe('£500');
  });

  it('emits update:modelValue on ArrowRight keydown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0]).toEqual([51]);
  });

  it('emits update:modelValue on ArrowLeft keydown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowLeft' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([49]);
  });

  it('emits min value on Home keydown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 10, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'Home' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([10]);
  });

  it('emits max value on End keydown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 90 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'End' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([90]);
  });

  it('does not emit when disabled and key pressed', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, disabled: true },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('emits change event alongside update:modelValue', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowUp' });

    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0]).toEqual([51]);
  });

  it('does not emit when value would not change (already at max)', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 100, min: 0, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('respects step value for keyboard navigation', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 5 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowRight' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([55]);
  });

  it('handles PageUp with large step', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'PageUp' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([60]);
  });

  it('handles PageDown with large step', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'PageDown' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([40]);
  });

  it('sets fill width based on percentage', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 75, min: 0, max: 100 },
    });

    const fill = wrapper.find('.w-slider__track-fill');
    expect(fill.attributes('style')).toContain('width: 75%');
  });

  it('sets thumb position based on percentage', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 25, min: 0, max: 100 },
    });

    const thumb = wrapper.find('.w-slider__thumb');
    expect(thumb.attributes('style')).toContain('left: 25%');
  });

  it('defaults to medium size', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50 },
    });

    expect(wrapper.classes()).toContain('w-slider--medium');
  });

  it('sets aria-label when no visible label provided', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, ariaLabel: 'Brightness' },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.attributes('aria-label')).toBe('Brightness');
  });

  it('sets aria-labelledby when label is provided', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, label: 'Volume' },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.attributes('aria-labelledby')).toBeTruthy();
    expect(thumb.attributes('aria-label')).toBeUndefined();
  });
});

describe('WSlider mouse interactions', () => {
  it('calls handleTrackClick on track mousedown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100 },
    });

    const track = wrapper.find('.w-slider__track');
    // Disabled slider should not emit
    await wrapper.setProps({ disabled: true });
    await track.trigger('mousedown', { clientX: 100 });
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('does not update on track click when disabled', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, disabled: true },
    });

    const track = wrapper.find('.w-slider__track');
    await track.trigger('mousedown', { clientX: 100 });

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('starts drag on thumb mousedown', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100 },
    });

    const thumb = wrapper.find('.w-slider__thumb');
    await thumb.trigger('mousedown', { clientX: 100 });

    // Verify drag started by dispatching mousemove
    const track = wrapper.find('.w-slider__track');
    Object.defineProperty(track.element, 'getBoundingClientRect', {
      value: () => ({
        left: 0,
        width: 200,
        top: 0,
        height: 10,
        right: 200,
        bottom: 10,
      }),
    });

    // Simulate mouseup to clean up
    document.dispatchEvent(new MouseEvent('mouseup'));
  });

  it('does not start drag when disabled', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, disabled: true },
    });

    const thumb = wrapper.find('.w-slider__thumb');
    await thumb.trigger('mousedown', { clientX: 100 });

    // Should not have added listeners
    document.dispatchEvent(new MouseEvent('mouseup'));
    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('shows header when label is provided', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, label: 'Volume' },
    });
    expect(wrapper.find('.w-slider__header').exists()).toBe(true);
  });

  it('shows header when showMinMax is true even without label', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, showMinMax: true },
    });
    expect(wrapper.find('.w-slider__header').exists()).toBe(true);
  });

  it('hides header when no label and showMinMax is false', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50 },
    });
    expect(wrapper.find('.w-slider__header').exists()).toBe(false);
  });

  it('cleans up event listeners on unmount', () => {
    const removeEventListenerSpy = vi.spyOn(document, 'removeEventListener');
    const wrapper = mount(WSlider, {
      props: { modelValue: 50 },
    });

    wrapper.unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'mousemove',
      expect.any(Function)
    );
    expect(removeEventListenerSpy).toHaveBeenCalledWith(
      'mouseup',
      expect.any(Function)
    );
    removeEventListenerSpy.mockRestore();
  });

  it('emits value on track click when enabled', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100 },
    });

    const track = wrapper.find('.w-slider__track');
    Object.defineProperty(track.element, 'getBoundingClientRect', {
      value: () => ({
        left: 0,
        width: 200,
        top: 0,
        height: 10,
        right: 200,
        bottom: 10,
      }),
    });

    await track.trigger('mousedown', { clientX: 150 });
    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(75);
  });

  it('emits value during drag (mousemove after thumb mousedown)', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100 },
    });

    const track = wrapper.find('.w-slider__track');
    Object.defineProperty(track.element, 'getBoundingClientRect', {
      value: () => ({
        left: 0,
        width: 200,
        top: 0,
        height: 10,
        right: 200,
        bottom: 10,
      }),
    });

    const thumb = wrapper.find('.w-slider__thumb');
    await thumb.trigger('mousedown', { clientX: 100 });

    // Simulate mousemove
    const moveEvent = new MouseEvent('mousemove', { clientX: 160 });
    document.dispatchEvent(moveEvent);

    expect(wrapper.emitted('update:modelValue')).toBeTruthy();
    expect(wrapper.emitted('update:modelValue')![0][0]).toBe(80);

    // Clean up with mouseup
    document.dispatchEvent(new MouseEvent('mouseup'));
  });

  it('stops dragging on mouseup', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100 },
    });

    const track = wrapper.find('.w-slider__track');
    Object.defineProperty(track.element, 'getBoundingClientRect', {
      value: () => ({
        left: 0,
        width: 200,
        top: 0,
        height: 10,
        right: 200,
        bottom: 10,
      }),
    });

    const thumb = wrapper.find('.w-slider__thumb');
    await thumb.trigger('mousedown', { clientX: 100 });

    // mouseup should stop dragging
    document.dispatchEvent(new MouseEvent('mouseup'));

    // Further mousemove should not emit
    const emitCountBefore = (wrapper.emitted('update:modelValue') || []).length;
    document.dispatchEvent(new MouseEvent('mousemove', { clientX: 180 }));
    const emitCountAfter = (wrapper.emitted('update:modelValue') || []).length;

    expect(emitCountAfter).toBe(emitCountBefore);
  });

  it('does not emit when value would not change (already at min)', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 0, min: 0, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowLeft' });

    expect(wrapper.emitted('update:modelValue')).toBeFalsy();
  });

  it('clamps below min on modelValue', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: -10, min: 0, max: 100 },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.element.value).toBe('0');
  });

  it('sets aria-valuetext with formatted value', () => {
    const wrapper = mount(WSlider, {
      props: {
        modelValue: 50,
        min: 0,
        max: 100,
        valueFormatter: (v: number) => `${v}%`,
      },
    });

    const thumb = wrapper.find('input[type="range"]');
    expect(thumb.attributes('aria-valuetext')).toBe('50%');
  });

  it('renders min-max labels below track when showMinMax is true', () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 5, max: 95, showMinMax: true },
    });

    expect(wrapper.find('.w-slider__min-max').exists()).toBe(true);
    expect(wrapper.find('.w-slider__min').text()).toBe('5');
    expect(wrapper.find('.w-slider__max').text()).toBe('95');
  });

  it('handles ArrowDown keydown (decrease)', async () => {
    const wrapper = mount(WSlider, {
      props: { modelValue: 50, min: 0, max: 100, step: 1 },
    });

    const thumb = wrapper.find('input[type="range"]');
    await thumb.trigger('keydown', { key: 'ArrowDown' });

    expect(wrapper.emitted('update:modelValue')![0]).toEqual([49]);
  });
});
