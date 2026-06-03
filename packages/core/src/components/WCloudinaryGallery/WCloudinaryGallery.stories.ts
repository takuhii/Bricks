import { provide } from 'vue';
import WCloudinaryGallery from './WCloudinaryGallery.vue';
import { CLOUDINARY_CONFIG_KEY } from '../../composables/useCloudinaryProvider';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleImages = [
  {
    publicId: 'samples/landscapes/nature-mountains',
    alt: 'Mountain landscape',
  },
  { publicId: 'samples/landscapes/beach-boat', alt: 'Beach with boat' },
  { publicId: 'samples/food/spices', alt: 'Spices' },
  { publicId: 'samples/animals/three-dogs', alt: 'Three dogs' },
  { publicId: 'samples/people/smiling-man', alt: 'Smiling man' },
];

const meta: Meta<typeof WCloudinaryGallery> = {
  title: 'Components/CloudinaryGallery',
  component: WCloudinaryGallery,
  tags: ['autodocs'],
  decorators: [
    (story) => ({
      setup() {
        provide(CLOUDINARY_CONFIG_KEY, {
          cloudName: 'demo',
          defaultFormat: 'auto',
          defaultQuality: 'auto',
        });
        return {};
      },
      components: { story },
      template: '<story />',
    }),
  ],
  parameters: {
    docs: {
      description: {
        component: `
Cloudinary-powered image gallery with automatic format/quality optimisation.

**Features:**
- Uses WCloudinary internally for Cloudinary URL building and transforms
- Inherits global Cloudinary config (cloudName, format, quality) via \`provideCloudinaryConfig\`
- Thumbnails auto-generated with \`crop: fill\` and \`quality: auto:eco\`
- Optional separate \`thumbnailPublicId\` per image
- Same navigation UX as WImageGallery (arrows, thumbnails, counter, loop)

**Usage:**
\`\`\`vue
<WCloudinaryGallery
  :images="[
    { publicId: 'products/front', alt: 'Front view' },
    { publicId: 'products/side', alt: 'Side view' },
  ]"
  :width="800"
  :height="600"
  crop="fill"
  loop
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    loop: { control: 'boolean' },
    showThumbnails: { control: 'boolean' },
    showCounter: { control: 'boolean' },
    width: { control: 'number' },
    height: { control: 'number' },
    crop: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WCloudinaryGallery>;

export const Default: Story = {
  args: {
    images: sampleImages,
    width: 800,
    height: 600,
    crop: 'fill',
  },
  render: (args) => ({
    components: { WCloudinaryGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WCloudinaryGallery v-bind="args" /></div>',
  }),
};

export const WithLoop: Story = {
  args: {
    images: sampleImages,
    width: 800,
    height: 600,
    crop: 'fill',
    loop: true,
  },
  render: (args) => ({
    components: { WCloudinaryGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WCloudinaryGallery v-bind="args" /></div>',
  }),
};

export const WithCounter: Story = {
  args: {
    images: sampleImages,
    width: 800,
    height: 600,
    crop: 'fill',
    showCounter: true,
    showThumbnails: false,
  },
  render: (args) => ({
    components: { WCloudinaryGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WCloudinaryGallery v-bind="args" /></div>',
  }),
};

export const SingleImage: Story = {
  args: {
    images: [sampleImages[0]],
    width: 800,
    height: 600,
    crop: 'fill',
  },
  render: (args) => ({
    components: { WCloudinaryGallery },
    setup() {
      return { args };
    },
    template:
      '<div style="max-width: 600px;"><WCloudinaryGallery v-bind="args" /></div>',
  }),
};
