import WIconButton from './WIconButton.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WIconButton> = {
  title: 'Components/IconButton',
  component: WIconButton,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Icon button component using @iconify/vue for icons. Provides all the functionality of WButton but optimized for icon-only interactions.

**Features:**
- Uses @iconify/vue for extensive icon library support
- All button variants and sizes
- Loading states with spinner
- Proper accessibility with required aria-label
- Consistent with WButton styling patterns
        `,
      },
    },
  },
  argTypes: {
    icon: {
      control: 'text',
      description: 'Iconify icon name (e.g., "mdi:home", "heroicons:user")',
    },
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
    disabled: {
      control: 'boolean',
    },
    loading: {
      control: 'boolean',
    },
    ariaLabel: {
      control: 'text',
      description: 'Required: Accessible label for screen readers',
    },
  },
  args: {
    icon: 'mdi:home',
    variant: 'primary',
    size: 'medium',
    type: 'button',
    disabled: false,
    loading: false,
    ariaLabel: 'Home',
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: 'mdi:home',
    ariaLabel: 'Home',
  },
};

export const Variants: Story = {
  render: () => ({
    components: { WIconButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WIconButton icon="mdi:home" variant="primary" aria-label="Primary home" />
        <WIconButton icon="mdi:settings" variant="secondary" aria-label="Secondary settings" />
        <WIconButton icon="mdi:edit" variant="outline" aria-label="Outline edit" />
        <WIconButton icon="mdi:information" variant="ghost" aria-label="Ghost info" />
        <WIconButton icon="mdi:delete" variant="danger" aria-label="Danger delete" />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WIconButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WIconButton icon="mdi:star" size="small" aria-label="Small star" />
        <WIconButton icon="mdi:star" size="medium" aria-label="Medium star" />
        <WIconButton icon="mdi:star" size="large" aria-label="Large star" />
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    components: { WIconButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WIconButton icon="mdi:check" aria-label="Normal check" />
        <WIconButton icon="mdi:loading" loading aria-label="Loading" />
        <WIconButton icon="mdi:block" disabled aria-label="Disabled block" />
      </div>
    `,
  }),
};

export const IconExamples: Story = {
  render: () => ({
    components: { WIconButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <WIconButton icon="mdi:home" aria-label="Home" />
        <WIconButton icon="mdi:settings" aria-label="Settings" />
        <WIconButton icon="mdi:user" aria-label="User" />
        <WIconButton icon="mdi:heart" aria-label="Heart" />
        <WIconButton icon="mdi:star" aria-label="Star" />
        <WIconButton icon="mdi:search" aria-label="Search" />
        <WIconButton icon="mdi:plus" aria-label="Add" />
        <WIconButton icon="mdi:edit" aria-label="Edit" />
        <WIconButton icon="mdi:delete" aria-label="Delete" />
        <WIconButton icon="mdi:download" aria-label="Download" />
        <WIconButton icon="heroicons:arrow-left" aria-label="Back" />
        <WIconButton icon="heroicons:arrow-right" aria-label="Forward" />
      </div>
    `,
  }),
};

export const Interactive: Story = {
  render: () => ({
    components: { WIconButton },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WIconButton 
          icon="mdi:thumb-up" 
          variant="outline" 
          aria-label="Like" 
          @click="handleClick('like')"
        />
        <WIconButton 
          icon="mdi:share" 
          variant="ghost" 
          aria-label="Share" 
          @click="handleClick('share')"
        />
        <WIconButton 
          icon="mdi:bookmark" 
          variant="secondary" 
          aria-label="Bookmark" 
          @click="handleClick('bookmark')"
        />
      </div>
    `,
    methods: {
      handleClick(action: string) {
        alert(`${action} clicked!`);
      },
    },
  }),
};
