import WFormFieldGroup from './WFormFieldGroup.vue';
import WInput from '../WInput/WInput.vue';
import WSelect from '../WSelect/WSelect.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WFormFieldGroup> = {
  title: 'Components/FormFieldGroup',
  component: WFormFieldGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Groups related form fields into a horizontal row with consistent spacing. Use inside \`WForm\` to lay out fields that belong together (e.g. first name + last name, city + postcode).

Fields inside the group are displayed side by side on desktop and stack on mobile.
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFormFieldGroup>;

export const Default: Story = {
  render: () => ({
    components: { WFormFieldGroup, WInput },
    template: `
      <div style="max-width: 600px;">
        <WFormFieldGroup>
          <WInput label="First name" placeholder="John" />
          <WInput label="Last name" placeholder="Smith" />
        </WFormFieldGroup>
      </div>
    `,
  }),
};

export const ThreeFields: Story = {
  render: () => ({
    components: { WFormFieldGroup, WInput },
    template: `
      <div style="max-width: 600px;">
        <WFormFieldGroup>
          <WInput label="House number" placeholder="42" />
          <WInput label="Street" placeholder="High Street" />
          <WInput label="Postcode" placeholder="CV1 1AA" />
        </WFormFieldGroup>
      </div>
    `,
  }),
};

export const MixedFieldTypes: Story = {
  render: () => ({
    components: { WFormFieldGroup, WInput, WSelect },
    template: `
      <div style="max-width: 600px;">
        <WFormFieldGroup>
          <WInput label="City" placeholder="Coventry" />
          <WSelect label="County" :options="[
            { label: 'West Midlands', value: 'wm' },
            { label: 'Warwickshire', value: 'war' },
            { label: 'Staffordshire', value: 'staff' },
          ]" />
        </WFormFieldGroup>
      </div>
    `,
  }),
};

export const StackedGroups: Story = {
  render: () => ({
    components: { WFormFieldGroup, WInput },
    template: `
      <div style="max-width: 600px; display: flex; flex-direction: column; gap: 16px;">
        <WFormFieldGroup>
          <WInput label="First name" placeholder="John" />
          <WInput label="Last name" placeholder="Smith" />
        </WFormFieldGroup>
        <WFormFieldGroup>
          <WInput label="Email" type="email" placeholder="john@example.com" />
          <WInput label="Phone" type="tel" placeholder="07700 900000" />
        </WFormFieldGroup>
      </div>
    `,
  }),
};
