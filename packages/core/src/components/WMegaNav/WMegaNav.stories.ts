import WMegaNav from './WMegaNav.vue';
import type { MegaNavItem } from './WMegaNav.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleItems: MegaNavItem[] = [
  {
    label: 'Kitchens',
    icon: 'mdi:countertop-outline',
    children: [
      {
        label: 'Kitchen Units',
        href: '#',
        links: [
          { label: 'Base Units', href: '#' },
          { label: 'Wall Units', href: '#' },
          { label: 'Tall Units', href: '#' },
          { label: 'Drawer Units', href: '#' },
        ],
      },
      {
        label: 'Worktops',
        href: '#',
        links: [
          { label: 'Laminate Worktops', href: '#' },
          { label: 'Solid Wood Worktops', href: '#' },
          { label: 'Upstands & Splashbacks', href: '#' },
        ],
      },
      {
        label: 'Sinks & Taps',
        href: '#',
        links: [
          { label: 'Kitchen Sinks', href: '#' },
          { label: 'Kitchen Taps', href: '#' },
        ],
      },
    ],
    featured: {
      label: 'Kitchen sale — up to 50% off',
      href: '#',
      image: 'https://placehold.co/240x160/004E9B/ffffff?text=Kitchen+Sale',
      imageAlt: 'Kitchen sale',
    },
  },
  {
    label: 'Bathrooms',
    icon: 'mdi:shower',
    children: [
      {
        label: 'Bathroom Suites',
        href: '#',
        links: [
          { label: 'Complete Suites', href: '#' },
          { label: 'Toilets', href: '#' },
          { label: 'Basins', href: '#' },
          { label: 'Baths', href: '#' },
        ],
      },
      {
        label: 'Showers',
        href: '#',
        links: [
          { label: 'Electric Showers', href: '#' },
          { label: 'Mixer Showers', href: '#' },
          { label: 'Shower Enclosures', href: '#' },
        ],
      },
      {
        label: 'Bathroom Furniture',
        href: '#',
        links: [
          { label: 'Vanity Units', href: '#' },
          { label: 'Mirrors & Cabinets', href: '#' },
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
          { label: 'Decking', href: '#' },
        ],
      },
      {
        label: 'Bricks & Blocks',
        href: '#',
        links: [
          { label: 'Bricks', href: '#' },
          { label: 'Concrete Blocks', href: '#' },
        ],
      },
      {
        label: 'Cement & Aggregates',
        href: '#',
        links: [
          { label: 'Cement', href: '#' },
          { label: 'Sand', href: '#' },
          { label: 'Gravel', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Painting & Decorating',
    children: [
      {
        label: 'Interior Paint',
        href: '#',
        links: [
          { label: 'Emulsion Paint', href: '#' },
          { label: 'Gloss & Satin', href: '#' },
          { label: 'Primer & Undercoat', href: '#' },
        ],
      },
      {
        label: 'Wallpaper',
        href: '#',
        links: [
          { label: 'Patterned Wallpaper', href: '#' },
          { label: 'Plain Wallpaper', href: '#' },
          { label: 'Paste & Adhesives', href: '#' },
        ],
      },
    ],
  },
  {
    label: 'Garden',
    children: [
      {
        label: 'Fencing',
        href: '#',
        links: [
          { label: 'Fence Panels', href: '#' },
          { label: 'Fence Posts', href: '#' },
          { label: 'Trellis', href: '#' },
        ],
      },
      {
        label: 'Landscaping',
        href: '#',
        links: [
          { label: 'Paving Slabs', href: '#' },
          { label: 'Sleepers', href: '#' },
          { label: 'Gravel & Slate', href: '#' },
        ],
      },
    ],
  },
  { label: 'Offers', href: '#' },
];

const meta: Meta<typeof WMegaNav> = {
  title: 'Components/MegaNav',
  component: WMegaNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Mega navigation component inspired by the example.com main navigation.

**Features:**
- Horizontal top-level category bar with hover/click to open panels
- Full-width dropdown panels with multi-column subcategory links
- Optional featured promo image per category
- Mobile: hamburger button opens a slide-out drawer with accordion drill-down
- Keyboard navigation (Arrow Left/Right between items, Escape to close)
- Emits \`navigate\` event for all link clicks (for SPA routing)

**Data structure:**
\`\`\`typescript
interface MegaNavItem {
  label: string;
  href?: string;        // Direct link (no dropdown)
  icon?: string;        // Iconify icon name
  children?: MegaNavGroup[];  // Subcategory groups
  featured?: MegaNavFeatured; // Promo area
}
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WMegaNav>;

export const Default: Story = {
  args: {
    items: sampleItems,
  },
  render: (args) => ({
    components: { WMegaNav },
    setup() {
      return { args };
    },
    template: `
      <WMegaNav v-bind="args" @navigate="(link) => console.log('Navigate:', link)" />
      <div style="padding: 2rem; min-height: 400px;">
        <p>Hover over the nav items above to see the mega panels.</p>
      </div>
    `,
  }),
};

export const WithIcons: Story = {
  args: {
    items: sampleItems,
  },
  render: (args) => ({
    components: { WMegaNav },
    setup() {
      return { args };
    },
    template: `
      <WMegaNav v-bind="args" />
      <div style="padding: 2rem;">
        <p>Categories with icons display them alongside the label.</p>
      </div>
    `,
  }),
};
