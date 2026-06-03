import WContentStrip from './WContentStrip.vue';
import WButton from '../WButton/WButton.vue';
import WContentPanel from '../WContentPanel/WContentPanel.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WContentStrip> = {
  title: 'Components/ContentStrip',
  component: WContentStrip,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Flexible content strip for promotional panels, feature highlights, or category showcases.

**Features:**
- 1 to 4 column grid layout
- Each panel supports image, overlay, badge, eyebrow, title, body content, and subtitle
- Panel colour variants: default, primary (brand blue), dark, light
- Optional CTA slot below the grid
- Responsive: 2-col on tablet, stacked on mobile
- Panels can be links (renders as \`<a>\`) or static

**Components:**
- \`WContentStrip\` — outer grid container
- \`WContentPanel\` — individual panel with image, text, badge, and overlay slots
        `,
      },
    },
  },
  argTypes: {
    columns: { control: 'select', options: [1, 2, 3, 4] },
  },
};

export default meta;
type Story = StoryObj<typeof WContentStrip>;

export const ThreeColumns: Story = {
  args: { columns: 3 },
  render: (args) => ({
    components: { WContentStrip, WContentPanel, WButton },
    setup() {
      return { args };
    },
    template: `
      <WContentStrip v-bind="args">
        <WContentPanel
          variant="primary"
          title="Up to 50% off kitchen units"
          subtitle="Minimum spend applies"
        >
          <p>15% off when you spend £1,500 or more</p>
          <p>25% off when you spend £2,500 or more</p>
        </WContentPanel>
        <WContentPanel
          image="https://placehold.co/400x250/e5e7eb/374151?text=Worktops"
          title="10% off"
          subtitle="selected worktops"
          href="#"
        >
          <template #badge>Ends 20th April</template>
        </WContentPanel>
        <WContentPanel
          image="https://placehold.co/400x250/e5e7eb/374151?text=Bathrooms"
          title="Up to 15% off bathroom products"
          subtitle="Bespoke bathrooms only"
          href="#"
        >
          <template #badge>Ends 20th April</template>
        </WContentPanel>

        <template #cta>
          <WButton variant="primary" size="large">Book a FREE kitchen or bathroom design appointment →</WButton>
        </template>
      </WContentStrip>
    `,
  }),
};

export const FourColumns: Story = {
  args: { columns: 4 },
  render: (args) => ({
    components: { WContentStrip, WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <WContentStrip v-bind="args">
        <WContentPanel image="https://placehold.co/300x200/004E9B/fff?text=Paint" title="Paint offers" href="#" />
        <WContentPanel image="https://placehold.co/300x200/00a651/fff?text=Garden" title="Garden offers" href="#" />
        <WContentPanel image="https://placehold.co/300x200/ffcc00/333?text=Flooring" title="Flooring offers" href="#" />
        <WContentPanel image="https://placehold.co/300x200/d62828/fff?text=Doors" title="Door offers" href="#" />
      </WContentStrip>
    `,
  }),
};

export const TwoColumns: Story = {
  args: { columns: 2 },
  render: (args) => ({
    components: { WContentStrip, WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <WContentStrip v-bind="args">
        <WContentPanel
          variant="primary"
          eyebrow="New range"
          title="Lifestyle Kitchens"
          subtitle="Starting from £1,200"
          href="#"
        />
        <WContentPanel
          variant="dark"
          eyebrow="Limited time"
          title="Bathroom packages from £375"
          subtitle="While stocks last"
          href="#"
        />
      </WContentStrip>
    `,
  }),
};

export const SingleColumn: Story = {
  args: { columns: 1 },
  render: (args) => ({
    components: { WContentStrip, WContentPanel, WButton },
    setup() {
      return { args };
    },
    template: `
      <WContentStrip v-bind="args">
        <WContentPanel
          variant="primary"
          title="Spring Sale — up to 50% off across the store"
          href="#"
        >
          <p>Huge savings on kitchens, bathrooms, flooring, and more.</p>
        </WContentPanel>
      </WContentStrip>
    `,
  }),
};

export const WithOverlays: Story = {
  args: { columns: 3 },
  render: (args) => ({
    components: { WContentStrip, WContentPanel },
    setup() {
      return { args };
    },
    template: `
      <WContentStrip v-bind="args">
        <WContentPanel image="https://placehold.co/400x250/374151/fff?text=+" href="#">
          <template #overlay>
            <strong style="font-size: 1.5rem;">10% off</strong>
            <span>selected worktops</span>
          </template>
        </WContentPanel>
        <WContentPanel image="https://placehold.co/400x250/374151/fff?text=+" href="#">
          <template #overlay>
            <strong style="font-size: 1.5rem;">15% off</strong>
            <span>bathroom products</span>
          </template>
        </WContentPanel>
        <WContentPanel image="https://placehold.co/400x250/374151/fff?text=+" href="#">
          <template #overlay>
            <strong style="font-size: 1.5rem;">20% off</strong>
            <span>flooring</span>
          </template>
        </WContentPanel>
      </WContentStrip>
    `,
  }),
};
