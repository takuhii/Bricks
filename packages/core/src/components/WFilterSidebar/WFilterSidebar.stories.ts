import WFilterSidebar from './WFilterSidebar.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleFilters = [
  {
    id: 'delivery',
    label: 'Delivery options',
    options: [
      { id: 'next-day', label: 'Next day delivery', count: 245 },
      { id: 'standard', label: 'Standard delivery', count: 1120 },
      { id: 'click-collect', label: 'Click & Collect', count: 890 },
    ],
  },
  {
    id: 'in-store',
    label: 'In Store',
    options: [
      { id: 'in-stock', label: 'In stock', count: 756 },
      { id: 'display', label: 'On display', count: 123 },
    ],
  },
  {
    id: 'colour',
    label: 'Colour Family',
    options: [
      { id: 'white', label: 'White', count: 342 },
      { id: 'grey', label: 'Grey', count: 287 },
      { id: 'black', label: 'Black', count: 198 },
      { id: 'cream', label: 'Cream', count: 156 },
      { id: 'blue', label: 'Blue', count: 89 },
    ],
  },
  {
    id: 'type',
    label: 'Type',
    options: [
      { id: 'wall', label: 'Wall tiles', count: 456 },
      { id: 'floor', label: 'Floor tiles', count: 389 },
      { id: 'mosaic', label: 'Mosaic', count: 67 },
    ],
  },
  {
    id: 'suitable-for',
    label: 'Suitable For',
    options: [
      { id: 'bathroom', label: 'Bathroom', count: 678 },
      { id: 'kitchen', label: 'Kitchen', count: 534 },
      { id: 'outdoor', label: 'Outdoor', count: 112 },
    ],
  },
  {
    id: 'brand',
    label: 'Brand',
    options: [
      { id: 'default', label: 'Brand A', count: 890 },
      { id: 'british-ceramic', label: 'British Ceramic Tile', count: 234 },
      { id: 'johnson', label: 'Johnson Tiles', count: 196 },
    ],
  },
  {
    id: 'finish',
    label: 'Finish',
    options: [
      { id: 'matt', label: 'Matt', count: 567 },
      { id: 'gloss', label: 'Gloss', count: 423 },
      { id: 'satin', label: 'Satin', count: 189 },
      { id: 'textured', label: 'Textured', count: 141 },
    ],
  },
  {
    id: 'size',
    label: 'Size',
    options: [
      { id: '300x600', label: '300 x 600mm', count: 234 },
      { id: '600x600', label: '600 x 600mm', count: 189 },
      { id: '250x400', label: '250 x 400mm', count: 156 },
    ],
  },
  {
    id: 'price',
    label: 'Price',
    options: [
      { id: 'under-20', label: 'Under £20', count: 345 },
      { id: '20-50', label: '£20 - £50', count: 567 },
      { id: '50-100', label: '£50 - £100', count: 289 },
      { id: 'over-100', label: 'Over £100', count: 119 },
    ],
  },
];

const meta: Meta<typeof WFilterSidebar> = {
  title: 'Components/FilterSidebar',
  component: WFilterSidebar,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'A product listing filter sidebar with collapsible filter groups and checkbox options. Composes WAccordionGroup, WAccordionItem, and WCheckbox internally.',
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFilterSidebar>;

export const Default: Story = {
  render: (args) => ({
    components: { WFilterSidebar },
    setup() {
      const selected = {};
      return { args, selected };
    },
    template: `
      <div style="max-width: 320px;">
        <WFilterSidebar
          v-bind="args"
          v-model="selected"
        />
      </div>
    `,
  }),
  args: {
    filters: sampleFilters,
    resultCount: 1320,
    variant: 'default',
  },
};

export const WithSelections: Story = {
  render: (args) => ({
    components: { WFilterSidebar },
    setup() {
      const selected = { colour: ['white', 'grey'], type: ['wall'] };
      return { args, selected };
    },
    template: `
      <div style="max-width: 320px;">
        <WFilterSidebar
          v-bind="args"
          v-model="selected"
        />
      </div>
    `,
  }),
  args: {
    filters: sampleFilters,
    resultCount: 287,
    variant: 'default',
  },
};

export const Compact: Story = {
  render: (args) => ({
    components: { WFilterSidebar },
    setup() {
      const selected = {};
      return { args, selected };
    },
    template: `
      <div style="max-width: 280px;">
        <WFilterSidebar
          v-bind="args"
          v-model="selected"
        />
      </div>
    `,
  }),
  args: {
    filters: sampleFilters.slice(0, 4),
    resultCount: 456,
    variant: 'compact',
  },
};

export const NoClear: Story = {
  render: (args) => ({
    components: { WFilterSidebar },
    setup() {
      const selected = {};
      return { args, selected };
    },
    template: `
      <div style="max-width: 320px;">
        <WFilterSidebar
          v-bind="args"
          v-model="selected"
        />
      </div>
    `,
  }),
  args: {
    filters: sampleFilters.slice(0, 3),
    resultCount: 1320,
    showClear: false,
    variant: 'default',
  },
};
