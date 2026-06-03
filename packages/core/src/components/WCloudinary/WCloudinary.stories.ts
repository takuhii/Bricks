import { defineComponent, h } from 'vue';
import WCloudinary from './WCloudinary.vue';
import { provideCloudinaryConfig } from '../../composables/useCloudinaryProvider';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WCloudinary
 *
 * Cloudinary resource integration component for optimized delivery of images, videos, and documents.
 *
 * ### Features
 * - Global config via `provideCloudinaryConfig` — set `cloudName` once at the app level
 * - Images with lazy loading and responsive sizing
 * - Videos with autoplay, mute, loop, and poster support
 * - Documents/PDFs rendered via `<object>` with fallback content and download link
 * - Custom transformations support
 * - Named slots for fallback and download label customization
 */
const meta: Meta<typeof WCloudinary> = {
  title: 'Components/Cloudinary',
  component: WCloudinary,
  tags: ['autodocs'],
  decorators: [
    (story) => {
      return defineComponent({
        setup() {
          provideCloudinaryConfig({
            cloudName: 'demo',
            defaultFormat: 'auto',
            defaultQuality: 'auto',
          });
          return () => h(story());
        },
      });
    },
  ],
  argTypes: {
    cloudName: {
      control: 'text',
      description: 'Cloudinary cloud name (optional if global config is set)',
    },
    publicId: { control: 'text', description: 'Public ID of the resource' },
    alt: { control: 'text', description: 'Alternative text for accessibility' },
    resourceType: {
      control: 'select',
      options: ['image', 'video', 'raw'],
      description: 'Type of resource',
    },
    width: { control: 'number' },
    height: { control: 'number' },
    crop: {
      control: 'select',
      options: ['fill', 'fit', 'scale', 'crop', 'thumb', 'pad'],
    },
    format: {
      control: 'select',
      options: [
        'auto',
        'webp',
        'jpg',
        'png',
        'gif',
        'svg',
        'mp4',
        'webm',
        'pdf',
      ],
    },
    quality: {
      control: 'select',
      options: ['auto', 'auto:best', 'auto:good', 'auto:eco', 'auto:low'],
    },
    loading: { control: 'select', options: ['eager', 'lazy'] },
    autoplay: { control: 'boolean' },
    muted: { control: 'boolean' },
    loop: { control: 'boolean' },
    posterPublicId: { control: 'text' },
    documentType: { control: 'text' },
    downloadFilename: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WCloudinary>;

/** Uses global config — no cloudName prop needed */
export const Image: Story = {
  args: {
    publicId: 'sample',
    resourceType: 'image',
    alt: 'Sample image',
    width: 400,
    height: 300,
  },
};

export const Video: Story = {
  args: {
    publicId: 'samples/sea-turtle',
    resourceType: 'video',
    alt: 'Sample video',
    width: 600,
    height: 400,
    format: 'mp4',
  },
};

export const VideoWithPoster: Story = {
  args: {
    publicId: 'samples/sea-turtle',
    resourceType: 'video',
    alt: 'Video with poster',
    width: 600,
    height: 400,
    format: 'mp4',
    posterPublicId: 'samples/landscapes/nature-mountains',
    muted: true,
    loop: true,
  },
};

export const Document: Story = {
  args: {
    publicId: 'sample-document',
    resourceType: 'raw',
    alt: 'Sample PDF document',
    format: 'pdf',
    downloadFilename: 'sample-document.pdf',
  },
};

export const ResponsiveImage: Story = {
  args: {
    publicId: 'sample',
    resourceType: 'image',
    alt: 'Responsive image',
    width: 800,
    crop: 'fill',
  },
};

/** Overrides the global cloudName at the instance level */
export const OverrideCloudName: Story = {
  args: {
    cloudName: 'demo',
    publicId: 'cld-sample-5',
    resourceType: 'image',
    alt: 'Image using an overridden cloud name',
    width: 400,
  },
};

export const MobileViewport: Story = {
  args: {
    publicId: 'sample',
    resourceType: 'image',
    alt: 'Responsive image on mobile',
    width: 800,
    crop: 'fill',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
