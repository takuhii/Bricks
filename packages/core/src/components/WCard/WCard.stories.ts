import WCard from './WCard.vue';
import WButton from '../WButton/WButton.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WCard> = {
  title: 'Components/Card',
  component: WCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Content container component with flexible layouts for organizing related information.

**Features:**
- Multiple visual variants (default, elevated, outlined)
- Flexible slot-based layout system
- Optional header and footer sections
- Consistent spacing and styling
- Responsive design

**When to use:**
- Product displays
- Information panels
- Dashboard widgets
- Content grouping
- Feature highlights

**Layout Options:**
- Default slot for main content
- Header slot for titles and actions
- Footer slot for buttons and metadata

**Variants:**
- **Default**: Clean, minimal styling
- **Elevated**: Subtle shadow for depth
- **Outlined**: Border-based separation
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['elevated', 'outlined', 'filled'],
    },
    interactive: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WCard>;

export const Elevated: Story = {
  args: {
    variant: 'elevated',
  },
  render: (args) => ({
    components: { WCard },
    setup() {
      return { args };
    },
    template: `
      <WCard v-bind="args">
        <template #header>
          <h3>Card Title</h3>
        </template>
        <p>This is the card content with some descriptive text about the card.</p>
      </WCard>
    `,
  }),
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
  },
  render: (args) => ({
    components: { WCard },
    setup() {
      return { args };
    },
    template: `
      <WCard v-bind="args">
        <template #header>
          <h3>Outlined Card</h3>
        </template>
        <p>This card has a border instead of a shadow.</p>
      </WCard>
    `,
  }),
};

export const Filled: Story = {
  args: {
    variant: 'filled',
  },
  render: (args) => ({
    components: { WCard },
    setup() {
      return { args };
    },
    template: `
      <WCard v-bind="args">
        <template #header>
          <h3>Filled Card</h3>
        </template>
        <p>This card has a filled background.</p>
      </WCard>
    `,
  }),
};

export const WithMedia: Story = {
  render: () => ({
    components: { WCard },
    template: `
      <WCard variant="elevated">
        <template #media>
          <img src="https://placehold.co/400x200/007bff/ffffff?text=Card+Image" alt="Card image" />
        </template>
        <template #header>
          <h3>Card with Image</h3>
        </template>
        <p>This card includes a media section with an image.</p>
      </WCard>
    `,
  }),
};

export const WithActions: Story = {
  render: () => ({
    components: { WCard, WButton },
    template: `
      <WCard variant="elevated">
        <template #header>
          <h3>Card with Actions</h3>
        </template>
        <p>This card includes action buttons in the footer.</p>
        <template #actions>
          <WButton variant="primary" size="small" label="Primary" />
          <WButton variant="outline" size="small" label="Secondary" />
        </template>
      </WCard>
    `,
  }),
};

export const Interactive: Story = {
  args: {
    interactive: true,
  },
  render: (args) => ({
    components: { WCard },
    setup() {
      const handleClick = () => {
        alert('Card clicked!');
      };
      return { args, handleClick };
    },
    template: `
      <WCard v-bind="args" @click="handleClick">
        <template #header>
          <h3>Interactive Card</h3>
        </template>
        <p>This card is clickable and will show an alert when clicked.</p>
      </WCard>
    `,
  }),
};

export const Complete: Story = {
  render: () => ({
    components: { WCard, WButton },
    template: `
      <WCard variant="elevated">
        <template #media>
          <img src="https://placehold.co/400x200/007bff/ffffff?text=Card+Image" alt="Product image" />
        </template>
        <template #header>
          <h3>Complete Card Example</h3>
        </template>
        <p>This card demonstrates all available slots: media, header, content, and actions.</p>
        <p>It shows how different content types can be organized within the card structure.</p>
        <template #actions>
          <WButton variant="primary" size="small" label="Buy Now" />
          <WButton variant="outline" size="small" label="Add to Cart" />
        </template>
      </WCard>
    `,
  }),
};
