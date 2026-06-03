import WInput from './WInput.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WInput
 *
 * Text input with size variants, validation states, assistive text,
 * leading icon support, and hidden label option.
 */
const meta: Meta<typeof WInput> = {
  title: 'Components/Input',
  component: WInput,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'tel', 'url', 'search', 'number'],
    },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    required: { control: 'boolean' },
    hideLabel: { control: 'boolean' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    state: { control: 'select', options: ['default', 'valid', 'invalid'] },
    assistiveText: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WInput>;

export const Default: Story = {
  args: {
    label: 'Name',
    placeholder: 'Enter your name',
  },
};

export const Small: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search...',
    size: 'small',
  },
};

export const Large: Story = {
  args: {
    label: 'Full name',
    placeholder: 'Enter your full name',
    size: 'large',
  },
};

export const Valid: Story = {
  args: {
    label: 'Email',
    modelValue: 'user@example.com',
    state: 'valid',
    assistiveText: 'Email is available.',
  },
};

export const Invalid: Story = {
  args: {
    label: 'Email',
    modelValue: 'not-an-email',
    state: 'invalid',
    assistiveText: 'Please enter a valid email address.',
    required: true,
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    modelValue: 'Cannot edit',
    disabled: true,
  },
};

export const ReadOnly: Story = {
  args: {
    label: 'Read only',
    modelValue: 'Cannot change this',
    readonly: true,
  },
};

export const Password: Story = {
  args: {
    type: 'password',
    label: 'Password',
    placeholder: 'Enter password',
  },
};

export const HiddenLabel: Story = {
  args: {
    label: 'Search',
    hideLabel: true,
    placeholder: 'Search...',
    size: 'small',
  },
};

export const MobileViewport: Story = {
  args: {
    label: 'Email',
    placeholder: 'Enter your email',
    size: 'large',
    assistiveText: 'We will never share your email.',
  },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
