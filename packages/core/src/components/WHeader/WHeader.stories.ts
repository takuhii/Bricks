import WHeader from './WHeader.vue';
import type { HeaderAction } from './WHeader.vue';
import type { MegaNavItem } from '../WMegaNav/WMegaNav.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleNav: MegaNavItem[] = [
  {
    label: 'Kitchens',
    children: [
      {
        label: 'Kitchen Units',
        href: '#',
        links: [
          { label: 'Base Units', href: '#' },
          { label: 'Wall Units', href: '#' },
          { label: 'Tall Units', href: '#' },
        ],
      },
      {
        label: 'Worktops',
        href: '#',
        links: [
          { label: 'Laminate', href: '#' },
          { label: 'Solid Wood', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Bathrooms',
    children: [
      {
        label: 'Suites',
        href: '#',
        links: [
          { label: 'Complete Suites', href: '#' },
          { label: 'Toilets', href: '#' },
          { label: 'Basins', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Building Materials',
    children: [
      {
        label: 'Timber',
        href: '#',
        links: [
          { label: 'Structural Timber', href: '#' },
          { label: 'Sheet Materials', href: '#' },
        ],
      },
    ],
  },
  { label: 'Offers', href: '#' },
];

const sampleActions: HeaderAction[] = [
  { icon: 'mdi:account-outline', label: 'Sign In', href: '#' },
  { icon: 'mdi:map-marker-outline', label: 'Store Finder', href: '#' },
  { icon: 'mdi:cart-outline', label: 'Basket', href: '#' },
];

const sampleUsps = [
  { icon: 'mdi:calendar-check-outline', title: 'FREE design appointment' },
  { icon: 'mdi:truck-outline', title: 'HOME DELIVERY', subtitle: 'from £4*' },
  { icon: 'mdi:account-hard-hat', title: 'SIGN UP to TradePro', href: '#' },
];

const sampleToolbar = [
  { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '#' },
  { icon: 'mdi:truck-outline', label: 'Track my order', href: '#' },
  { icon: 'mdi:clipboard-list-outline', label: 'Project list', href: '#' },
];

const meta: Meta<typeof WHeader> = {
  title: 'Components/Header',
  component: WHeader,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Full site header component composed of WLogo, WSearch, WMegaNav, and WIconLink.

**Structure:**
1. Optional utility bar (slot)
2. Blue bar: logo + search + action icon links
3. Mega navigation
4. Optional USP strip

**Features:**
- Composes existing Bricks components — no duplicated logic
- Data-driven via props (nav items, actions, USP text)
- Slots for utility bar, actions override, and USP override
- v-model for search query
- Emits events for search, navigation, and search input
- Responsive: search drops below logo on mobile, USP scrolls horizontally

**Usage:**
\`\`\`vue
<WHeader
  :nav-items="navigation"
  :actions="headerActions"
  :usp-items="usps"
  v-model:search-query="query"
  @search="handleSearch"
  @navigate="handleNav"
/>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WHeader>;

export const Default: Story = {
  args: {
    navItems: sampleNav,
    actions: sampleActions,
    toolbarItems: sampleToolbar,
    uspItems: sampleUsps,
  },
  render: (args) => ({
    components: { WHeader },
    setup() {
      return { args };
    },
    template: `
      <WHeader v-bind="args" />
      <div style="padding: 2rem;">
        <p>Page content below the header.</p>
      </div>
    `,
  }),
};

export const MinimalHeader: Story = {
  args: {
    navItems: [],
    actions: [],
    uspItems: [],
  },
  render: (args) => ({
    components: { WHeader },
    setup() {
      return { args };
    },
    template: '<WHeader v-bind="args" />',
  }),
};

export const NoUSP: Story = {
  args: {
    navItems: sampleNav,
    actions: sampleActions,
    uspItems: [],
  },
  render: (args) => ({
    components: { WHeader },
    setup() {
      return { args };
    },
    template: '<WHeader v-bind="args" />',
  }),
};
