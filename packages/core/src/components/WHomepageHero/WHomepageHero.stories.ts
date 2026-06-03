import WHomepageHero from './WHomepageHero.vue';
import WButton from '../WButton/WButton.vue';
import WCard from '../WCard/WCard.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WHomepageHero> = {
  title: 'Components/HomepageHero',
  component: WHomepageHero,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Homepage hero component inspired by the example.com homepage layout.

**Features:**
- Background image covers the top 75%, bottom 25% is transparent
- Configurable card count: 2, 3, or 4 columns
- Cards sit across the background boundary — top half on colour, bottom half on page background
- Automatically hides cards exceeding the column count
- Responsive: collapses to 2-col on tablet, horizontal carousel on mobile
- Uses WCard for fully composable card content
- Optional banner slot for content above the cards (e.g. logo, headline)

**Usage:**
\`\`\`vue
<WHomepageHero :columns="4" background-image="/hero-bg.jpg">
  <WCard>...</WCard>
  <WCard>...</WCard>
  <WCard>...</WCard>
  <WCard>...</WCard>
</WHomepageHero>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    columns: {
      control: 'select',
      options: [2, 3, 4],
    },
    backgroundImage: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WHomepageHero>;

const cardTemplate = `
  <WHomepageHero v-bind="args">
    <WCard variant="elevated">
      <template #media>
        <img src="https://placehold.co/400x225/336fbf/ffffff?text=Paint+Offers" alt="Dulux emulsion paint" />
      </template>
      <template #header><h3>Dulux emulsion - 2.5L</h3></template>
      <p>Shop Paint offers</p>
      <template #actions>
        <WButton variant="primary" size="small">Shop now</WButton>
      </template>
    </WCard>
    <WCard variant="elevated">
      <template #media>
        <img src="https://placehold.co/400x225/00a651/ffffff?text=Decking+Offers" alt="Standard treated deck board" />
      </template>
      <template #header><h3>Standard treated deck board</h3></template>
      <p>25 x 120 x 1800mm</p>
      <template #actions>
        <WButton variant="primary" size="small">Shop now</WButton>
      </template>
    </WCard>
    <WCard variant="elevated">
      <template #media>
        <img src="https://placehold.co/400x225/ffcc00/333333?text=Compost+Offers" alt="Multi-purpose compost" />
      </template>
      <template #header><h3>Multi-purpose compost - 50L</h3></template>
      <p>Shop Compost & Topsoil offers</p>
      <template #actions>
        <WButton variant="primary" size="small">Shop now</WButton>
      </template>
    </WCard>
    <WCard variant="elevated">
      <template #media>
        <img src="https://placehold.co/400x225/d62828/ffffff?text=Garden+Storage" alt="Keter garden storage" />
      </template>
      <template #header><h3>Keter Store It Out - 1200L</h3></template>
      <p>Shop Garden offers</p>
      <template #actions>
        <WButton variant="primary" size="small">Shop now</WButton>
      </template>
    </WCard>
  </WHomepageHero>
`;

export const FourCards: Story = {
  args: {
    columns: 4,
    backgroundImage: 'https://placehold.co/1400x400/004E9B/004E9B?text=+',
  },
  render: (args) => ({
    components: { WHomepageHero, WCard, WButton },
    setup() {
      return { args };
    },
    template: cardTemplate,
  }),
};

export const ThreeCards: Story = {
  args: {
    columns: 3,
    backgroundImage: 'https://placehold.co/1400x400/003c7a/003c7a?text=+',
  },
  render: (args) => ({
    components: { WHomepageHero, WCard, WButton },
    setup() {
      return { args };
    },
    template: cardTemplate,
  }),
};

export const TwoCards: Story = {
  args: {
    columns: 2,
    backgroundImage: 'https://placehold.co/1400x400/002c5c/002c5c?text=+',
  },
  render: (args) => ({
    components: { WHomepageHero, WCard, WButton },
    setup() {
      return { args };
    },
    template: cardTemplate,
  }),
};

export const WithBannerContent: Story = {
  args: {
    columns: 4,
    backgroundImage: 'https://placehold.co/1400x400/004E9B/004E9B?text=+',
  },
  render: (args) => ({
    components: { WHomepageHero, WCard, WButton },
    setup() {
      return { args };
    },
    template: `
      <WHomepageHero v-bind="args">
        <template #banner>
          <img src="https://placehold.co/400x60/ffffff/004E9B?text=The+Home+%26+Garden+Event" alt="The Home & Garden Event" style="max-height: 60px;" />
        </template>
        <WCard variant="elevated">
          <template #media>
            <img src="https://placehold.co/400x225/336fbf/ffffff?text=Paint+Offers" alt="Paint" />
          </template>
          <template #header><h3>Dulux emulsion - 2.5L</h3></template>
          <p>Shop Paint offers</p>
          <template #actions>
            <WButton variant="primary" size="small">Shop now</WButton>
          </template>
        </WCard>
        <WCard variant="elevated">
          <template #media>
            <img src="https://placehold.co/400x225/00a651/ffffff?text=Decking+Offers" alt="Decking" />
          </template>
          <template #header><h3>Standard treated deck board</h3></template>
          <p>25 x 120 x 1800mm</p>
          <template #actions>
            <WButton variant="primary" size="small">Shop now</WButton>
          </template>
        </WCard>
        <WCard variant="elevated">
          <template #media>
            <img src="https://placehold.co/400x225/ffcc00/333333?text=Compost+Offers" alt="Compost" />
          </template>
          <template #header><h3>Multi-purpose compost - 50L</h3></template>
          <p>Shop Compost & Topsoil offers</p>
          <template #actions>
            <WButton variant="primary" size="small">Shop now</WButton>
          </template>
        </WCard>
        <WCard variant="elevated">
          <template #media>
            <img src="https://placehold.co/400x225/d62828/ffffff?text=Garden+Storage" alt="Storage" />
          </template>
          <template #header><h3>Keter Store It Out - 1200L</h3></template>
          <p>Shop Garden offers</p>
          <template #actions>
            <WButton variant="primary" size="small">Shop now</WButton>
          </template>
        </WCard>
      </WHomepageHero>
    `,
  }),
};
