import WLink from './WLink.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WLink> = {
  title: 'Components/Link',
  component: WLink,
  parameters: {
    docs: {
      description: {
        component:
          'Link component for navigation and external references. Supports router links, external links with icons, and multiple visual variants.',
      },
    },
  },
  argTypes: {
    href: {
      control: 'text',
      description: 'URL for external links',
    },
    to: {
      control: 'text',
      description: 'Route for Vue Router navigation',
    },
    variant: {
      control: 'select',
      options: ['default', 'inverse', 'standalone'],
      description: 'Visual style variant',
    },
    external: {
      control: 'boolean',
      description: 'Mark as external link (adds icon and security attributes)',
    },
    hideExternalIcon: {
      control: 'boolean',
      description: 'Hide the external link icon',
    },
    target: {
      control: 'select',
      options: ['_self', '_blank', '_parent', '_top'],
      description: 'Link target attribute',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible label for screen readers',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WLink>;

export const Default: Story = {
  args: {
    href: '#',
  },
  render: (args) => ({
    components: { WLink },
    setup() {
      return { args };
    },
    template: '<WLink v-bind="args">Default Link</WLink>',
  }),
};

export const External: Story = {
  args: {
    href: 'https://example.com',
    external: true,
  },
  render: (args) => ({
    components: { WLink },
    setup() {
      return { args };
    },
    template: '<WLink v-bind="args">External Link</WLink>',
  }),
};

export const RouterLink: Story = {
  args: {
    to: '/about',
  },
  render: (args) => ({
    components: { WLink },
    setup() {
      return { args };
    },
    template: '<WLink v-bind="args">Router Link</WLink>',
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WLink },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WLink href="#" variant="default">Default Link</WLink>
        <WLink href="#" variant="standalone">Standalone Link</WLink>
        <div style="background: #1f2937; padding: 1rem; border-radius: 0.5rem;">
          <WLink href="#" variant="inverse">Inverse Link (for dark backgrounds)</WLink>
        </div>
      </div>
    `,
  }),
};

export const ExternalLinks: Story = {
  render: () => ({
    components: { WLink },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WLink href="https://example.com" external>External Link with Icon</WLink>
        <WLink href="https://example.com" external hide-external-icon>External Link without Icon</WLink>
        <WLink href="https://example.com" external target="_blank">Opens in New Tab</WLink>
      </div>
    `,
  }),
};

export const ButtonLink: Story = {
  render: () => ({
    components: { WLink },
    setup() {
      const handleClick = () => {
        alert('Button link clicked!');
      };
      return { handleClick };
    },
    template: '<WLink @click="handleClick">Button Link (no href)</WLink>',
  }),
};

export const WithAriaLabel: Story = {
  args: {
    href: 'https://github.com',
    external: true,
    ariaLabel: 'Visit our GitHub repository (opens in new tab)',
  },
  render: (args) => ({
    components: { WLink },
    setup() {
      return { args };
    },
    template: '<WLink v-bind="args">GitHub</WLink>',
  }),
};
