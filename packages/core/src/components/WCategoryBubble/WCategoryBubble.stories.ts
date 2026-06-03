import WCategoryBubble from './WCategoryBubble.vue';
import WCarousel from '../WCarousel/WCarousel.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WCategoryBubble> = {
  title: 'Components/CategoryBubble',
  component: WCategoryBubble,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Circular image with label, designed for category navigation. Compose with WCarousel for the "Popular categories" pattern.

**Features:**
- Circular image with hover lift effect
- Label below with hover colour change
- Three sizes: small (80px), medium (120px), large (160px)
- Optional link
- Pairs with WCarousel for scrollable category strips

**Usage:**
\`\`\`vue
<WCarousel title="Popular categories" :per-view="7" :show-arrows="true" :show-dots="true">
  <WCategoryBubble image="/sheds.jpg" label="Shed offers" href="/sheds" />
  <WCategoryBubble image="/mowers.jpg" label="Lawn Mowers" href="/mowers" />
</WCarousel>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};

export default meta;
type Story = StoryObj<typeof WCategoryBubble>;

export const Default: Story = {
  args: {
    image: 'https://placehold.co/200x200/e8f5e9/333?text=Sheds',
    label: 'Shed offers',
    href: '#',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WCategoryBubble },
    template: `
      <div style="display: flex; gap: 2rem; align-items: flex-start;">
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=S" label="Small" size="small" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=M" label="Medium" size="medium" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=L" label="Large" size="large" href="#" />
      </div>
    `,
  }),
};

export const PopularCategories: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => ({
    components: { WCarousel, WCategoryBubble },
    template: `
      <WCarousel title="Popular categories" :per-view="7" :show-dots="true" style="padding: 2rem 0;">
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Sheds" label="Shed offers" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Mowers" label="Lawn Mowers" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Sleepers" label="Sleepers" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Trellis" label="Trellis" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Storage" label="Garden Storage" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Lawn" label="Lawn Care" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Washers" label="Pressure Washers" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Bedroom" label="Bedroom Furniture" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Paving" label="Paving Slabs" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Timber" label="Timber" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Plaster" label="Plasterboard" href="#" />
        <WCategoryBubble image="https://placehold.co/200x200/e8f5e9/333?text=Sand" label="Sand" href="#" />
      </WCarousel>
    `,
  }),
};
