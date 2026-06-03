import { expect, userEvent, within } from 'storybook/test';
import { ref } from 'vue';
import WSwitch from './WSwitch.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WSwitch> = {
  title: 'Components/Switch',
  component: WSwitch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Toggle switch component for binary on/off choices such as opting in or out of features.

**Features:**
- Two-way data binding with v-model
- Three size variants (small, medium, large)
- Disabled state handling
- Smooth transition animations
- Slot support for custom label content

**When to use:**
- Feature toggles and preferences
- Opt-in/opt-out choices
- Settings that take effect immediately
- Any binary on/off control where the result is instant

**Accessibility:**
- Uses role="switch" with aria-checked
- Keyboard toggle via Space
- Proper label association
- Focus indicators
- Screen reader compatible
        `,
      },
    },
  },
  argTypes: {
    modelValue: { control: 'boolean' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WSwitch>;

export const Default: Story = {
  render: (args) => ({
    components: { WSwitch },
    setup() {
      const value = ref(args.modelValue ?? false);
      return { args, value };
    },
    template: `
      <WSwitch
        v-model="value"
        :label="args.label"
        :disabled="args.disabled"
        :size="args.size"
      />
    `,
  }),
  args: {
    label: 'Enable notifications',
    modelValue: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('switch');

    // Initially off
    await expect(toggle).not.toBeChecked();

    // Click to turn on
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();

    // Click to turn off
    await userEvent.click(toggle);
    await expect(toggle).not.toBeChecked();
  },
};

export const Playground: Story = {
  render: (args) => ({
    components: { WSwitch },
    setup() {
      const value = ref(args.modelValue ?? false);
      return { args, value };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WSwitch
          v-model="value"
          :label="args.label"
          :disabled="args.disabled"
          :size="args.size"
        />
        <div style="font-size: 0.875rem; color: #666;">
          <strong>State:</strong> {{ value ? 'On' : 'Off' }}
        </div>
      </div>
    `,
  }),
  args: {
    label: 'Interactive Switch',
    modelValue: false,
    disabled: false,
    size: 'medium',
  },
};

export const Checked: Story = {
  render: (args) => ({
    components: { WSwitch },
    setup() {
      const value = ref(true);
      return { args, value };
    },
    template: `<WSwitch v-model="value" :label="args.label" />`,
  }),
  args: {
    label: 'Enabled feature',
  },
};

export const Disabled: Story = {
  render: (args) => ({
    components: { WSwitch },
    setup() {
      const value = ref(args.modelValue ?? false);
      return { args, value };
    },
    template: `<WSwitch v-model="value" :label="args.label" disabled />`,
  }),
  args: {
    label: 'Disabled switch',
    modelValue: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole('switch');

    await expect(toggle).toBeDisabled();
  },
};

export const DisabledChecked: Story = {
  render: (args) => ({
    components: { WSwitch },
    setup() {
      const value = ref(true);
      return { args, value };
    },
    template: `<WSwitch v-model="value" :label="args.label" disabled />`,
  }),
  args: {
    label: 'Disabled (on)',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WSwitch },
    setup() {
      const small = ref(true);
      const medium = ref(true);
      const large = ref(true);
      return { small, medium, large };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <WSwitch v-model="small" label="Small" size="small" />
        <WSwitch v-model="medium" label="Medium" size="medium" />
        <WSwitch v-model="large" label="Large" size="large" />
      </div>
    `,
  }),
};

export const WithSlotContent: Story = {
  render: () => ({
    components: { WSwitch },
    setup() {
      const value = ref(false);
      return { value };
    },
    template: `
      <WSwitch v-model="value">
        <strong>Marketing emails</strong> — receive offers and updates
      </WSwitch>
    `,
  }),
};

export const OptInGroup: Story = {
  render: () => ({
    components: { WSwitch },
    setup() {
      const prefs = ref({
        email: true,
        sms: false,
        push: true,
        analytics: false,
      });
      return { prefs };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; max-width: 360px;">
        <WSwitch v-model="prefs.email" label="Email notifications" />
        <WSwitch v-model="prefs.sms" label="SMS notifications" />
        <WSwitch v-model="prefs.push" label="Push notifications" />
        <WSwitch v-model="prefs.analytics" label="Usage analytics" />
        <div style="margin-top: 0.5rem; padding: 1rem; background: #f5f5f5; border-radius: 4px; font-size: 0.875rem;">
          <strong>Active:</strong> {{ Object.entries(prefs).filter(([, v]) => v).map(([k]) => k).join(', ') || 'None' }}
        </div>
      </div>
    `,
  }),
};

export const AllStates: Story = {
  render: () => ({
    components: { WSwitch },
    setup() {
      const a = ref(false);
      const b = ref(true);
      return { a, b };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WSwitch v-model="a" label="Off" />
        <WSwitch v-model="b" label="On" />
        <WSwitch :model-value="false" label="Disabled off" disabled />
        <WSwitch :model-value="true" label="Disabled on" disabled />
      </div>
    `,
  }),
};
