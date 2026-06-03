import WFormActions from './WFormActions.vue';
import WButton from '../WButton/WButton.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WFormActions> = {
  title: 'Components/FormActions',
  component: WFormActions,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Layout container for form action buttons. Controls horizontal alignment of submit, cancel, and other action buttons.

Typically placed at the bottom of a \`WForm\` or \`WFieldset\`.
        `,
      },
    },
  },
  argTypes: {
    alignment: {
      control: 'select',
      options: ['left', 'right', 'center', 'space-between'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFormActions>;

export const Default: Story = {
  args: {
    alignment: 'left',
  },
  render: (args) => ({
    components: { WFormActions, WButton },
    setup() {
      return { args };
    },
    template: `
      <WFormActions v-bind="args">
        <WButton variant="primary">Submit</WButton>
        <WButton variant="secondary">Cancel</WButton>
      </WFormActions>
    `,
  }),
};

export const Alignments: Story = {
  render: () => ({
    components: { WFormActions, WButton },
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px;">
        <div>
          <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Left (default)</p>
          <WFormActions alignment="left">
            <WButton variant="primary">Submit</WButton>
            <WButton variant="secondary">Cancel</WButton>
          </WFormActions>
        </div>

        <div>
          <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Right</p>
          <WFormActions alignment="right">
            <WButton variant="primary">Submit</WButton>
            <WButton variant="secondary">Cancel</WButton>
          </WFormActions>
        </div>

        <div>
          <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Center</p>
          <WFormActions alignment="center">
            <WButton variant="primary">Submit</WButton>
            <WButton variant="secondary">Cancel</WButton>
          </WFormActions>
        </div>

        <div>
          <p style="margin: 0 0 8px; font-size: 14px; color: #6b7280;">Space between</p>
          <WFormActions alignment="space-between">
            <WButton variant="secondary">Back</WButton>
            <WButton variant="primary">Next</WButton>
          </WFormActions>
        </div>
      </div>
    `,
  }),
};

export const SingleButton: Story = {
  render: () => ({
    components: { WFormActions, WButton },
    template: `
      <WFormActions alignment="right">
        <WButton variant="primary">Save changes</WButton>
      </WFormActions>
    `,
  }),
};

export const MultiStep: Story = {
  render: () => ({
    components: { WFormActions, WButton },
    template: `
      <WFormActions alignment="space-between">
        <WButton variant="ghost">Back</WButton>
        <div style="display: flex; gap: 8px;">
          <WButton variant="secondary">Save draft</WButton>
          <WButton variant="primary">Continue</WButton>
        </div>
      </WFormActions>
    `,
  }),
};
