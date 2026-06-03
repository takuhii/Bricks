import WUSPBar from './WUSPBar.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const deliveryItems = [
  {
    icon: 'mdi:truck-outline',
    title: 'Home Delivery',
    subtitle: 'From £4 (*Exclusions apply)',
  },
  {
    icon: 'mdi:cursor-default-click-outline',
    title: 'FREE Click & Collect',
    subtitle: 'In as little as 15 minutes from 230 stores',
  },
  {
    icon: 'mdi:fast-forward',
    title: 'Rapid Delivery',
    subtitle: 'Same-day delivery within 3 hours (* Exclusions apply)',
  },
];

const navItems = [
  {
    icon: 'mdi:truck-fast-outline',
    title: 'RAPID DELIVERY',
    subtitle: 'within 3 hours*',
  },
  {
    icon: 'mdi:calendar-check-outline',
    title: 'FREE',
    subtitle: 'design appointment',
  },
  { icon: 'mdi:home-outline', title: 'HOME DELIVERY', subtitle: 'from £4*' },
  {
    icon: 'mdi:account-hard-hat-outline',
    title: 'SIGN UP',
    subtitle: 'to TradePro',
    href: '#',
  },
];

const meta: Meta<typeof WUSPBar> = {
  title: 'Components/USPBar',
  component: WUSPBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
USP (Unique Selling Point) bar for displaying key benefits like delivery options, services, and promotions.

**Features:**
- Two variants: \`default\` (blue background, larger) and \`compact\` (light background, single-line)
- Each item supports icon, title, subtitle, and optional link
- Dividers between items
- Scrolls horizontally on mobile
- Data-driven via \`items\` prop

**Usage:**
\`\`\`vue
<!-- Full delivery bar -->
<WUSPBar :items="deliveryItems" />

<!-- Compact nav strip -->
<WUSPBar :items="navItems" variant="compact" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['default', 'compact'] },
  },
};

export default meta;
type Story = StoryObj<typeof WUSPBar>;

export const Default: Story = {
  args: {
    items: deliveryItems,
    variant: 'default',
  },
};

export const Compact: Story = {
  args: {
    items: navItems,
    variant: 'compact',
  },
};

export const WithLinks: Story = {
  args: {
    items: [
      {
        icon: 'mdi:truck-outline',
        title: 'Home Delivery',
        subtitle: 'From £4*',
        href: '#',
      },
      {
        icon: 'mdi:cursor-default-click-outline',
        title: 'Click & Collect',
        subtitle: 'FREE from 230 stores',
        href: '#',
      },
      {
        icon: 'mdi:fast-forward',
        title: 'Rapid Delivery',
        subtitle: 'Within 3 hours*',
        href: '#',
      },
    ],
    variant: 'default',
  },
};

export const TwoItems: Story = {
  args: {
    items: deliveryItems.slice(0, 2),
    variant: 'default',
  },
};
