import { mount } from '@vue/test-utils';
import WImage from './WImage.vue';

describe('WImage', () => {
  it('renders with required props', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
      },
    });

    expect(wrapper.find('.image').exists()).toBe(true);
    expect(wrapper.find('img').attributes('src')).toBe('test.jpg');
    expect(wrapper.find('img').attributes('alt')).toBe('Test image');
  });

  it('applies object-fit classes correctly', () => {
    const fits = ['fill', 'contain', 'cover', 'none', 'scale-down'] as const;

    for (const fit of fits) {
      const wrapper = mount(WImage, {
        props: {
          src: 'test.jpg',
          alt: 'Test image',
          fit,
        },
      });

      expect(wrapper.find('.image').classes()).toContain(`image--${fit}`);
      expect(wrapper.find('img').classes()).toContain(`image__img--${fit}`);
    }
  });

  it('applies container styles when dimensions provided', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
        width: '300px',
        height: '200px',
      },
    });

    const container = wrapper.find('.image');
    expect(container.attributes('style')).toContain('width: 300px');
    expect(container.attributes('style')).toContain('height: 200px');
  });

  it('handles numeric width and height', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
        width: 300,
        height: 200,
      },
    });

    const container = wrapper.find('.image');
    expect(container.attributes('style')).toContain('width: 300px');
    expect(container.attributes('style')).toContain('height: 200px');
  });

  it('sets loading attribute correctly', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
        loading: 'eager',
      },
    });

    expect(wrapper.find('img').attributes('loading')).toBe('eager');
  });

  it('defaults to lazy loading', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
      },
    });

    expect(wrapper.find('img').attributes('loading')).toBe('lazy');
  });

  it('shows loading state initially', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
      },
    });

    expect(wrapper.find('.image--loading').exists()).toBe(true);
    expect(wrapper.find('.image__loading').exists()).toBe(true);
  });

  it('emits load event and hides loading state', async () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
      },
    });

    const img = wrapper.find('img');
    await img.trigger('load');

    expect(wrapper.emitted('load')).toBeTruthy();
    expect(wrapper.find('.image--loading').exists()).toBe(false);
  });

  it('emits error event and shows error state', async () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'invalid.jpg',
        alt: 'Test image',
      },
    });

    const img = wrapper.find('img');
    await img.trigger('error');

    expect(wrapper.emitted('error')).toBeTruthy();
    expect(wrapper.find('.image--error').exists()).toBe(true);
    expect(wrapper.find('.image__error').exists()).toBe(true);
  });

  it('renders custom error slot content', async () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'invalid.jpg',
        alt: 'Test image',
      },
      slots: {
        error: '<div class="custom-error">Custom error</div>',
      },
    });

    const img = wrapper.find('img');
    await img.trigger('error');

    expect(wrapper.find('.custom-error').exists()).toBe(true);
    expect(wrapper.find('.custom-error').text()).toBe('Custom error');
  });

  it('renders custom loading slot content', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
      },
      slots: {
        loading: '<div class="custom-loading">Loading...</div>',
      },
    });

    expect(wrapper.find('.custom-loading').exists()).toBe(true);
    expect(wrapper.find('.custom-loading').text()).toBe('Loading...');
  });

  it('applies aspect ratio to container styles', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
        aspectRatio: '16/9',
      },
    });

    const vm = wrapper.vm as any;
    expect(vm.containerStyles).toEqual({ aspectRatio: '16/9' });
  });

  it('combines aspect ratio with width and height', () => {
    const wrapper = mount(WImage, {
      props: {
        src: 'test.jpg',
        alt: 'Test image',
        width: '400px',
        aspectRatio: '4/3',
      },
    });

    const vm = wrapper.vm as any;
    expect(vm.containerStyles).toEqual({
      width: '400px',
      aspectRatio: '4/3',
    });
  });
});
