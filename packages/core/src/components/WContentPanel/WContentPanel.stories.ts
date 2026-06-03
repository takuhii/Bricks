import WContentPanel from './WContentPanel.vue';
import WContentStrip from '../WContentStrip/WContentStrip.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WContentPanel> = {
  title: 'Components/ContentPanel',
  component: WContentPanel,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Content panel for promotional and editorial blocks. Supports image, text, badge, and overlay slots.

Renders as a \`<div>\` by default or an \`<a>\` when \`href\` is provided. Commonly used inside \`WContentStrip\` for grid layouts.

**Variants:** default, primary, dark, light — control the background style.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'primary', 'dark', 'light'],
    },
    image: { control: 'text' },
    imageAlt: { control: 'text' },
    eyebrow: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    href: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WContentPanel>;

export const Default: Story = {
  args: {
    title: '50% off kitchens',
    subtitle: 'Min spend applies',
    variant: 'default',
  },
  render: (args) => ({
    components: { WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 400px;">
        <WContentPanel v-bind="args">
          <p>Book a FREE design appointment today.</p>
        </WContentPanel>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WContentPanel },
    template: `
      <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 800px;">
        <WContentPanel variant="default" title="Default" subtitle="Light background" />
        <WContentPanel variant="primary" title="Primary" subtitle="Brand colour background" />
        <WContentPanel variant="dark" title="Dark" subtitle="Dark background" />
        <WContentPanel variant="light" title="Light" subtitle="Subtle background" />
      </div>
    `,
  }),
};

export const WithImage: Story = {
  args: {
    image: 'https://placehold.co/600x400/004E9B/ffffff?text=Kitchen+Sale',
    imageAlt: 'Kitchen sale promotional image',
    title: '10% off worktops',
    href: '#',
  },
  render: (args) => ({
    components: { WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 400px;">
        <WContentPanel v-bind="args" />
      </div>
    `,
  }),
};

export const WithBadge: Story = {
  render: () => ({
    components: { WContentPanel },
    template: `
      <div style="max-width: 400px;">
        <WContentPanel
          variant="primary"
          title="Spring sale"
          subtitle="While stocks last"
        >
          <template #badge>
            <span style="background: #d62828; color: white; padding: 4px 12px; border-radius: 4px; font-size: 12px; font-weight: 600;">
              Ends Friday
            </span>
          </template>
          <p>Up to 50% off selected lines.</p>
        </WContentPanel>
      </div>
    `,
  }),
};

export const WithOverlay: Story = {
  render: () => ({
    components: { WContentPanel },
    template: `
      <div style="max-width: 400px;">
        <WContentPanel
          image="https://placehold.co/600x400/1a1a1a/ffffff?text=Bathrooms"
          image-alt="Bathroom range"
          title="15% off bathrooms"
          href="#"
        >
          <template #overlay>
            <span style="background: rgba(0,0,0,0.6); color: white; padding: 8px 16px; border-radius: 4px; font-weight: 600;">
              15% OFF
            </span>
          </template>
        </WContentPanel>
      </div>
    `,
  }),
};

export const WithEyebrow: Story = {
  args: {
    eyebrow: 'Limited time',
    title: 'Bank holiday sale',
    subtitle: 'Ends Monday midnight',
    variant: 'dark',
  },
  render: (args) => ({
    components: { WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 400px;">
        <WContentPanel v-bind="args">
          <p>Save up to 30% on paint, flooring, and garden.</p>
        </WContentPanel>
      </div>
    `,
  }),
};

export const InsideContentStrip: Story = {
  render: () => ({
    components: { WContentPanel, WContentStrip },
    template: `
      <WContentStrip :columns="3" title="Don't miss">
        <WContentPanel variant="primary" title="50% off kitchens" subtitle="Min spend applies" />
        <WContentPanel
          image="https://placehold.co/600x400/004E9B/ffffff?text=Worktops"
          title="10% off worktops"
          href="#"
        />
        <WContentPanel
          image="https://placehold.co/600x400/1a1a1a/ffffff?text=Bathrooms"
          title="15% off bathrooms"
          href="#"
        />
      </WContentStrip>
    `,
  }),
};
