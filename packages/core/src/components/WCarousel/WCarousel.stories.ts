import WCarousel from './WCarousel.vue';
import WButton from '../WButton/WButton.vue';
import WCard from '../WCard/WCard.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WCarousel> = {
  title: 'Components/Carousel',
  component: WCarousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Multi-item content carousel with configurable items per view, navigation arrows, and dot indicators.

**Features:**
- Shows 1–4 items per view with peek of next item
- Scroll-snap for smooth swiping
- Prev/next arrows and dot pagination
- Optional title and loop mode
- Slot-based — use WCard, WContentPanel, or any content
- Responsive: 2-per-view on tablet, single item on mobile
- Fully editable in Mortar page builder

**Usage:**
\`\`\`vue
<WCarousel title="Featured offers" :per-view="3" loop>
  <WCard v-for="offer in offers" :key="offer.id">
    ...
  </WCard>
</WCarousel>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    perView: { control: 'select', options: [1, 2, 3, 4] },
    loop: { control: 'boolean' },
    showArrows: { control: 'boolean' },
    showDots: { control: 'boolean' },
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WCarousel>;

const offerCards = `
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Paint+Offers" alt="Paint" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Exterior Paint & Woodcare offers</h3></template>
    <p>Spruce up outdoor spaces with offers on selected woodcare and exterior paint.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Flooring" alt="Flooring" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Flooring offers</h3></template>
    <p>Give your home an updated look with our flooring offers.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Doors" alt="Doors" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Door offers</h3></template>
    <p>Transform any room with a change in your internal doors.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Tiles" alt="Tiles" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Tile offers</h3></template>
    <p>Give walls & floors a refresh with our tile ranges.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Kitchens" alt="Kitchens" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Kitchen offers</h3></template>
    <p>Bring your dream kitchen to life with unmissable offers.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
  <WCard variant="elevated">
    <template #media>
      <img src="https://placehold.co/400x250/e5e7eb/374151?text=Bathrooms" alt="Bathrooms" style="width:100%;display:block;" />
    </template>
    <template #header><h3>Bathroom suites from £375</h3></template>
    <p>Get the key products you need for a bathroom refresh.</p>
    <template #actions><WButton variant="ghost" size="small">Shop now</WButton></template>
  </WCard>
`;

export const ThreePerView: Story = {
  args: { perView: 3, title: 'Featured offers' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const FourPerView: Story = {
  args: { perView: 4, title: 'Popular categories' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const TwoPerView: Story = {
  args: { perView: 2, title: 'Top picks' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const SingleItem: Story = {
  args: { perView: 1, title: 'Spotlight' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const WithLoop: Story = {
  args: { perView: 3, loop: true, title: 'Endless offers' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const NoDots: Story = {
  args: { perView: 3, showDots: false, title: 'Arrows only' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `<WCarousel v-bind="args">${offerCards}</WCarousel>`,
  }),
};

export const WithCTA: Story = {
  args: { perView: 3, title: 'Featured offers' },
  render: (args) => ({
    components: { WCarousel, WCard, WButton },
    setup() {
      return { args };
    },
    template: `
      <WCarousel v-bind="args">
        ${offerCards}
        <template #cta>
          <WButton variant="primary" size="large">View all offers →</WButton>
        </template>
      </WCarousel>
    `,
  }),
};
