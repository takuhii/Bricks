import { ref } from 'vue';
import WRadioGroup from './WRadioGroup.vue';
import WRadio from '../WRadio/WRadio.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WRadioGroup> = {
  title: 'Components/RadioGroup',
  component: WRadioGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Groups radio buttons with a shared name, legend, and coordinated selection state. Provides context to child \`WRadio\` components for size, disabled, and required state.

**Orientation:** vertical (default) or horizontal.
**Sizes:** small, medium, large — inherited by all child radios.
        `,
      },
    },
  },
  argTypes: {
    name: { control: 'text' },
    legend: { control: 'text' },
    orientation: {
      control: 'select',
      options: ['vertical', 'horizontal'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WRadioGroup>;

export const Default: Story = {
  render: (args) => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const selected = ref('delivery');
      return { args, selected };
    },
    template: `
      <WRadioGroup v-model="selected" name="delivery" legend="Delivery method">
        <WRadio value="delivery" label="Home delivery (from £4)" />
        <WRadio value="collect" label="FREE Click & Collect" />
        <WRadio value="rapid" label="Rapid delivery (within 3 hours)" />
      </WRadioGroup>
      <p style="margin-top: 12px; font-size: 14px; color: #6b7280;">Selected: {{ selected }}</p>
    `,
  }),
};

export const Horizontal: Story = {
  render: () => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const size = ref('medium');
      return { size };
    },
    template: `
      <WRadioGroup v-model="size" name="size" legend="Size" orientation="horizontal">
        <WRadio value="small" label="Small" />
        <WRadio value="medium" label="Medium" />
        <WRadio value="large" label="Large" />
      </WRadioGroup>
      <p style="margin-top: 12px; font-size: 14px; color: #6b7280;">Selected: {{ size }}</p>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const a = ref('a1');
      const b = ref('b1');
      const c = ref('c1');
      return { a, b, c };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 24px;">
        <WRadioGroup v-model="a" name="small-group" legend="Small" size="small">
          <WRadio value="a1" label="Option A" />
          <WRadio value="a2" label="Option B" />
        </WRadioGroup>

        <WRadioGroup v-model="b" name="medium-group" legend="Medium" size="medium">
          <WRadio value="b1" label="Option A" />
          <WRadio value="b2" label="Option B" />
        </WRadioGroup>

        <WRadioGroup v-model="c" name="large-group" legend="Large" size="large">
          <WRadio value="c1" label="Option A" />
          <WRadio value="c2" label="Option B" />
        </WRadioGroup>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const selected = ref('standard');
      return { selected };
    },
    template: `
      <WRadioGroup v-model="selected" name="disabled-group" legend="Payment method" disabled>
        <WRadio value="standard" label="Standard card" />
        <WRadio value="paypal" label="PayPal" />
        <WRadio value="klarna" label="Klarna" />
      </WRadioGroup>
    `,
  }),
};

export const Required: Story = {
  render: () => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const selected = ref('');
      return { selected };
    },
    template: `
      <WRadioGroup v-model="selected" name="required-group" legend="Preferred contact method" required>
        <WRadio value="email" label="Email" />
        <WRadio value="phone" label="Phone" />
        <WRadio value="post" label="Post" />
      </WRadioGroup>
    `,
  }),
};

export const WithoutLegend: Story = {
  render: () => ({
    components: { WRadioGroup, WRadio },
    setup() {
      const selected = ref('yes');
      return { selected };
    },
    template: `
      <WRadioGroup v-model="selected" name="no-legend" orientation="horizontal">
        <WRadio value="yes" label="Yes" />
        <WRadio value="no" label="No" />
      </WRadioGroup>
    `,
  }),
};
