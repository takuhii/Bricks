import WMenu from './WMenu.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WMenu> = {
  title: 'Components/Menu',
  component: WMenu,
  parameters: {
    docs: {
      description: {
        component: `
Simplified navigation menu component. Handles all menu functionality in a single component with a data-driven API.

## Features
- Horizontal and vertical orientations
- Nested submenus with keyboard navigation
- Menu groups with titles
- Size variants (small, medium, large)
- Router integration support
- Full accessibility support
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    vertical: {
      control: 'boolean',
    },
    ariaLabel: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'medium',
    vertical: false,
    ariaLabel: 'Main navigation',
    items: [
      { label: 'Home', href: '#' },
      { label: 'Products', href: '#' },
      { label: 'About', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
};

export const WithIcons: Story = {
  args: {
    size: 'medium',
    items: [
      { label: 'Home', href: '#', icon: 'mdi:home' },
      { label: 'Products', href: '#', icon: 'mdi:package-variant' },
      { label: 'About', href: '#', icon: 'mdi:information' },
      { label: 'Contact', href: '#', icon: 'mdi:email' },
    ],
  },
};

export const Vertical: Story = {
  args: {
    vertical: true,
    size: 'medium',
    items: [
      { label: 'Home', href: '#', icon: 'mdi:home' },
      { label: 'Products', href: '#', icon: 'mdi:package-variant' },
      { label: 'About', href: '#', icon: 'mdi:information' },
      { label: 'Contact', href: '#', icon: 'mdi:email' },
    ],
  },
};

export const WithSubmenus: Story = {
  args: {
    size: 'medium',
    items: [
      { label: 'Home', href: '#' },
      {
        type: 'submenu',
        title: 'Products',
        icon: 'mdi:package-variant',
        items: [
          { label: 'Tools', href: '#' },
          { label: 'Materials', href: '#' },
          { label: 'Hardware', href: '#' },
        ],
      },
      {
        type: 'submenu',
        title: 'Services',
        icon: 'mdi:wrench',
        items: [
          { label: 'Installation', href: '#' },
          { label: 'Delivery', href: '#' },
        ],
      },
      { label: 'Contact', href: '#' },
    ],
  },
};

export const VerticalWithSubmenus: Story = {
  args: {
    vertical: true,
    size: 'medium',
    items: [
      { label: 'Dashboard', href: '#', icon: 'mdi:home' },
      {
        type: 'submenu',
        title: 'Products',
        icon: 'mdi:package-variant',
        items: [
          { label: 'Tools', href: '#' },
          { label: 'Materials', href: '#' },
          { label: 'Hardware', href: '#' },
        ],
      },
      {
        type: 'submenu',
        title: 'Orders',
        icon: 'mdi:clipboard-list',
        items: [
          { label: 'Pending', href: '#' },
          { label: 'Completed', href: '#' },
          { label: 'Cancelled', href: '#' },
        ],
      },
      { label: 'Settings', href: '#', icon: 'mdi:cog' },
    ],
  },
};

export const WithGroups: Story = {
  args: {
    vertical: true,
    size: 'medium',
    items: [
      {
        type: 'group',
        title: 'Main Navigation',
        items: [
          { label: 'Home', href: '#', icon: 'mdi:home' },
          { label: 'Dashboard', href: '#', icon: 'mdi:view-dashboard' },
        ],
      },
      { type: 'divider' },
      {
        type: 'group',
        title: 'Products',
        items: [
          { label: 'Tools', href: '#', icon: 'mdi:hammer' },
          { label: 'Materials', href: '#', icon: 'mdi:cube' },
          { label: 'Hardware', href: '#', icon: 'mdi:screw-machine-round-top' },
        ],
      },
      { type: 'divider' },
      {
        type: 'group',
        title: 'Account',
        items: [
          { label: 'Profile', href: '#', icon: 'mdi:account' },
          { label: 'Settings', href: '#', icon: 'mdi:cog' },
          { label: 'Logout', href: '#', icon: 'mdi:logout' },
        ],
      },
    ],
  },
};

export const SelectedStates: Story = {
  args: {
    size: 'medium',
    items: [
      { label: 'Home', href: '#', icon: 'mdi:home' },
      {
        label: 'Products',
        href: '#',
        icon: 'mdi:package-variant',
        selected: true,
      },
      { label: 'About', href: '#', icon: 'mdi:information' },
      { label: 'Contact', href: '#', icon: 'mdi:email' },
    ],
  },
};
