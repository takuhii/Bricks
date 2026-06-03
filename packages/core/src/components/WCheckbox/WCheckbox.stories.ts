import { expect, userEvent, within } from 'storybook/test';
import { ref } from 'vue';
import WCheckbox from './WCheckbox.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WCheckbox> = {
  title: 'Components/Checkbox',
  component: WCheckbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Checkbox input component with proper accessibility for binary choices and multi-selection scenarios.

**Features:**
- Built-in label support with proper association
- Required field indicators
- Disabled state handling
- Two-way data binding with v-model
- Consistent styling with form system
- Proper focus management

**When to use:**
- Terms and conditions acceptance
- Feature toggles and preferences
- Multi-selection lists
- Boolean settings
- Opt-in/opt-out choices

**Accessibility:**
- Proper label association via for/id attributes
- Keyboard navigation support
- Screen reader compatible
- Focus indicators
- Required field announcements

**Form Integration:**
- Works seamlessly with WForm spacing
- Integrates with WFieldset grouping
- Supports validation patterns
- Compatible with form submission handling

**Best Practices:**
- Always provide clear, descriptive labels
- Use for binary choices (yes/no, on/off)
- Group related checkboxes in fieldsets
- Provide feedback for required fields
        `,
      },
    },
  },
  argTypes: {
    modelValue: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    invalid: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WCheckbox>;

export const Default: Story = {
  args: {
    label: 'Default checkbox',
    modelValue: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    // Initially unchecked
    await expect(checkbox).not.toBeChecked();

    // Click to check
    await userEvent.click(checkbox);
    await expect(checkbox).toBeChecked();

    // Click to uncheck
    await userEvent.click(checkbox);
    await expect(checkbox).not.toBeChecked();
  },
};

export const Checked: Story = {
  args: {
    label: 'Checked checkbox',
    modelValue: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled checkbox',
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox');

    await expect(checkbox).toBeDisabled();
  },
};

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked checkbox',
    modelValue: true,
    disabled: true,
  },
};

export const Invalid: Story = {
  args: {
    label: 'Invalid checkbox',
    invalid: true,
  },
};

export const Indeterminate: Story = {
  args: {
    label: 'Indeterminate checkbox',
    indeterminate: true,
  },
};

export const WithSlotContent: Story = {
  render: () => ({
    components: { WCheckbox },
    setup() {
      const checked = ref(false);
      return { checked };
    },
    template: `
      <WCheckbox v-model="checked">
        <strong>Custom label content</strong> with <em>formatting</em>
      </WCheckbox>
    `,
  }),
};

export const Interactive: Story = {
  render: () => ({
    components: { WCheckbox },
    setup() {
      const options = ref({
        option1: false,
        option2: true,
        option3: false,
      });
      return { options };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WCheckbox v-model="options.option1" label="Option 1" />
        <WCheckbox v-model="options.option2" label="Option 2" />
        <WCheckbox v-model="options.option3" label="Option 3" />
        <div style="margin-top: 1rem; padding: 1rem; background: #f5f5f5; border-radius: 4px;">
          <strong>Selected:</strong> {{ Object.entries(options).filter(([key, value]) => value).map(([key]) => key).join(', ') || 'None' }}
        </div>
      </div>
    `,
  }),
};

export const AllStates: Story = {
  render: () => ({
    components: { WCheckbox },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WCheckbox :model-value="false" label="Unchecked" />
        <WCheckbox :model-value="true" label="Checked" />
        <WCheckbox :indeterminate="true" label="Indeterminate" />
        <WCheckbox :model-value="false" disabled label="Disabled unchecked" />
        <WCheckbox :model-value="true" disabled label="Disabled checked" />
        <WCheckbox :model-value="false" invalid label="Invalid unchecked" />
        <WCheckbox :model-value="true" invalid label="Invalid checked" />
      </div>
    `,
  }),
};
