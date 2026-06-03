import { ref } from 'vue';
import WSlider from './WSlider.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WSlider> = {
  title: 'Components/Slider',
  component: WSlider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Slider input component for selecting a numeric value within a range.

**Features:**
- Configurable min, max, and step values
- Keyboard navigation (arrow keys, Home, End, Page Up/Down)
- Mouse drag and track click interaction
- Optional label, value display, and min/max labels
- Three size variants (small, medium, large)
- Custom value formatting
- Disabled state handling

**When to use:**
- Volume or brightness controls
- Price range selection
- Rating or scoring inputs
- Any numeric value within a bounded range

**Accessibility:**
- ARIA slider role with valuemin, valuemax, valuenow
- Keyboard navigation per WAI-ARIA slider pattern
- Proper label association
- Focus indicators
- Screen reader value announcements

**Form Integration:**
- Works with v-model for two-way binding
- Compatible with WForm and WFieldset grouping
        `,
      },
    },
  },
  argTypes: {
    modelValue: { control: { type: 'number' } },
    min: { control: { type: 'number' } },
    max: { control: { type: 'number' } },
    step: { control: { type: 'number' } },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    showValue: { control: 'boolean' },
    showMinMax: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WSlider>;

export const Default: Story = {
  render: (args) => ({
    components: { WSlider },
    setup() {
      const value = ref(args.modelValue ?? 50);
      return { args, value };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="value"
          :min="args.min"
          :max="args.max"
          :step="args.step"
          :label="args.label"
          :disabled="args.disabled"
          :show-value="args.showValue"
          :show-min-max="args.showMinMax"
          :size="args.size"
        />
      </div>
    `,
  }),
  args: {
    label: 'Volume',
    modelValue: 50,
    min: 0,
    max: 100,
    step: 1,
    showValue: true,
  },
};

export const Playground: Story = {
  render: (args) => ({
    components: { WSlider },
    setup() {
      const value = ref(args.modelValue ?? 50);
      return { args, value };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="value"
          :min="args.min"
          :max="args.max"
          :step="args.step"
          :label="args.label"
          :disabled="args.disabled"
          :show-value="args.showValue"
          :show-min-max="args.showMinMax"
          :size="args.size"
        />
        <div style="margin-top: 1rem; font-size: 0.875rem; color: #666;">
          <strong>Current value:</strong> {{ value }}
        </div>
      </div>
    `,
  }),
  args: {
    label: 'Interactive Slider',
    modelValue: 50,
    min: 0,
    max: 100,
    step: 1,
    disabled: false,
    showValue: true,
    showMinMax: true,
    size: 'medium',
  },
};

export const WithMinMax: Story = {
  render: (args) => ({
    components: { WSlider },
    setup() {
      const value = ref(args.modelValue ?? 250);
      return { args, value };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="value"
          :min="args.min"
          :max="args.max"
          :step="args.step"
          :label="args.label"
          :disabled="args.disabled"
          :show-value="args.showValue"
          :show-min-max="args.showMinMax"
          :size="args.size"
        />
      </div>
    `,
  }),
  args: {
    label: 'Price range',
    modelValue: 250,
    min: 0,
    max: 1000,
    step: 50,
    showValue: true,
    showMinMax: true,
  },
};

export const CustomStep: Story = {
  render: (args) => ({
    components: { WSlider },
    setup() {
      const value = ref(args.modelValue ?? 3);
      return { args, value };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="value"
          :min="args.min"
          :max="args.max"
          :step="args.step"
          :label="args.label"
          :disabled="args.disabled"
          :show-value="args.showValue"
          :show-min-max="args.showMinMax"
          :size="args.size"
        />
      </div>
    `,
  }),
  args: {
    label: 'Rating',
    modelValue: 3,
    min: 1,
    max: 5,
    step: 0.5,
    showValue: true,
    showMinMax: true,
  },
};

export const Disabled: Story = {
  render: (args) => ({
    components: { WSlider },
    setup() {
      const value = ref(args.modelValue ?? 30);
      return { args, value };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="value"
          :min="args.min"
          :max="args.max"
          :step="args.step"
          :label="args.label"
          :disabled="args.disabled"
          :show-value="args.showValue"
          :show-min-max="args.showMinMax"
          :size="args.size"
        />
      </div>
    `,
  }),
  args: {
    label: 'Disabled slider',
    modelValue: 30,
    disabled: true,
    showValue: true,
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WSlider },
    setup() {
      const small = ref(25);
      const medium = ref(50);
      const large = ref(75);
      return { small, medium, large };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 400px;">
        <WSlider v-model="small" label="Small" size="small" show-value />
        <WSlider v-model="medium" label="Medium" size="medium" show-value />
        <WSlider v-model="large" label="Large" size="large" show-value />
      </div>
    `,
  }),
};

export const CustomFormatter: Story = {
  render: () => ({
    components: { WSlider },
    setup() {
      const price = ref(500);
      const formatter = (v: number) => `£${v.toLocaleString()}`;
      return { price, formatter };
    },
    template: `
      <div style="max-width: 400px;">
        <WSlider
          v-model="price"
          label="Budget"
          :min="0"
          :max="2000"
          :step="100"
          show-value
          show-min-max
          :value-formatter="formatter"
        />
      </div>
    `,
  }),
};

export const AllStates: Story = {
  render: () => ({
    components: { WSlider },
    setup() {
      const a = ref(20);
      const b = ref(50);
      const c = ref(80);
      return { a, b, c };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem; max-width: 400px;">
        <WSlider v-model="a" label="Default" show-value show-min-max />
        <WSlider v-model="b" label="With value display" show-value />
        <WSlider :model-value="30" label="Disabled" disabled show-value />
        <WSlider v-model="c" label="Large step" :step="10" show-value show-min-max />
      </div>
    `,
  }),
};
