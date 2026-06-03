import WProductCard from './WProductCard.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WProductCard> = {
  title: 'Components/ProductCard',
  component: WProductCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Product card composing WImage, WRatingStars, WPriceBlock, WQuantitySelector, WButton, and WFlag.

**Features:**
- Product image with link
- Title with 2-line clamp
- Star rating with review count
- Was/now pricing with VAT priority
- Per-unit pricing and savings callout
- Quantity selector (optional)
- Add to basket button with loading and out-of-stock states
- Badge slot (e.g. "Sale", "New")
- Delivery info slot
- Three variants: default, compact, horizontal
- Actions slot for full override

**Composes:** WImage, WRatingStars, WPriceBlock, WQuantitySelector, WButton, WFlag
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact', 'horizontal'],
    },
    vatPriority: { control: 'select', options: ['inc', 'ex'] },
    badgeVariant: {
      control: 'select',
      options: ['primary', 'success', 'warning', 'error', 'info'],
    },
    inStock: { control: 'boolean' },
    showQuantity: { control: 'boolean' },
    showWishlist: { control: 'boolean' },
    wishlisted: { control: 'boolean' },
    addingToBasket: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WProductCard>;

export const Default: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Product',
    title: 'Sandtex Microseal Smooth Masonry Paint - Plymouth Grey - 10L',
    price: 35.0,
    wasPrice: 42.0,
    savingsText: 'Save £7',
    rating: 4.3,
    reviewCount: 127,
    href: '#',
  },
};

export const WithQuantity: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Timber',
    title: 'Treated C16 Timber - 45 x 70 x 2400mm',
    subtitle: 'SKU: 166401',
    price: 5.2,
    wasPrice: 6.15,
    savingsText: 'Save 15%',
    perUnitPrice: 2.17,
    perUnitLabel: 'per m',
    rating: 4.0,
    reviewCount: 42,
    showQuantity: true,
    href: '#',
  },
};

export const WithBadge: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=New',
    title: 'Dulux Easycare Washable Matt Paint - White Cotton - 5L',
    price: 28.0,
    rating: 4.7,
    reviewCount: 312,
    badge: 'New',
    badgeVariant: 'primary',
    href: '#',
  },
};

export const OutOfStock: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=OOS',
    title: 'Bosch UniversalRotak Cordless Lawn Mower',
    price: 85.0,
    wasPrice: 125.0,
    rating: 4.1,
    reviewCount: 56,
    inStock: false,
    href: '#',
  },
};

export const ExVatPricing: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Trade',
    title: 'General Purpose Cement - 25kg',
    subtitle: 'SKU: 100123',
    price: 4.58,
    exVatPrice: 4.58,
    incVatPrice: 5.5,
    vatPriority: 'ex',
    rating: 3.9,
    reviewCount: 89,
    showQuantity: true,
    href: '#',
  },
};

export const Compact: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Compact',
    title: 'Bricks Water Butt Kit - 210L',
    price: 28.0,
    wasPrice: 38.0,
    rating: 4.5,
    reviewCount: 67,
    variant: 'compact',
    href: '#',
  },
};

export const Horizontal: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Horizontal',
    title: 'Marshalls Driveway Block Paving - Brindle - 200 x 100 x 50mm',
    subtitle: 'SKU: 221000',
    price: 0.4,
    wasPrice: 0.5,
    perUnitPrice: 0.4,
    perUnitLabel: 'per block',
    rating: 4.2,
    reviewCount: 203,
    showQuantity: true,
    variant: 'horizontal',
    href: '#',
  },
};

export const WithWishlist: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Wishlist',
    title: 'Dulux Easycare Washable Matt Paint - White Cotton - 5L',
    price: 28.0,
    rating: 4.7,
    reviewCount: 312,
    href: '#',
    showWishlist: true,
    wishlisted: false,
  },
};

export const Wishlisted: Story = {
  args: {
    image: 'https://placehold.co/400x400/f5f6f7/374151?text=Saved',
    title: 'Dulux Easycare Washable Matt Paint - White Cotton - 5L',
    price: 28.0,
    rating: 4.7,
    reviewCount: 312,
    href: '#',
    showWishlist: true,
    wishlisted: true,
  },
};

export const Grid: Story = {
  render: () => ({
    components: { WProductCard },
    template: `
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; max-width: 1200px; padding: 1rem;">
        <WProductCard
          image="https://placehold.co/400x400/f5f6f7/374151?text=1"
          title="Sandtex Masonry Paint - Plymouth Grey - 10L"
          :price="35" :was-price="42" savings-text="Save £7"
          :rating="4.3" :review-count="127" href="#"
        />
        <WProductCard
          image="https://placehold.co/400x400/f5f6f7/374151?text=2"
          title="Cuprinol Ducksback Shed & Fence Treatment - 5L"
          :price="11" :was-price="16" savings-text="Save £5"
          :rating="4.5" :review-count="89" href="#"
          badge="Sale" badge-variant="error"
        />
        <WProductCard
          image="https://placehold.co/400x400/f5f6f7/374151?text=3"
          title="Dulux Easycare Matt - White Cotton - 5L"
          :price="28"
          :rating="4.7" :review-count="312" href="#"
          badge="New" badge-variant="primary"
        />
        <WProductCard
          image="https://placehold.co/400x400/f5f6f7/374151?text=4"
          title="Treated C16 Timber - 45 x 70 x 2400mm"
          :price="5.20" :was-price="6.15"
          :per-unit-price="2.17" per-unit-label="per m"
          :rating="4.0" :review-count="42" href="#"
        />
      </div>
    `,
  }),
};
