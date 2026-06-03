import { ref } from 'vue';
import WQuantitySelector from './WQuantitySelector.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WQuantitySelector> = {
  title: 'Components/QuantitySelector',
  component: WQuantitySelector,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Quantity selector with +/- stepper buttons and direct input.

**Features:**
- Plus/minus buttons with configurable step
- Direct number input with validation
- Min/max clamping
- v-model support
- Optional label
- Three sizes: small, medium, large
- Disabled state
- Hides native number spinners

**Usage:**
\`\`\`vue
<WQuantitySelector v-model="qty" :min="1" :max="99" label="Quantity" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    modelValue: { control: 'number' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};

export default meta;
type Story = StoryObj<typeof WQuantitySelector>;

export const Default: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const qty = ref(1);
      return { qty };
    },
    template: '<WQuantitySelector v-model="qty" />',
  }),
};

export const WithLabel: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const qty = ref(1);
      return { qty };
    },
    template: '<WQuantitySelector v-model="qty" label="Quantity" />',
  }),
};

export const WithMinMax: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const qty = ref(1);
      return { qty };
    },
    template:
      '<WQuantitySelector v-model="qty" :min="1" :max="10" label="Qty (1-10)" />',
  }),
};

export const CustomStep: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const qty = ref(5);
      return { qty };
    },
    template:
      '<WQuantitySelector v-model="qty" :step="5" :min="5" :max="100" label="Pack quantity" />',
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const qty = ref(3);
      return { qty };
    },
    template:
      '<WQuantitySelector v-model="qty" disabled label="Out of stock" />',
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WQuantitySelector },
    setup() {
      const s = ref(1);
      const m = ref(1);
      const l = ref(1);
      return { s, m, l };
    },
    template: `
      <div style="display: flex; gap: 2rem; align-items: flex-end;">
        <WQuantitySelector v-model="s" size="small" label="Small" />
        <WQuantitySelector v-model="m" size="medium" label="Medium" />
        <WQuantitySelector v-model="l" size="large" label="Large" />
      </div>
    `,
  }),
};
