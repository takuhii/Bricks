import { ref } from 'vue';
import WSelect from './WSelect.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WSelect
 *
 * Dropdown select component for choosing from a list of options.
 *
 * ### Features
 * - Keyboard navigation support (Arrow keys, Enter, Escape)
 * - Accessible with proper ARIA attributes
 * - Size variants (small, medium, large)
 * - Validation states (default, valid, invalid)
 * - Disabled state support
 * - Click outside to close
 * - Auto-positioning to stay in viewport
 *
 * ### Usage
 * Use WSelect when users need to choose one option from a list of predefined choices.
 * The component provides a clean dropdown interface with full keyboard accessibility.
 */
const meta: Meta<typeof WSelect> = {
  title: 'Components/Select',
  component: WSelect,
  tags: ['autodocs'],
  argTypes: {
    modelValue: {
      control: 'text',
      description: 'Selected value (v-model)',
    },
    options: {
      control: 'object',
      description: 'Array of select options',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text',
    },
    disabled: {
      control: 'boolean',
      description: 'Disabled state',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size variant',
    },
    state: {
      control: 'select',
      options: ['default', 'valid', 'invalid'],
      description: 'Validation state',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WSelect>;

const defaultOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'date', label: 'Date' },
  { value: 'elderberry', label: 'Elderberry' },
];

export const Default: Story = {
  render: (args) => ({
    components: { WSelect },
    setup() {
      const selected = ref('');

      return {
        args: {
          ...args,
          options: defaultOptions,
        },
        selected,
      };
    },
    template: `
      <div>
        <p>Selected: {{ selected }}</p>
        <WSelect 
          v-model="selected"
          v-bind="args"
          @change="(event) => console.log('Changed:', event)"
        />
      </div>
    `,
  }),
  args: {
    placeholder: 'Choose a fruit',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WSelect },
    setup() {
      const smallValue = ref('');
      const mediumValue = ref('');
      const largeValue = ref('');

      return {
        smallValue,
        mediumValue,
        largeValue,
        options: defaultOptions,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <h4>Small</h4>
          <WSelect 
            v-model="smallValue"
            :options="options"
            size="small"
            placeholder="Small select"
          />
        </div>
        
        <div>
          <h4>Medium (Default)</h4>
          <WSelect 
            v-model="mediumValue"
            :options="options"
            size="medium"
            placeholder="Medium select"
          />
        </div>
        
        <div>
          <h4>Large</h4>
          <WSelect 
            v-model="largeValue"
            :options="options"
            size="large"
            placeholder="Large select"
          />
        </div>
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    components: { WSelect },
    setup() {
      const defaultValue = ref('apple');
      const validValue = ref('banana');
      const invalidValue = ref('');
      const disabledValue = ref('cherry');

      return {
        defaultValue,
        validValue,
        invalidValue,
        disabledValue,
        options: defaultOptions,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <h4>Default State</h4>
          <WSelect 
            v-model="defaultValue"
            :options="options"
            placeholder="Default select"
          />
        </div>
        
        <div>
          <h4>Valid State</h4>
          <WSelect 
            v-model="validValue"
            :options="options"
            state="valid"
            placeholder="Valid select"
          />
        </div>
        
        <div>
          <h4>Invalid State</h4>
          <WSelect 
            v-model="invalidValue"
            :options="options"
            state="invalid"
            placeholder="Invalid select"
          />
        </div>
        
        <div>
          <h4>Disabled State</h4>
          <WSelect 
            v-model="disabledValue"
            :options="options"
            disabled
            placeholder="Disabled select"
          />
        </div>
      </div>
    `,
  }),
};

export const WithDisabledOptions: Story = {
  render: () => ({
    components: { WSelect },
    setup() {
      const selected = ref('');

      const optionsWithDisabled = [
        { value: 'option1', label: 'Available Option 1' },
        { value: 'option2', label: 'Disabled Option', disabled: true },
        { value: 'option3', label: 'Available Option 2' },
        { value: 'option4', label: 'Another Disabled Option', disabled: true },
        { value: 'option5', label: 'Available Option 3' },
      ];

      return {
        selected,
        optionsWithDisabled,
      };
    },
    template: `
      <div>
        <p>Selected: {{ selected }}</p>
        <WSelect 
          v-model="selected"
          :options="optionsWithDisabled"
          placeholder="Select with disabled options"
        />
      </div>
    `,
  }),
};

export const LongList: Story = {
  render: () => ({
    components: { WSelect },
    setup() {
      const selected = ref('');

      const longOptions = Array.from({ length: 20 }, (_, i) => ({
        value: `option-${i + 1}`,
        label: `Option ${i + 1} - This is a longer label to test wrapping`,
      }));

      return {
        selected,
        longOptions,
      };
    },
    template: `
      <div>
        <p>Selected: {{ selected }}</p>
        <WSelect 
          v-model="selected"
          :options="longOptions"
          placeholder="Select from many options"
        />
      </div>
    `,
  }),
};
