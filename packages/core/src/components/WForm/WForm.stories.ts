import WForm from './WForm.vue';
import WButton from '../WButton/WButton.vue';
import WCheckbox from '../WCheckbox/WCheckbox.vue';
import WFormActions from '../WFormActions/WFormActions.vue';
import WFormFieldGroup from '../WFormFieldGroup/WFormFieldGroup.vue';
import WInput from '../WInput/WInput.vue';
import WTextarea from '../WTextarea/WTextarea.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WForm> = {
  title: 'Components/Form',
  component: WForm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Form container component that provides consistent spacing and layout for form elements.

**Features:**
- Three spacing variants (compact, default, comfortable)
- Automatic form element spacing
- Disabled state that affects all child elements
- Semantic HTML form structure
- Event handling for submit and reset

**Related Components:**
- **WFormFieldGroup**: Groups related form fields
- **WFormActions**: Handles button layouts and alignment
- **WFieldset**: Semantic grouping with legend
- **WInput, WTextarea, WCheckbox**: Form controls

**When to use:**
- User registration and login
- Contact forms
- Settings and preferences
- Data collection
- Any structured user input

**Spacing Options:**
- **Compact**: Minimal spacing for dense forms
- **Default**: Standard spacing for most use cases
- **Comfortable**: Generous spacing for accessibility

**Best Practices:**
- Use WFieldset for logical groupings
- Place primary actions in WFormActions
- Group related fields with WFormFieldGroup
- Provide clear labels and validation messages
        `,
      },
    },
  },
  argTypes: {
    spacing: {
      control: 'select',
      options: ['compact', 'default', 'comfortable'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WForm>;

export const Default: Story = {
  args: {
    spacing: 'default',
  },
  render: (args) => ({
    components: {
      WForm,
      WFormFieldGroup,
      WFormActions,
      WInput,
      WTextarea,
      WCheckbox,
      WButton,
    },
    setup() {
      return { args };
    },
    template: `
      <WForm v-bind="args" @submit="onSubmit">
        <WFormFieldGroup>
          <WInput label="First Name" placeholder="Enter your first name" />
          <WInput label="Last Name" placeholder="Enter your last name" />
        </WFormFieldGroup>
        
        <WInput label="Email" type="email" placeholder="Enter your email" />
        
        <WTextarea label="Message" placeholder="Enter your message" />
        
        <WCheckbox label="I agree to the terms and conditions" />
        
        <WFormActions>
          <WButton type="submit" variant="primary">Submit</WButton>
          <WButton type="reset" variant="secondary">Reset</WButton>
        </WFormActions>
      </WForm>
    `,
    methods: {
      onSubmit(event: Event) {
        event.preventDefault();
        console.log('Form submitted');
      },
    },
  }),
};

export const Spacing: Story = {
  render: () => ({
    components: { WForm, WInput, WButton, WFormActions },
    template: `
      <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 2rem;">
        <div>
          <h3>Compact</h3>
          <WForm spacing="compact">
            <WInput label="Name" placeholder="Your name" />
            <WInput label="Email" placeholder="Your email" />
            <WFormActions>
              <WButton variant="primary">Submit</WButton>
            </WFormActions>
          </WForm>
        </div>
        
        <div>
          <h3>Default</h3>
          <WForm spacing="default">
            <WInput label="Name" placeholder="Your name" />
            <WInput label="Email" placeholder="Your email" />
            <WFormActions>
              <WButton variant="primary">Submit</WButton>
            </WFormActions>
          </WForm>
        </div>
        
        <div>
          <h3>Comfortable</h3>
          <WForm spacing="comfortable">
            <WInput label="Name" placeholder="Your name" />
            <WInput label="Email" placeholder="Your email" />
            <WFormActions>
              <WButton variant="primary">Submit</WButton>
            </WFormActions>
          </WForm>
        </div>
      </div>
    `,
  }),
};

export const ActionAlignment: Story = {
  render: () => ({
    components: { WForm, WInput, WButton, WFormActions },
    template: `
      <div style="display: grid; gap: 2rem;">
        <div>
          <h3>Left Aligned (Default)</h3>
          <WForm>
            <WInput label="Name" placeholder="Your name" />
            <WFormActions alignment="left">
              <WButton variant="primary">Submit</WButton>
              <WButton variant="secondary">Cancel</WButton>
            </WFormActions>
          </WForm>
        </div>
        
        <div>
          <h3>Right Aligned</h3>
          <WForm>
            <WInput label="Name" placeholder="Your name" />
            <WFormActions alignment="right">
              <WButton variant="primary">Submit</WButton>
              <WButton variant="secondary">Cancel</WButton>
            </WFormActions>
          </WForm>
        </div>
        
        <div>
          <h3>Center Aligned</h3>
          <WForm>
            <WInput label="Name" placeholder="Your name" />
            <WFormActions alignment="center">
              <WButton variant="primary">Submit</WButton>
              <WButton variant="secondary">Cancel</WButton>
            </WFormActions>
          </WForm>
        </div>
        
        <div>
          <h3>Space Between</h3>
          <WForm>
            <WInput label="Name" placeholder="Your name" />
            <WFormActions alignment="space-between">
              <WButton variant="secondary">Back</WButton>
              <WButton variant="primary">Next</WButton>
            </WFormActions>
          </WForm>
        </div>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    components: { WForm, WInput, WTextarea, WCheckbox, WButton, WFormActions },
    setup() {
      return { args };
    },
    template: `
      <WForm v-bind="args">
        <WInput label="Name" placeholder="Your name" />
        <WInput label="Email" placeholder="Your email" />
        <WTextarea label="Message" placeholder="Your message" />
        <WCheckbox label="Subscribe to newsletter" />
        <WFormActions>
          <WButton variant="primary">Submit</WButton>
          <WButton variant="secondary">Cancel</WButton>
        </WFormActions>
      </WForm>
    `,
  }),
};

export const ComplexForm: Story = {
  render: () => ({
    components: {
      WForm,
      WFormFieldGroup,
      WFormActions,
      WInput,
      WTextarea,
      WCheckbox,
      WButton,
    },
    template: `
      <WForm spacing="default" @submit="onSubmit">
        <h2>Contact Information</h2>
        
        <WFormFieldGroup>
          <WInput label="First Name" placeholder="Enter your first name" required />
          <WInput label="Last Name" placeholder="Enter your last name" required />
        </WFormFieldGroup>
        
        <WFormFieldGroup>
          <WInput label="Email" type="email" placeholder="Enter your email" required />
          <WInput label="Phone" type="tel" placeholder="Enter your phone number" />
        </WFormFieldGroup>
        
        <WInput label="Company" placeholder="Enter your company name" />
        
        <WTextarea label="Message" placeholder="Tell us about your project" :rows="4" />
        
        <WFormFieldGroup>
          <WCheckbox label="I agree to the terms and conditions" />
          <WCheckbox label="Subscribe to our newsletter" />
        </WFormFieldGroup>
        
        <WFormActions alignment="space-between">
          <WButton type="reset" variant="secondary">Clear Form</WButton>
          <div style="display: flex; gap: 1rem;">
            <WButton type="button" variant="outline">Save Draft</WButton>
            <WButton type="submit" variant="primary">Send Message</WButton>
          </div>
        </WFormActions>
      </WForm>
    `,
    methods: {
      onSubmit(event: Event) {
        event.preventDefault();
        console.log('Complex form submitted');
      },
    },
  }),
};
