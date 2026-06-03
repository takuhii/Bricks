import { mount } from '@vue/test-utils';
import { defineComponent } from 'vue';
import { useCarousel } from './useCarousel';

function createWrapper(options = {}) {
  const TestComponent = defineComponent({
    setup() {
      const carousel = useCarousel({ totalItems: 5, ...options });
      return { ...carousel };
    },
    template: `
      <div>
        <div ref="trackRef" class="track">
          <div v-for="i in 5" :key="i" class="item">Item {{ i }}</div>
        </div>
        <button class="prev" @click="prev">Prev</button>
        <button class="next" @click="next">Next</button>
      </div>
    `,
  });

  return mount(TestComponent, { attachTo: document.body });
}

describe('useCarousel', () => {
  it('initialises with startIndex 0 by default', () => {
    const wrapper = createWrapper();
    expect(wrapper.vm.activeIndex).toBe(0);
  });

  it('initialises with custom startIndex', () => {
    const wrapper = createWrapper({ startIndex: 2 });
    expect(wrapper.vm.activeIndex).toBe(2);
  });

  it('advances to next item', async () => {
    const wrapper = createWrapper();
    await wrapper.find('.next').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(1);
  });

  it('goes to previous item', async () => {
    const wrapper = createWrapper({ startIndex: 2 });
    await wrapper.find('.prev').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(1);
  });

  it('does not go below 0 without loop', async () => {
    const wrapper = createWrapper({ startIndex: 0 });
    await wrapper.find('.prev').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(0);
  });

  it('does not go above totalItems - 1 without loop', async () => {
    const wrapper = createWrapper({ startIndex: 4 });
    await wrapper.find('.next').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(4);
  });

  it('loops to first item when at end with loop enabled', async () => {
    const wrapper = createWrapper({ startIndex: 4, loop: true });
    await wrapper.find('.next').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(0);
  });

  it('loops to last item when at start with loop enabled', async () => {
    const wrapper = createWrapper({ startIndex: 0, loop: true });
    await wrapper.find('.prev').trigger('click');
    expect(wrapper.vm.activeIndex).toBe(4);
  });

  it('goTo navigates to specific index', () => {
    const wrapper = createWrapper();
    wrapper.vm.goTo(3);
    expect(wrapper.vm.activeIndex).toBe(3);
  });

  it('goTo does not navigate to invalid index', () => {
    const wrapper = createWrapper({ startIndex: 2 });
    wrapper.vm.goTo(-1);
    expect(wrapper.vm.activeIndex).toBe(2);
    wrapper.vm.goTo(10);
    expect(wrapper.vm.activeIndex).toBe(2);
  });

  it('canGoPrev returns false at start without loop', () => {
    const wrapper = createWrapper({ startIndex: 0 });
    expect(wrapper.vm.canGoPrev()).toBe(false);
  });

  it('canGoPrev returns true when not at start', () => {
    const wrapper = createWrapper({ startIndex: 2 });
    expect(wrapper.vm.canGoPrev()).toBe(true);
  });

  it('canGoPrev returns true at start with loop', () => {
    const wrapper = createWrapper({ startIndex: 0, loop: true });
    expect(wrapper.vm.canGoPrev()).toBe(true);
  });

  it('canGoNext returns false at end without loop', () => {
    const wrapper = createWrapper({ startIndex: 4 });
    expect(wrapper.vm.canGoNext()).toBe(false);
  });

  it('canGoNext returns true when not at end', () => {
    const wrapper = createWrapper({ startIndex: 2 });
    expect(wrapper.vm.canGoNext()).toBe(true);
  });

  it('canGoNext returns true at end with loop', () => {
    const wrapper = createWrapper({ startIndex: 4, loop: true });
    expect(wrapper.vm.canGoNext()).toBe(true);
  });

  it('exposes trackRef', () => {
    const wrapper = createWrapper();
    expect(wrapper.vm.trackRef).not.toBeNull();
  });

  it('exposes bindScroll and unbindScroll methods', () => {
    const wrapper = createWrapper();
    expect(typeof wrapper.vm.bindScroll).toBe('function');
    expect(typeof wrapper.vm.unbindScroll).toBe('function');
  });
});
