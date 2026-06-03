import WToast from './WToast.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WToast
 *
 * Notification toast with intent variants, auto-dismiss, icon/action slots,
 * and proper ARIA live region support.
 */
const meta: Meta<typeof WToast> = {
  title: 'Components/Toast',
  component: WToast,
  tags: ['autodocs'],
  argTypes: {
    intent: {
      control: 'select',
      options: ['informative', 'positive', 'negative', 'notice'],
    },
    title: { control: 'text' },
    dismissible: { control: 'boolean' },
    autoHideDuration: { control: 'number' },
    role: { control: 'select', options: ['status', 'alert'] },
    ariaLive: { control: 'select', options: ['polite', 'assertive', 'off'] },
  },
};

export default meta;
type Story = StoryObj<typeof WToast>;

export const Informative: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template: '<WToast v-bind="args">Your settings have been saved.</WToast>',
  }),
  args: { intent: 'informative', title: 'Info', autoHideDuration: 0 },
};

export const Positive: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template: '<WToast v-bind="args">Order placed successfully.</WToast>',
  }),
  args: { intent: 'positive', title: 'Success', autoHideDuration: 0 },
};

export const Negative: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template:
      '<WToast v-bind="args">Something went wrong. Please try again.</WToast>',
  }),
  args: {
    intent: 'negative',
    title: 'Error',
    role: 'alert',
    ariaLive: 'assertive',
    autoHideDuration: 0,
  },
};

export const Notice: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template:
      '<WToast v-bind="args">Your session will expire in 5 minutes.</WToast>',
  }),
  args: { intent: 'notice', title: 'Warning', autoHideDuration: 0 },
};

export const WithAction: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template: `
      <WToast v-bind="args">
        Item removed from cart.
        <template #action>
          <button style="background:none;border:none;color:#004E9B;cursor:pointer;font-weight:600;">Undo</button>
        </template>
      </WToast>
    `,
  }),
  args: { intent: 'informative', autoHideDuration: 0 },
};

export const NonDismissible: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template: '<WToast v-bind="args">Processing your request...</WToast>',
  }),
  args: { intent: 'informative', dismissible: false, autoHideDuration: 0 },
};

export const MobileViewport: Story = {
  render: (args) => ({
    components: { WToast },
    setup: () => ({ args }),
    template: '<WToast v-bind="args">Your changes have been saved.</WToast>',
  }),
  args: { intent: 'positive', title: 'Success', autoHideDuration: 0 },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
