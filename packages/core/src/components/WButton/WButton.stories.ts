import { expect, fn, userEvent, within } from 'storybook/test';
import WButton from './WButton.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WButton> = {
  title: 'Components/Button',
  component: WButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Interactive button component with multiple variants and states for user actions.

**Features:**
- Multiple visual variants (primary, secondary, outline, ghost, danger)
- Three sizes (small, medium, large) 
- Loading states with built-in spinner
- Disabled state handling
- Proper accessibility with focus management
- Support for different button types (button, submit, reset)

**When to use:**
- Primary actions (form submissions, confirmations)
- Secondary actions (cancel, back buttons)
- Destructive actions (delete, remove)
- Call-to-action elements

**Accessibility:**
- Proper focus indicators
- Screen reader compatible
- Keyboard navigation support
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    type: {
      control: 'select',
      options: ['button', 'submit', 'reset'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WButton>;

export const Primary: Story = {
  args: {
    label: 'Primary Button',
    variant: 'primary',
    onClick: fn(),
  },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button', { name: 'Primary Button' });

    // Button is rendered and enabled
    await expect(button).toBeEnabled();
    await expect(button).toHaveClass('button--primary');

    // Click fires the handler
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledOnce();
  },
};

export const Playground: Story = {
  render: (args) => ({
    components: { WButton },
    setup() {
      const handleClick = () => {
        console.log('Button clicked!', args);
      };

      return { args, handleClick };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <WButton 
            :variant="args.variant"
            :size="args.size"
            :type="args.type"
            :disabled="args.disabled"
            :loading="args.loading"
            @click="handleClick"
          >
            {{ args.label }}
          </WButton>
        </div>
        <div style="font-size: 0.875rem; color: #666;">
          Use the controls below to customize the button. Check the console for click events.
        </div>
      </div>
    `,
  }),
  args: {
    label: 'Interactive Button',
    variant: 'primary',
    size: 'medium',
    type: 'button',
    disabled: false,
    loading: false,
  },
};

export const Secondary: Story = {
  args: {
    label: 'Secondary Button',
    variant: 'secondary',
  },
};

export const Outline: Story = {
  args: {
    label: 'Outline Button',
    variant: 'outline',
  },
};

export const Ghost: Story = {
  args: {
    label: 'Ghost Button',
    variant: 'ghost',
  },
};

export const Danger: Story = {
  args: {
    label: 'Delete',
    variant: 'danger',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WButton size="small" label="Small" />
        <WButton size="medium" label="Medium" />
        <WButton size="large" label="Large" />
      </div>
    `,
  }),
};

export const Loading: Story = {
  args: {
    label: 'Loading...',
    loading: true,
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    // Loading button should be disabled and have aria-busy
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute('aria-busy', 'true');
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled',
    disabled: true,
    onClick: fn(),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await expect(button).toBeDisabled();
  },
};

export const AllVariants: Story = {
  render: () => ({
    components: { WButton },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <WButton variant="primary" label="Primary" />
          <WButton variant="secondary" label="Secondary" />
          <WButton variant="outline" label="Outline" />
          <WButton variant="ghost" label="Ghost" />
          <WButton variant="danger" label="Danger" />
        </div>
        <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
          <WButton variant="primary" label="Primary" disabled />
          <WButton variant="secondary" label="Secondary" disabled />
          <WButton variant="outline" label="Outline" disabled />
          <WButton variant="ghost" label="Ghost" disabled />
          <WButton variant="danger" label="Danger" disabled />
        </div>
      </div>
    `,
  }),
};
