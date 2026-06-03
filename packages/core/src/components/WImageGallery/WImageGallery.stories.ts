import WImageGallery from './WImageGallery.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleImages = [
  {
    src: 'https://placehold.co/800x600/004E9B/ffffff?text=Image+1',
    alt: 'Product front view',
  },
  {
    src: 'https://placehold.co/800x600/003c7a/ffffff?text=Image+2',
    alt: 'Product side view',
  },
  {
    src: 'https://placehold.co/800x600/336fbf/ffffff?text=Image+3',
    alt: 'Product detail',
  },
  {
    src: 'https://placehold.co/800x600/00a651/ffffff?text=Image+4',
    alt: 'Product in use',
  },
  {
    src: 'https://placehold.co/800x600/d62828/ffffff?text=Image+5',
    alt: 'Product packaging',
  },
];

const meta: Meta<typeof WImageGallery> = {
  title: 'Components/ImageGallery',
  component: WImageGallery,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Image gallery component with a main image, thumbnail strip, and navigation arrows.

**Features:**
- Main image with prev/next navigation arrows
- Thumbnail strip below for direct selection
- Optional loop mode to cycle through images
- Optional image counter
- Configurable aspect ratio
- Uses WImage internally for image rendering
- Keyboard accessible

**Usage:**
\`\`\`vue
<WImageGallery :images="productImages" aspect-ratio="16/9" loop />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    loop: { control: 'boolean' },
    showThumbnails: { control: 'boolean' },
    showCounter: { control: 'boolean' },
    aspectRatio: { control: 'text' },
    startIndex: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof WImageGallery>;

export const Default: Story = {
  args: {
    images: sampleImages,
  },
  render: (args) => ({
    components: { WImageGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WImageGallery v-bind="args" /></div>',
  }),
};

export const WithLoop: Story = {
  args: {
    images: sampleImages,
    loop: true,
  },
  render: (args) => ({
    components: { WImageGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WImageGallery v-bind="args" /></div>',
  }),
};

export const WithCounter: Story = {
  args: {
    images: sampleImages,
    showCounter: true,
    showThumbnails: false,
  },
  render: (args) => ({
    components: { WImageGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WImageGallery v-bind="args" /></div>',
  }),
};

export const WideAspectRatio: Story = {
  args: {
    images: sampleImages,
    aspectRatio: '16/9',
  },
  render: (args) => ({
    components: { WImageGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WImageGallery v-bind="args" /></div>',
  }),
};

export const SingleImage: Story = {
  args: {
    images: [sampleImages[0]],
  },
  render: (args) => ({
    components: { WImageGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WImageGallery v-bind="args" /></div>',
  }),
};
