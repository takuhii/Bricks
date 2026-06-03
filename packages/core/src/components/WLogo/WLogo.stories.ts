import WLogo from './WLogo.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WLogo> = {
  title: 'Components/Logo',
  component: WLogo,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Brand logo component for consistent logo rendering across all Bricks applications.

**Features:**
- Size variants: small (24px), medium (36px), large (48px)
- Colour variants: default (brand blue), light (white), dark (black), inverse (white with hover opacity)
- Optional link wrapper (renders as \`<a>\` when \`href\` is provided)
- Default slot for overriding the SVG with the official brand asset
- Accessible — \`role="img"\` when static, proper link semantics when clickable

**Usage:**
\`\`\`vue
<!-- Basic -->
<WLogo />

<!-- As homepage link -->
<WLogo href="/" size="large" />

<!-- White on dark background -->
<WLogo variant="light" />

<!-- Custom SVG override -->
<WLogo size="medium">
  <img src="/brand-logo.svg" alt="Bricks" />
</WLogo>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'xlarge', 'xxlarge'],
    },
    variant: {
      control: 'select',
      options: ['default', 'light', 'dark', 'inverse'],
    },
    href: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WLogo>;

export const Default: Story = {
  render: (args) => ({
    components: { WLogo },
    setup() {
      return { args };
    },
    template: '<WLogo v-bind="args" />',
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WLogo },
    template: `
      <div style="display: flex; align-items: center; gap: 2rem;">
        <WLogo size="small" />
        <WLogo size="medium" />
        <WLogo size="large" />
        <WLogo size="xlarge" />
        <WLogo size="xxlarge" />
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WLogo },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="padding: 1rem;">
          <WLogo variant="default" />
          <span style="margin-left: 1rem; color: #6b7280;">default (brand blue)</span>
        </div>
        <div style="padding: 1rem;">
          <WLogo variant="dark" />
          <span style="margin-left: 1rem; color: #6b7280;">dark</span>
        </div>
        <div style="padding: 1rem; background: #004E9B; border-radius: 8px;">
          <WLogo variant="light" />
          <span style="margin-left: 1rem; color: white;">light (on blue)</span>
        </div>
        <div style="padding: 1rem; background: #1a1a1a; border-radius: 8px;">
          <WLogo variant="inverse" />
          <span style="margin-left: 1rem; color: white;">inverse (on dark)</span>
        </div>
      </div>
    `,
  }),
};

export const AsLink: Story = {
  args: {
    href: '/',
    size: 'large',
  },
  render: (args) => ({
    components: { WLogo },
    setup() {
      return { args };
    },
    template: '<WLogo v-bind="args" />',
  }),
};
