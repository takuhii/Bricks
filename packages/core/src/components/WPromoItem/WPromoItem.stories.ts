import WPromoItem from './WPromoItem.vue';
import WPromoGrid from '../WPromoGrid/WPromoGrid.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WPromoItem> = {
  title: 'Components/PromoItem',
  component: WPromoItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Promotional card for banners, editorial content, and marketing blocks. Supports image, eyebrow, title, CTA text, custom colours, and horizontal layout.

Renders as a \`<div>\` by default or an \`<a>\` when \`href\` is provided. Commonly used inside \`WPromoGrid\`.
        `,
      },
    },
  },
  argTypes: {
    image: { control: 'text' },
    imageAlt: { control: 'text' },
    title: { control: 'text' },
    eyebrow: { control: 'text' },
    ctaText: { control: 'text' },
    href: { control: 'text' },
    bgColor: { control: 'color' },
    textColor: { control: 'color' },
    horizontal: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WPromoItem>;

export const Default: Story = {
  args: {
    image: 'https://placehold.co/600x400/e0f7fa/004E9B?text=Garden',
    title: 'Garden Calendar',
    ctaText: 'Discover more',
    href: '#',
  },
  render: (args) => ({
    components: { WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 400px;">
        <WPromoItem v-bind="args" />
      </div>
    `,
  }),
};

export const WithEyebrowAndBody: Story = {
  render: () => ({
    components: { WPromoItem },
    template: `
      <div style="max-width: 400px;">
        <WPromoItem
          image="https://placehold.co/600x400/fff3e0/ff7f00?text=Paint"
          eyebrow="New for Spring"
          title="Introducing Soft Honey"
          cta-text="Shop the range"
          href="#"
        >
          <p>A beautifully uplifting yellow paint for any room.</p>
        </WPromoItem>
      </div>
    `,
  }),
};

export const CustomColours: Story = {
  render: () => ({
    components: { WPromoItem },
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 800px;">
        <WPromoItem
          title="Dark background"
          cta-text="Shop now"
          href="#"
          bg-color="#1a1a1a"
          text-color="#ffffff"
        />
        <WPromoItem
          title="Brand background"
          cta-text="Shop now"
          href="#"
          bg-color="#004E9B"
          text-color="#ffffff"
        />
        <WPromoItem
          title="Warm background"
          cta-text="Shop now"
          href="#"
          bg-color="#efebe9"
          text-color="#3e2723"
        />
        <WPromoItem
          title="Cool background"
          cta-text="Shop now"
          href="#"
          bg-color="#e0f7fa"
          text-color="#004d40"
        />
      </div>
    `,
  }),
};

export const ImageOnly: Story = {
  render: () => ({
    components: { WPromoItem },
    template: `
      <div style="max-width: 400px;">
        <WPromoItem
          image="https://placehold.co/800x300/004E9B/ffffff?text=Full+Width+Banner"
          href="#"
        />
      </div>
    `,
  }),
};

export const Horizontal: Story = {
  render: () => ({
    components: { WPromoItem },
    template: `
      <div style="max-width: 600px;">
        <WPromoItem
          image="https://placehold.co/300x300/e8eaf6/3f51b5?text=Flooring"
          title="House Move Heroes"
          cta-text="Discover more"
          href="#"
          :horizontal="true"
          bg-color="#efebe9"
        >
          <p>Everything you need for your new home.</p>
        </WPromoItem>
      </div>
    `,
  }),
};

export const InsidePromoGrid: Story = {
  render: () => ({
    components: { WPromoItem, WPromoGrid },
    template: `
      <WPromoGrid layout="1-2">
        <WPromoItem
          image="https://placehold.co/600x400/e0f7fa/004E9B?text=Hero"
          title="Introducing Soft Honey"
          eyebrow="New"
          cta-text="Discover more"
          href="#"
        >
          <p>A beautifully uplifting yellow paint.</p>
        </WPromoItem>
        <WPromoItem
          image="https://placehold.co/600x400/fff3e0/ff7f00?text=Garden"
          title="Garden Calendar"
          cta-text="Discover more"
          href="#"
          bg-color="#e0f7fa"
        />
        <WPromoItem
          image="https://placehold.co/600x400/efebe9/3e2723?text=Move"
          title="House Move Heroes"
          cta-text="Discover more"
          href="#"
          bg-color="#efebe9"
        />
      </WPromoGrid>
    `,
  }),
};
