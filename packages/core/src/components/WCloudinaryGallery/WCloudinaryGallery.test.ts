import { mount } from '@vue/test-utils';
import WCloudinaryGallery from './WCloudinaryGallery.vue';
import { CLOUDINARY_CONFIG_KEY } from '../../composables/useCloudinaryProvider';
import WCloudinary from '../WCloudinary/WCloudinary.vue';

const images = [
  { publicId: 'samples/one', alt: 'Image 1' },
  { publicId: 'samples/two', alt: 'Image 2' },
  {
    publicId: 'samples/three',
    alt: 'Image 3',
    thumbnailPublicId: 'samples/three-thumb',
  },
];

const globalProvide = {
  [CLOUDINARY_CONFIG_KEY as symbol]: {
    cloudName: 'demo',
    defaultFormat: 'auto',
    defaultQuality: 'auto',
  },
};

function mountGallery(props = {}) {
  return mount(WCloudinaryGallery, {
    props: { images, ...props },
    global: { provide: globalProvide },
  });
}

describe('WCloudinaryGallery', () => {
  it('renders the gallery container', () => {
    const wrapper = mountGallery();
    expect(wrapper.find('.image-gallery').exists()).toBe(true);
  });

  it('applies default aria-label', () => {
    const wrapper = mountGallery();
    expect(wrapper.find('.image-gallery').attributes('aria-label')).toBe(
      'Image gallery'
    );
  });

  it('renders WCloudinary for the main image', () => {
    const wrapper = mountGallery();
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.exists()).toBe(true);
    expect(cloudinary.props('publicId')).toBe('samples/one');
    expect(cloudinary.props('alt')).toBe('Image 1');
  });

  it('uses global cloudName from provider', () => {
    const wrapper = mountGallery();
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('cloudName')).toBe('demo');
  });

  it('overrides cloudName with prop', () => {
    const wrapper = mountGallery({ cloudName: 'custom' });
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('cloudName')).toBe('custom');
  });

  it('passes width, height, crop to WCloudinary', () => {
    const wrapper = mountGallery({ width: 800, height: 600, crop: 'fill' });
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('width')).toBe(800);
    expect(cloudinary.props('height')).toBe(600);
    expect(cloudinary.props('crop')).toBe('fill');
  });

  it('respects startIndex prop', () => {
    const wrapper = mountGallery({ startIndex: 1 });
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/two');
  });

  it('renders navigation arrows when multiple images', () => {
    const wrapper = mountGallery();
    expect(wrapper.findAll('.image-gallery__nav')).toHaveLength(2);
  });

  it('does not render arrows for single image', () => {
    const wrapper = mount(WCloudinaryGallery, {
      props: { images: [images[0]] },
      global: { provide: globalProvide },
    });
    expect(wrapper.findAll('.image-gallery__nav')).toHaveLength(0);
  });

  it('navigates to next image', async () => {
    const wrapper = mountGallery();
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/two');
  });

  it('navigates to previous image', async () => {
    const wrapper = mountGallery({ startIndex: 1 });
    await wrapper.find('.image-gallery__nav--prev').trigger('click');
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/one');
  });

  it('loops when enabled', async () => {
    const wrapper = mountGallery({ startIndex: 2, loop: true });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/one');
  });

  it('does not loop when disabled', async () => {
    const wrapper = mountGallery({ startIndex: 2, loop: false });
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/three');
  });

  it('renders thumbnails by default', () => {
    const wrapper = mountGallery();
    expect(wrapper.findAll('.image-gallery__thumb')).toHaveLength(3);
  });

  it('hides thumbnails when showThumbnails is false', () => {
    const wrapper = mountGallery({ showThumbnails: false });
    expect(wrapper.find('.image-gallery__thumbnails').exists()).toBe(false);
  });

  it('marks active thumbnail', () => {
    const wrapper = mountGallery();
    const thumbs = wrapper.findAll('.image-gallery__thumb');
    expect(thumbs[0].classes()).toContain('image-gallery__thumb--active');
  });

  it('navigates on thumbnail click', async () => {
    const wrapper = mountGallery();
    await wrapper.findAll('.image-gallery__thumb')[2].trigger('click');
    const cloudinary = wrapper.findComponent(WCloudinary);
    expect(cloudinary.props('publicId')).toBe('samples/three');
  });

  it('uses thumbnailPublicId when provided', () => {
    const wrapper = mountGallery();
    const thumbCloudinary = wrapper
      .findAll('.image-gallery__thumb')[2]
      .findComponent(WCloudinary);
    expect(thumbCloudinary.props('publicId')).toBe('samples/three-thumb');
  });

  it('falls back to publicId for thumbnails', () => {
    const wrapper = mountGallery();
    const thumbCloudinary = wrapper
      .findAll('.image-gallery__thumb')[0]
      .findComponent(WCloudinary);
    expect(thumbCloudinary.props('publicId')).toBe('samples/one');
  });

  it('shows counter when enabled', () => {
    const wrapper = mountGallery({ showCounter: true });
    expect(wrapper.find('.image-gallery__counter').text()).toBe('1 / 3');
  });

  it('hides counter by default', () => {
    const wrapper = mountGallery();
    expect(wrapper.find('.image-gallery__counter').exists()).toBe(false);
  });

  it('emits change on navigation', async () => {
    const wrapper = mountGallery();
    await wrapper.find('.image-gallery__nav--next').trigger('click');
    expect(wrapper.emitted('change')).toBeTruthy();
    expect(wrapper.emitted('change')![0]).toEqual([1]);
  });

  it('disables prev at start without loop', () => {
    const wrapper = mountGallery({ loop: false });
    expect(
      wrapper.find('.image-gallery__nav--prev').attributes('disabled')
    ).toBeDefined();
  });

  it('does not disable prev at start with loop', () => {
    const wrapper = mountGallery({ loop: true });
    expect(
      wrapper.find('.image-gallery__nav--prev').attributes('disabled')
    ).toBeUndefined();
  });
});
