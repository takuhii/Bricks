import { mount } from '@vue/test-utils';
import WCloudinary from './WCloudinary.vue';
import { CLOUDINARY_CONFIG_KEY } from '../../composables/useCloudinaryProvider';

describe('WCloudinary', () => {
  const defaultProps = {
    cloudName: 'test-cloud',
    publicId: 'test-image',
    alt: 'Test image',
  };

  it('renders image by default', () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    expect(wrapper.find('img').exists()).toBe(true);
    expect(wrapper.find('img').attributes('alt')).toBe('Test image');
  });

  it('renders video when resourceType is video', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'video',
      },
    });

    expect(wrapper.find('video').exists()).toBe(true);
    expect(wrapper.find('video').attributes('controls')).toBeDefined();
  });

  it('renders document wrapper when resourceType is raw', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'raw',
      },
    });

    expect(wrapper.find('.w-cloudinary__document').exists()).toBe(true);
    expect(wrapper.find('object').exists()).toBe(true);
    expect(wrapper.find('object').attributes('type')).toBe('application/pdf');
  });

  it('generates correct Cloudinary URL', () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    const img = wrapper.find('img');
    expect(img.attributes('src')).toBe(
      'https://res.cloudinary.com/test-cloud/image/upload/f_auto,q_auto/test-image'
    );
  });

  it('generates URL with transformations', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        width: 400,
        height: 300,
        crop: 'fill',
        format: 'webp',
        quality: 'auto:good',
      },
    });

    const img = wrapper.find('img');
    const src = img.attributes('src');
    expect(src).toContain('w_400');
    expect(src).toContain('h_300');
    expect(src).toContain('c_fill');
    expect(src).toContain('f_webp');
    expect(src).toContain('q_auto:good');
  });

  it('includes custom transformations', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        transformations: 'e_grayscale,r_20',
      },
    });

    const img = wrapper.find('img');
    expect(img.attributes('src')).toContain('e_grayscale,r_20');
  });

  it('applies component classes for image', () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    const img = wrapper.find('img');
    expect(img.classes()).toContain('w-cloudinary');
    expect(img.classes()).toContain('w-cloudinary--image');
  });

  it('applies component classes for video', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video' as const },
    });

    const video = wrapper.find('video');
    expect(video.classes()).toContain('w-cloudinary');
    expect(video.classes()).toContain('w-cloudinary--video');
  });

  it('applies component classes for raw', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' as const },
    });

    const doc = wrapper.find('.w-cloudinary__document');
    expect(doc.classes()).toContain('w-cloudinary');
    expect(doc.classes()).toContain('w-cloudinary--raw');
    expect(doc.classes()).toContain('w-cloudinary__document');
  });

  it('sets loading attribute', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, loading: 'eager' as const },
    });

    expect(wrapper.find('img').attributes('loading')).toBe('eager');
  });

  it('defaults to lazy loading', () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    expect(wrapper.find('img').attributes('loading')).toBe('lazy');
  });

  it('emits load event on image', async () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    await wrapper.find('img').trigger('load');
    expect(wrapper.emitted('load')).toBeTruthy();
  });

  it('emits error event on image', async () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    await wrapper.find('img').trigger('error');
    expect(wrapper.emitted('error')).toBeTruthy();
  });

  it('does not render when cloudName or publicId is missing', () => {
    const originalWarn = console.warn;
    console.warn = vi.fn();

    const wrapperNoCloud = mount(WCloudinary, {
      props: { publicId: 'test', alt: 'Test' } as any,
    });

    const wrapperNoPublicId = mount(WCloudinary, {
      props: { cloudName: 'test', alt: 'Test' } as any,
    });

    expect(wrapperNoCloud.find('img').exists()).toBe(false);
    expect(wrapperNoPublicId.find('img').exists()).toBe(false);

    console.warn = originalWarn;
  });

  it('generates video URL correctly', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'video',
        format: 'mp4',
      },
    });

    const video = wrapper.find('video');
    expect(video.attributes('src')).toBe(
      'https://res.cloudinary.com/test-cloud/video/upload/f_mp4,q_auto/test-image'
    );
  });

  it('generates raw URL correctly in object element', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'raw',
        format: 'pdf',
      },
    });

    const obj = wrapper.find('object');
    expect(obj.attributes('data')).toBe(
      'https://res.cloudinary.com/test-cloud/raw/upload/f_pdf,q_auto/test-image'
    );
  });

  it('supports all format options', () => {
    const formats = [
      'auto',
      'webp',
      'jpg',
      'png',
      'gif',
      'svg',
      'mp4',
      'webm',
      'pdf',
    ] as const;

    for (const format of formats) {
      const wrapper = mount(WCloudinary, {
        props: { ...defaultProps, format },
      });

      const element = wrapper.find('img');
      expect(element.attributes('src')).toContain(`f_${format}`);
    }
  });

  it('supports numeric quality values', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, quality: 80 },
    });

    const img = wrapper.find('img');
    expect(img.attributes('src')).toContain('q_80');
  });

  it('defaults to auto format and quality', () => {
    const wrapper = mount(WCloudinary, {
      props: defaultProps,
    });

    const img = wrapper.find('img');
    const src = img.attributes('src');
    expect(src).toContain('f_auto');
    expect(src).toContain('q_auto');
  });

  it('handles empty transformations gracefully', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, transformations: '' },
    });

    const img = wrapper.find('img');
    expect(img.attributes('src')).toBe(
      'https://res.cloudinary.com/test-cloud/image/upload/f_auto,q_auto/test-image'
    );
  });

  // --- Video-specific tests ---

  it('sets autoplay attribute on video', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video', autoplay: true },
    });

    expect(wrapper.find('video').attributes('autoplay')).toBeDefined();
  });

  it('sets muted attribute on video', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video', muted: true },
    });

    expect((wrapper.find('video').element as HTMLVideoElement).muted).toBe(
      true
    );
  });

  it('sets loop attribute on video', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video', loop: true },
    });

    expect(wrapper.find('video').attributes('loop')).toBeDefined();
  });

  it('sets poster from posterPublicId', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'video',
        posterPublicId: 'my-poster',
      },
    });

    expect(wrapper.find('video').attributes('poster')).toBe(
      'https://res.cloudinary.com/test-cloud/image/upload/f_auto,q_auto/my-poster'
    );
  });

  it('does not set poster when posterPublicId is absent', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video' },
    });

    expect(wrapper.find('video').attributes('poster')).toBeUndefined();
  });

  it('emits load event on video loadeddata', async () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video' },
    });

    await wrapper.find('video').trigger('loadeddata');
    expect(wrapper.emitted('load')).toBeTruthy();
  });

  it('emits error event on video', async () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'video' },
    });

    await wrapper.find('video').trigger('error');
    expect(wrapper.emitted('error')).toBeTruthy();
  });

  // --- Document / PDF tests ---

  it('renders object with correct data URL for documents', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
    });

    const obj = wrapper.find('object');
    expect(obj.attributes('data')).toBe(
      'https://res.cloudinary.com/test-cloud/raw/upload/f_auto,q_auto/test-image'
    );
  });

  it('sets aria-label on object element', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
    });

    expect(wrapper.find('object').attributes('aria-label')).toBe('Test image');
  });

  it('uses custom documentType as MIME type', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'raw',
        documentType: 'application/vnd.ms-excel',
      },
    });

    expect(wrapper.find('object').attributes('type')).toBe(
      'application/vnd.ms-excel'
    );
  });

  it('renders fallback text inside object', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
    });

    expect(wrapper.find('.w-cloudinary__fallback-text').text()).toBe(
      'Unable to display this document inline.'
    );
  });

  it('renders download link with correct href', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
    });

    const link = wrapper.find('.w-cloudinary__download');
    expect(link.exists()).toBe(true);
    expect(link.attributes('href')).toBe(
      'https://res.cloudinary.com/test-cloud/raw/upload/f_auto,q_auto/test-image'
    );
    expect(link.text()).toBe('Download document');
  });

  it('sets download attribute from downloadFilename', () => {
    const wrapper = mount(WCloudinary, {
      props: {
        ...defaultProps,
        resourceType: 'raw',
        downloadFilename: 'report.pdf',
      },
    });

    expect(wrapper.find('.w-cloudinary__download').attributes('download')).toBe(
      'report.pdf'
    );
  });

  it('renders custom fallback slot content', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
      slots: {
        fallback: 'Your browser cannot display this file.',
      },
    });

    expect(wrapper.find('.w-cloudinary__fallback-text').text()).toBe(
      'Your browser cannot display this file.'
    );
  });

  it('renders custom download-label slot content', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
      slots: {
        'download-label': 'Click here to download',
      },
    });

    expect(wrapper.find('.w-cloudinary__download').text()).toBe(
      'Click here to download'
    );
  });

  it('has w-cloudinary__viewer class on object', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, resourceType: 'raw' },
    });

    expect(wrapper.find('object').classes()).toContain('w-cloudinary__viewer');
  });

  // --- Global config (provide/inject) tests ---

  it('uses cloudName from global config when prop is not provided', () => {
    const wrapper = mount(WCloudinary, {
      props: { publicId: 'test-image', alt: 'Test' },
      global: {
        provide: {
          [CLOUDINARY_CONFIG_KEY as symbol]: { cloudName: 'global-cloud' },
        },
      },
    });

    expect(wrapper.find('img').attributes('src')).toContain('global-cloud');
  });

  it('prefers prop cloudName over global config', () => {
    const wrapper = mount(WCloudinary, {
      props: { ...defaultProps, cloudName: 'prop-cloud' },
      global: {
        provide: {
          [CLOUDINARY_CONFIG_KEY as symbol]: { cloudName: 'global-cloud' },
        },
      },
    });

    expect(wrapper.find('img').attributes('src')).toContain('prop-cloud');
    expect(wrapper.find('img').attributes('src')).not.toContain('global-cloud');
  });

  it('uses defaultFormat from global config when format prop is not set', () => {
    const wrapper = mount(WCloudinary, {
      props: { publicId: 'test-image', alt: 'Test' },
      global: {
        provide: {
          [CLOUDINARY_CONFIG_KEY as symbol]: {
            cloudName: 'global-cloud',
            defaultFormat: 'webp',
          },
        },
      },
    });

    expect(wrapper.find('img').attributes('src')).toContain('f_webp');
  });

  it('uses defaultQuality from global config when quality prop is not set', () => {
    const wrapper = mount(WCloudinary, {
      props: { publicId: 'test-image', alt: 'Test' },
      global: {
        provide: {
          [CLOUDINARY_CONFIG_KEY as symbol]: {
            cloudName: 'global-cloud',
            defaultQuality: 'auto:best',
          },
        },
      },
    });

    expect(wrapper.find('img').attributes('src')).toContain('q_auto:best');
  });

  it('prefers format prop over global defaultFormat', () => {
    const wrapper = mount(WCloudinary, {
      props: { publicId: 'test-image', alt: 'Test', format: 'png' },
      global: {
        provide: {
          [CLOUDINARY_CONFIG_KEY as symbol]: {
            cloudName: 'global-cloud',
            defaultFormat: 'webp',
          },
        },
      },
    });

    expect(wrapper.find('img').attributes('src')).toContain('f_png');
    expect(wrapper.find('img').attributes('src')).not.toContain('f_webp');
  });

  it('does not render when neither prop nor global cloudName is provided', () => {
    const originalWarn = console.warn;
    console.warn = vi.fn();

    const wrapper = mount(WCloudinary, {
      props: { publicId: 'test-image', alt: 'Test' } as any,
    });

    expect(wrapper.find('img').exists()).toBe(false);
    console.warn = originalWarn;
  });
});
