import WProductGrid from './WProductGrid.vue';
import WProductCard from '../WProductCard/WProductCard.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WProductGrid> = {
  title: 'Components/ProductGrid',
  component: WProductGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: `
Responsive product listing grid with loading states and empty state.

**Features:**
- Responsive auto-fill columns with configurable minimum width
- Loading skeleton state with shimmer animation
- Empty state with customisable message or slot
- Header with title, subtitle, and toolbar slot
- Footer slot for pagination or "load more"
- Three density variants: default, compact, comfortable
- Accessible: aria-label, aria-busy, role="status" on loading

**Composes:** Designed to contain WProductCard instances.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact', 'comfortable'],
    },
    columns: { control: 'number' },
    minColumnWidth: { control: 'text' },
    gap: { control: 'text' },
    loading: { control: 'boolean' },
    skeletonCount: { control: 'number' },
    empty: { control: 'boolean' },
    emptyText: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WProductGrid>;

const sampleProducts = [
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Paint',
    title: 'Sandtex Microseal Smooth Masonry Paint - Plymouth Grey - 10L',
    price: 35,
    wasPrice: 42,
    savingsText: 'Save £7',
    rating: 4.3,
    reviewCount: 127,
    href: '#',
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Fence',
    title: 'Cuprinol Ducksback Shed & Fence Treatment - Forest Green - 5L',
    price: 11,
    wasPrice: 16,
    savingsText: 'Save £5',
    rating: 4.5,
    reviewCount: 89,
    href: '#',
    badge: 'Sale',
    badgeVariant: 'error' as const,
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Dulux',
    title: 'Dulux Easycare Washable Matt Paint - White Cotton - 5L',
    price: 28,
    rating: 4.7,
    reviewCount: 312,
    href: '#',
    badge: 'New',
    badgeVariant: 'primary' as const,
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Timber',
    title: 'Treated C16 Timber - 45 x 70 x 2400mm',
    price: 5.2,
    wasPrice: 6.15,
    perUnitPrice: 2.17,
    perUnitLabel: 'per m',
    rating: 4.0,
    reviewCount: 42,
    href: '#',
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Cement',
    title: 'General Purpose Cement - 25kg',
    price: 4.58,
    rating: 3.9,
    reviewCount: 89,
    href: '#',
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Mower',
    title: 'Bosch UniversalRotak 36-550 Cordless Lawn Mower',
    price: 249,
    wasPrice: 299,
    savingsText: 'Save £50',
    rating: 4.1,
    reviewCount: 56,
    href: '#',
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Drill',
    title: 'Makita DHP482Z 18V Combi Drill (Body Only)',
    price: 69.99,
    rating: 4.8,
    reviewCount: 445,
    href: '#',
  },
  {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Tiles',
    title: 'White Ceramic Wall Tile - 200 x 250mm',
    price: 0.35,
    perUnitPrice: 0.35,
    perUnitLabel: 'per tile',
    rating: 4.2,
    reviewCount: 178,
    href: '#',
  },
];

export const Default: Story = {
  args: {
    columns: 2,
  },

  render: () => ({
    components: { WProductGrid, WProductCard },
    setup() {
      return { products: sampleProducts };
    },
    template: `
      <WProductGrid title="Paint & Decorating" subtitle="8 products" style="padding: 1rem;">
        <WProductCard v-for="(p, i) in products" :key="i" v-bind="p" />
      </WProductGrid>
    `,
  }),
};

export const Loading: Story = {
  args: {
    loading: true,
    title: 'Paint & Decorating',
    subtitle: 'Loading...',
  },
  render: (args) => ({
    components: { WProductGrid },
    setup() {
      return { args };
    },
    template: `
      <WProductGrid v-bind="args" style="padding: 1rem;" />
    `,
  }),
};

export const Empty: Story = {
  args: {
    empty: true,
    title: 'Search results',
    subtitle: '0 products',
    emptyText: 'No products match your filters. Try removing some filters.',
  },
  render: (args) => ({
    components: { WProductGrid },
    setup() {
      return { args };
    },
    template: `
      <WProductGrid v-bind="args" style="padding: 1rem;" />
    `,
  }),
};

export const Compact: Story = {
  render: () => ({
    components: { WProductGrid, WProductCard },
    setup() {
      return { products: sampleProducts };
    },
    template: `
      <WProductGrid variant="compact" title="Compact Grid" min-column-width="200px" style="padding: 1rem;">
        <WProductCard v-for="(p, i) in products" :key="i" v-bind="p" variant="compact" />
      </WProductGrid>
    `,
  }),
};

export const FixedColumns: Story = {
  render: () => ({
    components: { WProductGrid, WProductCard },
    setup() {
      return { products: sampleProducts.slice(0, 6) };
    },
    template: `
      <WProductGrid :columns="3" title="3-Column Grid" style="padding: 1rem;">
        <WProductCard v-for="(p, i) in products" :key="i" v-bind="p" />
      </WProductGrid>
    `,
  }),
};

export const WithToolbar: Story = {
  render: () => ({
    components: { WProductGrid, WProductCard },
    setup() {
      return { products: sampleProducts };
    },
    template: `
      <WProductGrid title="All Products" subtitle="8 products" style="padding: 1rem;">
        <template #toolbar>
          <select style="padding: 0.5rem; border: 1px solid #d9dbe0; border-radius: 4px;">
            <option>Sort by: Relevance</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
          </select>
        </template>
        <WProductCard v-for="(p, i) in products" :key="i" v-bind="p" />
      </WProductGrid>
    `,
  }),
};

export const WithPagination: Story = {
  render: () => ({
    components: { WProductGrid, WProductCard },
    setup() {
      return { products: sampleProducts };
    },
    template: `
      <WProductGrid title="Paint & Decorating" subtitle="Showing 1-8 of 42" style="padding: 1rem;">
        <WProductCard v-for="(p, i) in products" :key="i" v-bind="p" />
        <template #footer>
          <button style="padding: 0.75rem 2rem; background: #004E9B; color: white; border: none; border-radius: 4px; cursor: pointer;">
            Load more products
          </button>
        </template>
      </WProductGrid>
    `,
  }),
};
