import WBanner from './WBanner.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WBanner> = {
  title: 'Components/Banner',
  component: WBanner,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Alert and notification banner component for displaying important messages to users.

**Features:**
- Semantic color variants (success, warning, error, info, default)
- Optional dismiss functionality
- Consistent styling with brand colors
- Accessible design with proper contrast
- Event handling for user interactions

**When to use:**
- System notifications
- Success/error messages
- Important announcements
- Status updates
- User feedback

**Variants:**
- **Default**: Neutral information
- **Success**: Positive outcomes, confirmations
- **Warning**: Cautions, important notices
- **Error**: Problems, failures, validation errors
- **Info**: General information, tips

**Accessibility:**
- Proper color contrast ratios
- Screen reader compatible
- Keyboard accessible dismiss button
- Semantic HTML structure
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    dismissible: { control: 'boolean' },
    showIcon: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WBanner>;

export const Info: Story = {
  args: {
    variant: 'info',
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        This is an informational banner message.
      </WBanner>
    `,
  }),
};

export const Success: Story = {
  args: {
    variant: 'success',
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        Operation completed successfully!
      </WBanner>
    `,
  }),
};

export const Warning: Story = {
  args: {
    variant: 'warning',
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        Please review your settings before proceeding.
      </WBanner>
    `,
  }),
};

export const ErrorState: Story = {
  args: {
    variant: 'error',
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        An error occurred while processing your request.
      </WBanner>
    `,
  }),
};

export const Dismissible: Story = {
  args: {
    variant: 'info',
    dismissible: true,
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        This banner can be dismissed by clicking the × button.
      </WBanner>
    `,
  }),
};

export const WithoutIcon: Story = {
  args: {
    variant: 'info',
    showIcon: false,
  },
  render: (args) => ({
    components: { WBanner },
    setup() {
      return { args };
    },
    template: `
      <WBanner v-bind="args">
        This banner displays without an icon.
      </WBanner>
    `,
  }),
};
