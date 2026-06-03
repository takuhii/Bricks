import { ref } from 'vue';
import WTextarea from './WTextarea.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WTextarea
 *
 * Multi-line text input with size variants, validation states, resize control,
 * character counting, and helper text.
 */
const meta: Meta<typeof WTextarea> = {
  title: 'Components/Textarea',
  component: WTextarea,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    rows: { control: 'number' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    state: { control: 'select', options: ['default', 'valid', 'invalid'] },
    resize: {
      control: 'select',
      options: ['none', 'vertical', 'horizontal', 'both'],
    },
    maxLength: { control: 'number' },
    showCharCount: { control: 'boolean' },
    helperText: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WTextarea>;

export const Default: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter a description...',
  },
};

export const Small: Story = {
  args: {
    label: 'Comment',
    size: 'small',
    placeholder: 'Leave a comment...',
    rows: 2,
  },
};

export const Large: Story = {
  args: {
    label: 'Message',
    size: 'large',
    placeholder: 'Write your message...',
    rows: 6,
  },
};

export const WithCharacterCount: Story = {
  render: () => ({
    components: { WTextarea },
    setup() {
      const text = ref('');
      return { text };
    },
    template: `
      <WTextarea
        v-model="text"
        label="Bio"
        placeholder="Tell us about yourself..."
        :max-length="200"
        :show-char-count="true"
      />
    `,
  }),
};

export const Valid: Story = {
  args: {
    label: 'Feedback',
    modelValue: 'Looks great!',
    state: 'valid',
    helperText: 'Thank you for your feedback.',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Feedback',
    modelValue: '',
    state: 'invalid',
    helperText: 'This field is required.',
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Notes',
    modelValue: 'This field is disabled.',
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    label: 'Terms',
    modelValue: 'These terms cannot be edited.',
    readonly: true,
  },
};

export const NoResize: Story = {
  args: {
    label: 'Fixed size',
    placeholder: 'Cannot be resized...',
    resize: 'none',
    rows: 4,
  },
};

export const MobileViewport: Story = {
  render: () => ({
    components: { WTextarea },
    setup() {
      const text = ref('');
      return { text };
    },
    template: `
      <WTextarea
        v-model="text"
        label="Feedback"
        placeholder="Tell us what you think..."
        size="large"
        :max-length="500"
        :show-char-count="true"
      />
    `,
  }),
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
