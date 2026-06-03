import WIconLink from './WIconLink.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WIconLink> = {
  title: 'Components/IconLink',
  component: WIconLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Icon with text link component supporting configurable icon position.

**Features:**
- Icon + label as a single clickable unit
- Icon position: top, bottom, left, right
- Size variants: small, medium, large
- Supports href, Vue Router \`:to\`, or button fallback
- Uses WIcons internally — any Iconify icon name works

**Usage:**
\`\`\`vue
<!-- Stacked (icon above text) -->
<WIconLink icon="mdi:account" label="Sign in" href="/login" />

<!-- Inline (icon left of text) -->
<WIconLink icon="mdi:map-marker" label="Store finder" icon-position="left" href="/stores" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    icon: { control: 'text' },
    label: { control: 'text' },
    iconPosition: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    href: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WIconLink>;

export const Default: Story = {
  args: {
    icon: 'mdi:account',
    label: 'Sign in',
    href: '#',
  },
};

export const Positions: Story = {
  render: () => ({
    components: { WIconLink },
    template: `
      <div style="display: flex; gap: 3rem; align-items: flex-start;">
        <WIconLink icon="mdi:account" label="Top (default)" icon-position="top" href="#" />
        <WIconLink icon="mdi:account" label="Bottom" icon-position="bottom" href="#" />
        <WIconLink icon="mdi:account" label="Left" icon-position="left" href="#" />
        <WIconLink icon="mdi:account" label="Right" icon-position="right" href="#" />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WIconLink },
    template: `
      <div style="display: flex; gap: 2rem; align-items: flex-start;">
        <WIconLink icon="mdi:account" label="Small" size="small" href="#" />
        <WIconLink icon="mdi:account" label="Medium" size="medium" href="#" />
        <WIconLink icon="mdi:account" label="Large" size="large" href="#" />
      </div>
    `,
  }),
};

export const HeaderUtilityNav: Story = {
  render: () => ({
    components: { WIconLink },
    template: `
      <div style="display: flex; gap: 1.5rem; align-items: flex-start; padding: 1rem; background: #f5f6f7; border-radius: 8px;">
        <WIconLink icon="mdi:account-outline" label="Sign in" href="#" />
        <WIconLink icon="mdi:map-marker-outline" label="Store finder" href="#" />
        <WIconLink icon="mdi:cart-outline" label="Basket" href="#" />
      </div>
    `,
  }),
};

export const InlineVariant: Story = {
  render: () => ({
    components: { WIconLink },
    template: `
      <div style="display: flex; gap: 2rem;">
        <WIconLink icon="mdi:phone" label="Call us" icon-position="left" href="#" />
        <WIconLink icon="mdi:email-outline" label="Email us" icon-position="left" href="#" />
        <WIconLink icon="mdi:chat-outline" label="Live chat" icon-position="left" href="#" />
      </div>
    `,
  }),
};
