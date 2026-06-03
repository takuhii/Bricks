import WTagManager from './WTagManager.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * Generic tag manager component that supports multiple analytics providers.
 *
 * Use the `provider` prop to switch between GTM and custom tag managers.
 */
const meta: Meta<typeof WTagManager> = {
  title: 'Components/TagManager',
  component: WTagManager,
  tags: ['autodocs'],
  argTypes: {
    provider: {
      control: 'select',
      options: ['gtm', 'custom'],
      description: 'Tag manager provider',
    },
    containerId: {
      control: 'text',
      description: 'Container/tracking ID for the provider',
    },
    environment: {
      control: 'text',
      description: 'Environment setting (live by default)',
    },
    nonce: {
      control: 'text',
      description: 'CSP nonce for secure script execution',
    },
    scriptUrl: {
      control: 'text',
      description: 'Custom script URL (custom provider only)',
    },
    scriptTemplate: {
      control: 'text',
      description:
        'Custom script template with {{containerId}} / {{environment}} placeholders',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WTagManager>;

/**
 * Default GTM provider
 */
export const GtmProvider: Story = {
  args: {
    provider: 'gtm',
    containerId: 'GTM-XXXXXX',
  },
};

/**
 * Custom provider with a script template
 */
export const CustomProvider: Story = {
  args: {
    provider: 'custom',
    containerId: 'UA-XXXXXX',
    scriptTemplate:
      'console.log("Analytics loaded: {{containerId}}", "env: {{environment}}")',
  },
};
