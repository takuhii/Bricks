import WPromoGrid from './WPromoGrid.vue';
import WPromoItem from '../WPromoItem/WPromoItem.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WPromoGrid> = {
  title: 'Components/PromoGrid',
  component: WPromoGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Flexible promotional grid for banners, editorial content, and marketing blocks.

**Features:**
- Multiple layout modes: 2-col, 3-col, full-width, 1-large + 2-stacked, 2-stacked + 1-large
- WPromoItem supports image-only banners or configurable cards with image, text, background colour, and CTA
- Horizontal item layout option (image left, text right)
- Fully responsive — stacks on mobile
- Optional section title

**Layouts:**
- \`2-col\` — equal two columns
- \`3-col\` — equal three columns
- \`1-2\` — one large left, two stacked right
- \`2-1\` — two stacked left, one large right
- \`full\` — single column full width
        `,
      },
    },
  },
  argTypes: {
    layout: {
      control: 'select',
      options: ['2-col', '3-col', '1-2', '2-1', 'full'],
    },
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WPromoGrid>;

export const TwoColumn: Story = {
  args: { layout: '2-col' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem
          image="https://placehold.co/600x300/e8f5e9/333?text=Kitchens"
          title="A kitchen to suit every style and budget"
          cta-text="Browse our kitchens"
          href="#"
        >
          <p>Our kitchens are available in over 80 styles with over 200 cabinet options.</p>
        </WPromoItem>
        <WPromoItem
          image="https://placehold.co/600x300/e3f2fd/333?text=Solar"
          title="A name you can trust"
          cta-text="Learn more"
          href="#"
          bg-color="#1b5e20"
          text-color="#ffffff"
        />
      </WPromoGrid>
    `,
  }),
};

export const OneLeftTwoRight: Story = {
  args: { layout: '1-2' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem
          image="https://placehold.co/600x600/fef3c7/333?text=Introducing+Soft+Honey"
          title="Introducing Soft Honey"
          cta-text="Discover more"
          href="#"
        >
          <p>Kimberley Walsh's new interior paint is a beautifully uplifting yellow.</p>
        </WPromoItem>
        <WPromoItem
          image="https://placehold.co/600x280/e0f2f1/333?text=Garden+Calendar"
          title="Garden Calendar"
          cta-text="Discover more"
          href="#"
          bg-color="#e0f7fa"
        >
          <p>Our interactive garden calendar will help you determine the best time for essential gardening jobs.</p>
        </WPromoItem>
        <WPromoItem
          image="https://placehold.co/600x280/efebe9/333?text=House+Move+Heroes"
          title="House Move Heroes"
          cta-text="Discover more"
          href="#"
          bg-color="#efebe9"
        >
          <p>Become a hero and receive expert tips and advice from Phil Spencer.</p>
        </WPromoItem>
      </WPromoGrid>
    `,
  }),
};

export const FullWidthBanner: Story = {
  args: { layout: 'full' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem
          image="https://placehold.co/1200x300/e8eaf6/333?text=Paw+Proof+Paint"
          href="#"
        />
      </WPromoGrid>
    `,
  }),
};

export const ImageOnlyBanners: Story = {
  args: { layout: '2-col' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem image="https://placehold.co/600x300/e8f5e9/333?text=Kitchen+PTO" href="#" />
        <WPromoItem image="https://placehold.co/600x300/e3f2fd/333?text=Bricks+Solar" href="#" />
      </WPromoGrid>
    `,
  }),
};

export const HorizontalItems: Story = {
  args: { layout: '2-col' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem
          image="https://placehold.co/300x300/e0f2f1/333?text=Garden"
          title="Garden Calendar"
          cta-text="Discover more"
          href="#"
          horizontal
          bg-color="#e0f7fa"
        >
          <p>Plan your gardening year with our interactive calendar.</p>
        </WPromoItem>
        <WPromoItem
          image="https://placehold.co/300x300/efebe9/333?text=Move"
          title="House Move Heroes"
          cta-text="Discover more"
          href="#"
          horizontal
          bg-color="#efebe9"
        >
          <p>Expert tips from Phil Spencer for a smooth move.</p>
        </WPromoItem>
      </WPromoGrid>
    `,
  }),
};

export const WithTitle: Story = {
  args: { layout: '3-col', title: 'Ideas & Advice' },
  render: (args) => ({
    components: { WPromoGrid, WPromoItem },
    setup() {
      return { args };
    },
    template: `
      <WPromoGrid v-bind="args">
        <WPromoItem image="https://placehold.co/400x250/e8f5e9/333?text=Gardens" title="Gardens & Landscaping" cta-text="Read more" href="#" />
        <WPromoItem image="https://placehold.co/400x250/fff3e0/333?text=Paint" title="Painting & Decorating" cta-text="Read more" href="#" />
        <WPromoItem image="https://placehold.co/400x250/e3f2fd/333?text=How+To" title="How to guides" cta-text="Read more" href="#" />
      </WPromoGrid>
    `,
  }),
};
