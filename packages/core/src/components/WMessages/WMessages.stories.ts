import WMessages from './WMessages.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WMessages> = {
  title: 'Components/Messages',
  component: WMessages,
  parameters: {
    docs: {
      description: {
        component:
          'Messages provide contextual feedback to users about the outcome of an action or the state of an application.',
      },
    },
  },
  argTypes: {
    intent: {
      control: 'select',
      options: ['informative', 'positive', 'negative', 'notice'],
      description: 'The intent/purpose of the message',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size variant of the message',
    },
    title: {
      control: 'text',
      description: 'Optional title for the message',
    },
    message: {
      control: 'text',
      description: 'Message content (used when no slot content provided)',
    },
    icon: {
      control: 'text',
      description: 'Custom icon name (overrides default intent icon)',
    },
    hideIcon: {
      control: 'boolean',
      description: 'Hide the icon completely',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WMessages>;

export const Default: Story = {
  args: {
    intent: 'informative',
    message: 'This is an informative message',
    size: 'medium',
    hideIcon: false,
  },
};

export const Playground: Story = {
  render: (args) => ({
    components: { WMessages },
    setup() {
      return { args };
    },
    template: `
      <div>
        <WMessages 
          :intent="args.intent"
          :size="args.size"
          :title="args.title"
          :message="args.message"
          :icon="args.icon"
          :hide-icon="args.hideIcon"
        />
      </div>
    `,
  }),
  args: {
    intent: 'informative',
    size: 'medium',
    title: 'Message Title',
    message:
      'Customize this message using the controls below. Try different intents, sizes, and options.',
    icon: '',
    hideIcon: false,
  },
};

export const WithTitle: Story = {
  args: {
    title: 'Important Information',
    message: 'This message has both a title and content',
  },
};

export const Intents: Story = {
  render: () => ({
    components: { WMessages },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WMessages intent="informative" message="This is informative content" />
        <WMessages intent="positive" message="Action completed successfully" />
        <WMessages intent="negative" message="An error has occurred" />
        <WMessages intent="notice" message="Please review this information" />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WMessages },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WMessages size="small" message="Small message" />
        <WMessages size="medium" message="Medium message" />
        <WMessages size="large" message="Large message" />
      </div>
    `,
  }),
};

export const WithoutIcon: Story = {
  args: {
    message: 'This message has no icon',
    hideIcon: true,
  },
};

export const CustomIcon: Story = {
  args: {
    message: 'This message uses a custom icon',
    icon: 'mdi:star',
  },
};

export const WithSlotContent: Story = {
  render: () => ({
    components: { WMessages },
    template: `
      <WMessages intent="positive" title="Success!">
        <p>Your changes have been saved successfully.</p>
        <p>You can now <a href="#">continue to the next step</a>.</p>
      </WMessages>
    `,
  }),
};

export const LongContent: Story = {
  args: {
    title: 'Detailed Information',
    message:
      'This is a longer message that demonstrates how the component handles multiple lines of text. The content should wrap naturally and maintain proper spacing and alignment with the icon.',
  },
};
