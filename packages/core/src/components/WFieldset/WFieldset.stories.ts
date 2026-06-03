import WFieldset from './WFieldset.vue';
import WButton from '../WButton/WButton.vue';
import WCheckbox from '../WCheckbox/WCheckbox.vue';
import WFormActions from '../WFormActions/WFormActions.vue';
import WInput from '../WInput/WInput.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WFieldset> = {
  title: 'Components/Fieldset',
  component: WFieldset,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: 'boolean',
    },
    legend: {
      control: 'text',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A fieldset component for grouping related form controls with proper semantic structure and styling.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFieldset>;

export const Default: Story = {
  args: {
    legend: 'Personal Information',
    size: 'medium',
  },
  render: (args) => ({
    components: { WFieldset, WInput },
    setup() {
      return { args };
    },
    template: `
      <WFieldset v-bind="args">
        <WInput label="First Name" placeholder="Enter your first name" />
        <WInput label="Last Name" placeholder="Enter your last name" />
        <WInput label="Email" type="email" placeholder="Enter your email" />
      </WFieldset>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WFieldset, WInput },
    template: `
      <div style="display: grid; gap: 2rem;">
        <WFieldset legend="Small Fieldset" size="small">
          <WInput label="Name" placeholder="Your name" />
          <WInput label="Email" placeholder="Your email" />
        </WFieldset>
        
        <WFieldset legend="Medium Fieldset" size="medium">
          <WInput label="Name" placeholder="Your name" />
          <WInput label="Email" placeholder="Your email" />
        </WFieldset>
        
        <WFieldset legend="Large Fieldset" size="large">
          <WInput label="Name" placeholder="Your name" />
          <WInput label="Email" placeholder="Your email" />
        </WFieldset>
      </div>
    `,
  }),
};

export const WithCheckboxes: Story = {
  render: () => ({
    components: { WFieldset, WCheckbox },
    template: `
      <WFieldset legend="Preferences">
        <WCheckbox label="Subscribe to newsletter" />
        <WCheckbox label="Receive promotional emails" />
        <WCheckbox label="Enable notifications" />
        <WCheckbox label="Share data with partners" />
      </WFieldset>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    components: { WFieldset, WInput, WCheckbox },
    setup() {
      return { args };
    },
    template: `
      <WFieldset v-bind="args" legend="Disabled Fieldset">
        <WInput label="Name" placeholder="Your name" />
        <WInput label="Email" placeholder="Your email" />
        <WCheckbox label="Subscribe to newsletter" />
      </WFieldset>
    `,
  }),
};

export const CustomLegend: Story = {
  render: () => ({
    components: { WFieldset, WInput },
    template: `
      <WFieldset>
        <template #legend>
          <span style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-size: 1.25rem;">👤</span>
            <span>Account Details</span>
            <span style="color: #ef4444; font-size: 0.875rem;">(Required)</span>
          </span>
        </template>
        
        <WInput label="Username" placeholder="Enter username" />
        <WInput label="Password" type="password" placeholder="Enter password" />
        <WInput label="Confirm Password" type="password" placeholder="Confirm password" />
      </WFieldset>
    `,
  }),
};

export const NoLegend: Story = {
  render: () => ({
    components: { WFieldset, WInput },
    template: `
      <WFieldset>
        <WInput label="Search Query" placeholder="Enter search terms" />
        <WInput label="Category" placeholder="Select category" />
      </WFieldset>
    `,
  }),
};

export const NestedFieldsets: Story = {
  render: () => ({
    components: { WFieldset, WInput, WCheckbox },
    template: `
      <WFieldset legend="User Registration" size="large">
        <WFieldset legend="Personal Information" size="medium">
          <WInput label="First Name" placeholder="Enter first name" />
          <WInput label="Last Name" placeholder="Enter last name" />
          <WInput label="Date of Birth" type="date" />
        </WFieldset>
        
        <WFieldset legend="Contact Information" size="medium">
          <WInput label="Email" type="email" placeholder="Enter email" />
          <WInput label="Phone" type="tel" placeholder="Enter phone number" />
          <WInput label="Address" placeholder="Enter address" />
        </WFieldset>
        
        <WFieldset legend="Preferences" size="small">
          <WCheckbox label="Email notifications" />
          <WCheckbox label="SMS notifications" />
        </WFieldset>
      </WFieldset>
    `,
  }),
};

export const InForm: Story = {
  render: () => ({
    components: { WFieldset, WInput, WCheckbox, WButton, WFormActions },
    template: `
      <form style="display: flex; flex-direction: column; gap: 1.5rem;">
        <WFieldset legend="Account Information">
          <WInput label="Username" placeholder="Choose a username" />
          <WInput label="Email" type="email" placeholder="Enter your email" />
          <WInput label="Password" type="password" placeholder="Create a password" />
        </WFieldset>
        
        <WFieldset legend="Profile Details">
          <WInput label="Display Name" placeholder="How should we display your name?" />
          <WInput label="Bio" placeholder="Tell us about yourself" />
          <WInput label="Website" type="url" placeholder="Your website URL" />
        </WFieldset>
        
        <WFieldset legend="Privacy Settings">
          <WCheckbox label="Make profile public" />
          <WCheckbox label="Allow others to contact me" />
          <WCheckbox label="Show my email address" />
        </WFieldset>
        
        <WFormActions alignment="right">
          <WButton variant="secondary">Cancel</WButton>
          <WButton variant="primary" type="submit">Create Account</WButton>
        </WFormActions>
      </form>
    `,
  }),
};
