import { ref } from 'vue';
import WRadio from './WRadio.vue';
import WRadioGroup from '../WRadioGroup/WRadioGroup.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WRadio
 *
 * Radio button component for single selection from multiple options.
 *
 * ### Features
 * - Single selection from multiple options
 * - Works standalone or within WRadioGroup
 * - Size variants (small, medium, large)
 * - Accessible with proper ARIA attributes
 * - Keyboard navigation support
 * - Custom styling with CSS variables
 *
 * ### Usage
 * Use WRadio for single selection scenarios. For grouped radio buttons,
 * wrap multiple WRadio components in a WRadioGroup for better semantics
 * and automatic name management.
 */
const meta: Meta<typeof WRadio> = {
  title: 'Components/Radio',
  component: WRadio,
  tags: ['autodocs'],
  argTypes: {
    label: {
      control: 'text',
      description: 'Radio button label',
    },
    value: {
      control: 'text',
      description: 'Radio button value',
    },
    modelValue: {
      control: 'text',
      description: 'v-model binding',
    },
    name: {
      control: 'text',
      description: 'Input name attribute',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    required: {
      control: 'boolean',
      description: 'Required field',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size variant',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WRadio>;

export const Default: Story = {
  render: (args) => ({
    components: { WRadio },
    setup() {
      const selected = ref('');

      return {
        args,
        selected,
      };
    },
    template: `
      <div>
        <p>Selected: {{ selected }}</p>
        <WRadio 
          v-model="selected"
          v-bind="args"
        />
      </div>
    `,
  }),
  args: {
    label: 'Option 1',
    value: 'option1',
    name: 'example',
  },
};

export const RadioGroup: Story = {
  render: () => ({
    components: { WRadio, WRadioGroup },
    setup() {
      const selectedColor = ref('blue');
      const selectedSize = ref('medium');

      return {
        selectedColor,
        selectedSize,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <p>Selected color: {{ selectedColor }}</p>
          <WRadioGroup v-model="selectedColor" name="color" legend="Choose a color">
            <WRadio value="red" label="Red" />
            <WRadio value="blue" label="Blue" />
            <WRadio value="green" label="Green" />
            <WRadio value="yellow" label="Yellow" />
          </WRadioGroup>
        </div>
        
        <div>
          <p>Selected size: {{ selectedSize }}</p>
          <WRadioGroup 
            v-model="selectedSize" 
            name="size" 
            legend="Choose a size"
            orientation="horizontal"
          >
            <WRadio value="small" label="Small" />
            <WRadio value="medium" label="Medium" />
            <WRadio value="large" label="Large" />
          </WRadioGroup>
        </div>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WRadio, WRadioGroup },
    setup() {
      const smallValue = ref('option1');
      const mediumValue = ref('option2');
      const largeValue = ref('option3');

      return {
        smallValue,
        mediumValue,
        largeValue,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h4>Small</h4>
          <WRadioGroup v-model="smallValue" name="small" size="small">
            <WRadio value="option1" label="Small Option 1" />
            <WRadio value="option2" label="Small Option 2" />
          </WRadioGroup>
        </div>
        
        <div>
          <h4>Medium (Default)</h4>
          <WRadioGroup v-model="mediumValue" name="medium" size="medium">
            <WRadio value="option1" label="Medium Option 1" />
            <WRadio value="option2" label="Medium Option 2" />
          </WRadioGroup>
        </div>
        
        <div>
          <h4>Large</h4>
          <WRadioGroup v-model="largeValue" name="large" size="large">
            <WRadio value="option1" label="Large Option 1" />
            <WRadio value="option2" label="Large Option 2" />
          </WRadioGroup>
        </div>
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    components: { WRadio, WRadioGroup },
    setup() {
      const normalValue = ref('option1');
      const disabledValue = ref('option2');

      return {
        normalValue,
        disabledValue,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h4>Normal State</h4>
          <WRadioGroup v-model="normalValue" name="normal" legend="Normal options">
            <WRadio value="option1" label="Option 1" />
            <WRadio value="option2" label="Option 2" />
            <WRadio value="option3" label="Option 3" />
          </WRadioGroup>
        </div>
        
        <div>
          <h4>Disabled Group</h4>
          <WRadioGroup v-model="disabledValue" name="disabled" legend="Disabled options" disabled>
            <WRadio value="option1" label="Disabled Option 1" />
            <WRadio value="option2" label="Disabled Option 2" />
            <WRadio value="option3" label="Disabled Option 3" />
          </WRadioGroup>
        </div>
        
        <div>
          <h4>Individual Disabled</h4>
          <WRadioGroup v-model="normalValue" name="mixed" legend="Mixed states">
            <WRadio value="option1" label="Available Option" />
            <WRadio value="option2" label="Disabled Option" disabled />
            <WRadio value="option3" label="Another Available Option" />
          </WRadioGroup>
        </div>
      </div>
    `,
  }),
};

export const Standalone: Story = {
  render: () => ({
    components: { WRadio },
    setup() {
      const value1 = ref('');
      const value2 = ref('');

      return {
        value1,
        value2,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <p>Standalone radio buttons (not recommended for groups):</p>
        <WRadio v-model="value1" value="standalone1" name="standalone1" label="Standalone Radio 1" />
        <WRadio v-model="value2" value="standalone2" name="standalone2" label="Standalone Radio 2" />
        <p>Value 1: {{ value1 }}</p>
        <p>Value 2: {{ value2 }}</p>
      </div>
    `,
  }),
};
