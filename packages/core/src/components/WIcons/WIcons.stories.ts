import WIcons from './WIcons.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WIcons> = {
  title: 'Components/Icons',
  component: WIcons,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
**Flexible icon component using Iconify for extensive icon library support.**

The WIcons component provides access to thousands of icons from popular icon libraries through Iconify. It supports multiple sizes, colors, transformations, and accessibility features.

**Key Features:**
- Access to 100+ icon libraries (Material Design, Heroicons, Lucide, Tabler, Feather, etc.)
- Multiple size options with consistent scaling
- Color customization
- Icon transformations (rotation, flipping)
- Accessibility support with proper ARIA attributes
- Lazy loading for performance

**When to use:**
- UI icons and decorative elements
- Interactive buttons and controls
- Status indicators
- Navigation elements
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    icon: {
      control: 'text',
      description: 'Iconify icon name (e.g., "mdi:home", "heroicons:user")',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'xlarge'],
      description: 'Predefined icon size',
    },
    color: {
      control: 'color',
      description: 'Icon color',
    },
    width: {
      control: 'text',
      description: 'Custom width (overrides size)',
    },
    height: {
      control: 'text',
      description: 'Custom height (overrides size)',
    },
    rotate: {
      control: 'number',
      description: 'Rotation angle in degrees',
    },
    flip: {
      control: 'select',
      options: [undefined, 'horizontal', 'vertical', 'both'],
      description: 'Flip direction',
    },
    inline: {
      control: 'boolean',
      description: 'Display inline',
    },
    ariaLabel: {
      control: 'text',
      description: 'Accessible label',
    },
    ariaHidden: {
      control: 'boolean',
      description: 'Hide from screen readers',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: 'mdi:home',
    size: 'medium',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WIcons },
    template: `
      <div style="display: flex; align-items: center; gap: 1rem;">
        <WIcons icon="mdi:star" size="small" />
        <WIcons icon="mdi:star" size="medium" />
        <WIcons icon="mdi:star" size="large" />
        <WIcons icon="mdi:star" size="xlarge" />
      </div>
    `,
  }),
};

export const Colors: Story = {
  render: () => ({
    components: { WIcons },
    template: `
      <div style="display: flex; align-items: center; gap: 1rem;">
        <WIcons icon="mdi:heart" color="red" />
        <WIcons icon="mdi:heart" color="blue" />
        <WIcons icon="mdi:heart" color="green" />
        <WIcons icon="mdi:heart" color="#ff6b35" />
      </div>
    `,
  }),
};

export const Transformations: Story = {
  render: () => ({
    components: { WIcons },
    template: `
      <div style="display: flex; align-items: center; gap: 1rem;">
        <WIcons icon="mdi:arrow-right" />
        <WIcons icon="mdi:arrow-right" :rotate="90" />
        <WIcons icon="mdi:arrow-right" :rotate="180" />
        <WIcons icon="mdi:arrow-right" :rotate="270" />
        <WIcons icon="mdi:arrow-right" flip="horizontal" />
        <WIcons icon="mdi:arrow-right" flip="vertical" />
      </div>
    `,
  }),
};

export const IconLibraries: Story = {
  render: () => ({
    components: { WIcons },
    template: `
      <div style="display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <WIcons icon="mdi:account" />
          <small>Material Design</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <WIcons icon="heroicons:user" />
          <small>Heroicons</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <WIcons icon="lucide:user" />
          <small>Lucide</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <WIcons icon="tabler:user" />
          <small>Tabler</small>
        </div>
        <div style="display: flex; flex-direction: column; align-items: center; gap: 0.5rem;">
          <WIcons icon="feather:user" />
          <small>Feather</small>
        </div>
      </div>
    `,
  }),
};

export const CustomSize: Story = {
  args: {
    icon: 'mdi:settings',
    width: '64px',
    height: '64px',
  },
};
