import { mount } from '@vue/test-utils';
import WTextBlock from './WTextBlock.vue';

describe('WTextBlock', () => {
  // --- Default rendering ---

  it('renders as a p element by default', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Hello' } });
    expect(wrapper.find('p').exists()).toBe(true);
    expect(wrapper.find('p').text()).toBe('Hello');
  });

  it('has root class', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).toContain('w-text-block');
  });

  // --- Polymorphic element ---

  it('renders as each supported element', () => {
    const elements = [
      'h1',
      'h2',
      'h3',
      'h4',
      'h5',
      'h6',
      'p',
      'div',
      'span',
      'label',
      'legend',
    ] as const;
    for (const el of elements) {
      const wrapper = mount(WTextBlock, {
        props: { as: el },
        slots: { default: 'Content' },
      });
      expect(wrapper.find(el).exists()).toBe(true);
    }
  });

  // --- Size ---

  it('defaults to medium size', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).toContain('w-text-block--size-medium');
  });

  it('applies all size classes', () => {
    const sizes = [
      'xs',
      'small',
      'medium',
      'large',
      'xl',
      '2xl',
      '3xl',
    ] as const;
    for (const size of sizes) {
      const wrapper = mount(WTextBlock, {
        props: { size },
        slots: { default: 'Text' },
      });
      expect(wrapper.classes()).toContain(`w-text-block--size-${size}`);
    }
  });

  // --- Weight ---

  it('defaults to regular weight', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).toContain('w-text-block--weight-regular');
  });

  it('applies all weight classes', () => {
    const weights = ['regular', 'medium', 'semibold', 'bold'] as const;
    for (const weight of weights) {
      const wrapper = mount(WTextBlock, {
        props: { weight },
        slots: { default: 'Text' },
      });
      expect(wrapper.classes()).toContain(`w-text-block--weight-${weight}`);
    }
  });

  // --- Alignment ---

  it('defaults to left alignment', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).toContain('w-text-block--align-left');
  });

  it('applies center alignment', () => {
    const wrapper = mount(WTextBlock, {
      props: { align: 'center' },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--align-center');
  });

  it('applies right alignment', () => {
    const wrapper = mount(WTextBlock, {
      props: { align: 'right' },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--align-right');
  });

  // --- Transform ---

  it('does not apply transform class by default', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).not.toContain('w-text-block--uppercase');
    expect(wrapper.classes()).not.toContain('w-text-block--lowercase');
    expect(wrapper.classes()).not.toContain('w-text-block--capitalize');
  });

  it('applies uppercase transform', () => {
    const wrapper = mount(WTextBlock, {
      props: { transform: 'uppercase' },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--uppercase');
  });

  it('applies lowercase transform', () => {
    const wrapper = mount(WTextBlock, {
      props: { transform: 'lowercase' },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--lowercase');
  });

  it('applies capitalize transform', () => {
    const wrapper = mount(WTextBlock, {
      props: { transform: 'capitalize' },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--capitalize');
  });

  // --- noCrop ---

  it('does not apply no-crop class by default', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).not.toContain('w-text-block--no-crop');
  });

  it('applies no-crop class when noCrop is true', () => {
    const wrapper = mount(WTextBlock, {
      props: { noCrop: true },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--no-crop');
  });

  // --- Truncation (maxLines) ---

  it('does not apply truncation by default', () => {
    const wrapper = mount(WTextBlock, { slots: { default: 'Text' } });
    expect(wrapper.classes()).not.toContain('w-text-block--truncate');
    expect(wrapper.attributes('style')).toBeUndefined();
  });

  it('applies truncation class and styles when maxLines is set', () => {
    const wrapper = mount(WTextBlock, {
      props: { maxLines: 3 },
      slots: { default: 'Long text content' },
    });
    expect(wrapper.classes()).toContain('w-text-block--truncate');
    const style = wrapper.attributes('style') || '';
    expect(style).toContain('overflow: hidden');
  });

  it('does not truncate when maxLines is 0', () => {
    const wrapper = mount(WTextBlock, {
      props: { maxLines: 0 },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).not.toContain('w-text-block--truncate');
  });

  it('applies single line truncation', () => {
    const wrapper = mount(WTextBlock, {
      props: { maxLines: 1 },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--truncate');
    const style = wrapper.attributes('style') || '';
    expect(style).toContain('overflow: hidden');
  });

  // --- Slot content ---

  it('renders slot content', () => {
    const wrapper = mount(WTextBlock, {
      slots: { default: 'Simple text' },
    });
    expect(wrapper.text()).toBe('Simple text');
  });

  it('renders HTML slot content', () => {
    const wrapper = mount(WTextBlock, {
      slots: { default: '<strong>Bold</strong> text' },
    });
    expect(wrapper.find('strong').exists()).toBe(true);
    expect(wrapper.text()).toBe('Bold text');
  });

  // --- Combined props ---

  it('combines element, size, weight, and alignment', () => {
    const wrapper = mount(WTextBlock, {
      props: { as: 'h2', size: 'xl', weight: 'bold', align: 'center' },
      slots: { default: 'Heading' },
    });
    expect(wrapper.find('h2').exists()).toBe(true);
    expect(wrapper.classes()).toContain('w-text-block--size-xl');
    expect(wrapper.classes()).toContain('w-text-block--weight-bold');
    expect(wrapper.classes()).toContain('w-text-block--align-center');
  });

  it('combines noCrop with transform and truncation', () => {
    const wrapper = mount(WTextBlock, {
      props: { noCrop: true, transform: 'uppercase', maxLines: 2 },
      slots: { default: 'Text' },
    });
    expect(wrapper.classes()).toContain('w-text-block--no-crop');
    expect(wrapper.classes()).toContain('w-text-block--uppercase');
    expect(wrapper.classes()).toContain('w-text-block--truncate');
  });
});
