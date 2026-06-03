import { mount } from '@vue/test-utils';
import WImageGallery from './WImageGallery.vue';

const images = [
  { src: '/img1.jpg', alt: 'Image 1' },
  { src: '/img2.jpg', alt: 'Image 2' },
  { src: '/img3.jpg', alt: 'Image 3', thumbnail: '/thumb3.jpg' },
];

describe('WImageGallery', () => {
  it('renders the gallery container', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    expect(wrapper.find('.image-gallery').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    expect(wrapper.find('.image-gallery').attributes('aria-label')).toBe(
      'Image gallery'
    );
  });

  it('renders the main image with first image by default', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img1.jpg');
    expect(mainImage.props('alt')).toBe('Image 1');
  });

  it('respects startIndex prop', () => {
    const wrapper = mount(WImageGallery, { props: { images, startIndex: 1 } });
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img2.jpg');
  });

  it('renders navigation arrows when multiple images', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    expect(wrapper.findAll('.image-gallery__nav')).toHaveLength(2);
  });

  it('does not render navigation arrows for single image', () => {
    const wrapper = mount(WImageGallery, { props: { images: [images[0]] } });
    expect(wrapper.findAll('.image-gallery__nav')).toHaveLength(0);
  });

  it('disables prev button at first image when not looping', () => {
    const wrapper = mount(WImageGallery, { props: { images, loop: false } });
    const prevBtn = wrapper.find('.image-gallery__nav--prev');
    expect(prevBtn.attributes('disabled')).toBeDefined();
  });

  it('does not disable prev button at first image when looping', () => {
    const wrapper = mount(WImageGallery, { props: { images, loop: true } });
    const prevBtn = wrapper.find('.image-gallery__nav--prev');
    expect(prevBtn.attributes('disabled')).toBeUndefined();
  });

  it('navigates to next image on next click', async () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img2.jpg');
  });

  it('navigates to previous image on prev click', async () => {
    const wrapper = mount(WImageGallery, { props: { images, startIndex: 1 } });
    await wrapper.find('.image-gallery__nav--prev').trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img1.jpg');
  });

  it('loops to last image when prev clicked at start with loop enabled', async () => {
    const wrapper = mount(WImageGallery, { props: { images, loop: true } });
    await wrapper.find('.image-gallery__nav--prev').trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img3.jpg');
  });

  it('loops to first image when next clicked at end with loop enabled', async () => {
    const wrapper = mount(WImageGallery, {
      props: { images, startIndex: 2, loop: true },
    });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img1.jpg');
  });

  it('does not advance past last image without loop', async () => {
    const wrapper = mount(WImageGallery, {
      props: { images, startIndex: 2, loop: false },
    });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img3.jpg');
  });

  it('renders thumbnails by default', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    expect(wrapper.findAll('.image-gallery__thumb')).toHaveLength(3);
  });

  it('hides thumbnails when showThumbnails is false', () => {
    const wrapper = mount(WImageGallery, {
      props: { images, showThumbnails: false },
    });
    expect(wrapper.find('.image-gallery__thumbnails').exists()).toBe(false);
  });

  it('marks active thumbnail', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    const thumbs = wrapper.findAll('.image-gallery__thumb');
    expect(thumbs[0].classes()).toContain('image-gallery__thumb--active');
  });

  it('navigates on thumbnail click', async () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    await wrapper.findAll('.image-gallery__thumb')[2].trigger('click');
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('src')).toBe('/img3.jpg');
  });

  it('uses thumbnail src when provided', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    const thumbImgs = wrapper.findAll('.image-gallery__thumb-img');
    expect(thumbImgs[2].attributes('src')).toBe('/thumb3.jpg');
  });

  it('falls back to src when no thumbnail provided', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    const thumbImgs = wrapper.findAll('.image-gallery__thumb-img');
    expect(thumbImgs[0].attributes('src')).toBe('/img1.jpg');
  });

  it('shows counter when showCounter is true', () => {
    const wrapper = mount(WImageGallery, {
      props: { images, showCounter: true },
    });
    expect(wrapper.find('.image-gallery__counter').text()).toBe('1 / 3');
  });

  it('hides counter by default', () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    expect(wrapper.find('.image-gallery__counter').exists()).toBe(false);
  });

  it('emits change event on navigation', async () => {
    const wrapper = mount(WImageGallery, { props: { images } });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0]).toEqual([1]);
  });

  it('applies custom aspect ratio', () => {
    const wrapper = mount(WImageGallery, {
      props: { images, aspectRatio: '16/9' },
    });
    const mainImage = wrapper.findComponent({ name: 'WImage' });
    expect(mainImage.props('aspectRatio')).toBe('16/9');
  });

  it('does not show thumbnails for single image', () => {
    const wrapper = mount(WImageGallery, { props: { images: [images[0]] } });
    expect(wrapper.find('.image-gallery__thumbnails').exists()).toBe(false);
  });
});
