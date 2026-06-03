import WImage from './WImage.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WImage> = {
  title: 'Components/Image',
  component: WImage,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
**Responsive image component with loading states, error handling, and object-fit support.**

The WImage component provides a robust solution for displaying images with modern web standards. It includes loading states, error handling, and flexible sizing options.

**Key Features:**
- Object-fit support (cover, contain, fill, none, scale-down)
- Responsive sizing with width, height, and aspect-ratio
- Loading states with customizable content
- Error handling with fallback content
- Lazy loading by default for performance
- Accessibility support with required alt text
- Event handling for load and error states

**When to use:**
- Product images and media content
- Hero images and banners
- User avatars and profile pictures
- Any image that needs responsive behavior
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    src: {
      control: 'text',
      description: 'Image source URL',
    },
    alt: {
      control: 'text',
      description: 'Alternative text for accessibility',
    },
    fit: {
      control: 'select',
      options: ['fill', 'contain', 'cover', 'none', 'scale-down'],
      description: 'How the image should fit within its container',
    },
    loading: {
      control: 'select',
      options: ['eager', 'lazy'],
      description: 'Loading behavior',
    },
    width: {
      control: 'text',
      description: 'Image width',
    },
    height: {
      control: 'text',
      description: 'Image height',
    },
    aspectRatio: {
      control: 'text',
      description: 'CSS aspect-ratio value',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    src: 'https://picsum.photos/seed/sample-1/400/300',
    alt: 'Sample image',
    width: '400px',
    height: '300px',
  },
};

export const ObjectFit: Story = {
  render: () => ({
    components: { WImage },
    template: `
      <div style="display: grid; grid-template-columns: repeat(3, 200px); gap: 1rem;">
        <div>
          <h4>Cover (default)</h4>
          <WImage 
            src="https://picsum.photos/seed/sample-2/400/300" 
            alt="Cover example"
            fit="cover"
            width="200px"
            height="150px"
          />
        </div>
        <div>
          <h4>Contain</h4>
          <WImage 
            src="https://picsum.photos/seed/sample-2/400/300" 
            alt="Contain example"
            fit="contain"
            width="200px"
            height="150px"
          />
        </div>
        <div>
          <h4>Fill</h4>
          <WImage 
            src="https://picsum.photos/seed/sample-2/400/300" 
            alt="Fill example"
            fit="fill"
            width="200px"
            height="150px"
          />
        </div>
      </div>
    `,
  }),
};

export const AspectRatio: Story = {
  render: () => ({
    components: { WImage },
    template: `
      <div style="display: flex; gap: 1rem;">
        <div>
          <h4>16:9</h4>
          <WImage 
            src="https://picsum.photos/seed/sample-3/800/600" 
            alt="16:9 aspect ratio"
            width="300px"
            aspect-ratio="16/9"
          />
        </div>
        <div>
          <h4>1:1</h4>
          <WImage 
            src="https://picsum.photos/seed/sample-3/800/600" 
            alt="1:1 aspect ratio"
            width="200px"
            aspect-ratio="1/1"
          />
        </div>
      </div>
    `,
  }),
};

export const ErrorState: Story = {
  args: {
    src: 'https://invalid-url-that-will-fail.jpg',
    alt: 'This image will fail to load',
    width: '300px',
    height: '200px',
  },
};

export const CustomErrorSlot: Story = {
  render: () => ({
    components: { WImage },
    template: `
      <WImage 
        src="https://invalid-url-that-will-fail.jpg" 
        alt="Custom error example"
        width="300px"
        height="200px"
      >
        <template #error>
          <div style="text-align: center; color: red;">
            <div>❌</div>
            <div>Custom error message</div>
          </div>
        </template>
      </WImage>
    `,
  }),
};
