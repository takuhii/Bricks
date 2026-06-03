import WGridItem from './WGridItem.vue';
import WGridLayout from '../WGridLayout/WGridLayout.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const cellStyle =
  'background: #dce8f5; padding: 16px; border-radius: 4px; text-align: center; font-size: 14px;';

const meta: Meta<typeof WGridItem> = {
  title: 'Components/GridItem',
  component: WGridItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Grid item for precise positioning within \`WGridLayout\`. Controls column/row span, named area placement, alignment, and ordering.

Use when you need explicit control over where an item sits in a CSS Grid — for simple responsive columns, use \`WGrid\` instead.
        `,
      },
    },
  },
  argTypes: {
    column: { control: 'text' },
    row: { control: 'text' },
    columnStart: { control: 'text' },
    columnEnd: { control: 'text' },
    rowStart: { control: 'text' },
    rowEnd: { control: 'text' },
    area: { control: 'text' },
    justifySelf: {
      control: 'select',
      options: ['start', 'end', 'center', 'stretch'],
    },
    alignSelf: {
      control: 'select',
      options: ['start', 'end', 'center', 'stretch'],
    },
    order: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof WGridItem>;

export const Default: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout columns="repeat(3, 1fr)" gap="16px">
        <WGridItem><div style="${cellStyle}">Item 1</div></WGridItem>
        <WGridItem><div style="${cellStyle}">Item 2</div></WGridItem>
        <WGridItem><div style="${cellStyle}">Item 3</div></WGridItem>
      </WGridLayout>
    `,
  }),
};

export const ColumnSpan: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout columns="repeat(4, 1fr)" gap="16px">
        <WGridItem column="1 / 3"><div style="${cellStyle}">Spans 2 columns</div></WGridItem>
        <WGridItem><div style="${cellStyle}">1 col</div></WGridItem>
        <WGridItem><div style="${cellStyle}">1 col</div></WGridItem>
        <WGridItem column="1 / 5"><div style="${cellStyle}">Full width (spans 4)</div></WGridItem>
      </WGridLayout>
    `,
  }),
};

export const RowSpan: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout columns="repeat(3, 1fr)" gap="16px">
        <WGridItem row="1 / 3"><div style="${cellStyle} height: 100%;">Spans 2 rows</div></WGridItem>
        <WGridItem><div style="${cellStyle}">A</div></WGridItem>
        <WGridItem><div style="${cellStyle}">B</div></WGridItem>
        <WGridItem><div style="${cellStyle}">C</div></WGridItem>
        <WGridItem><div style="${cellStyle}">D</div></WGridItem>
      </WGridLayout>
    `,
  }),
};

export const NamedAreas: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout
        :areas="['header header header', 'sidebar main main', 'footer footer footer']"
        gap="16px"
      >
        <WGridItem area="header"><div style="${cellStyle}">Header</div></WGridItem>
        <WGridItem area="sidebar"><div style="${cellStyle}">Sidebar</div></WGridItem>
        <WGridItem area="main"><div style="${cellStyle} min-height: 120px;">Main content</div></WGridItem>
        <WGridItem area="footer"><div style="${cellStyle}">Footer</div></WGridItem>
      </WGridLayout>
    `,
  }),
};

export const Alignment: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout columns="repeat(3, 1fr)" gap="16px" style="min-height: 200px;">
        <WGridItem align-self="start"><div style="${cellStyle}">align: start</div></WGridItem>
        <WGridItem align-self="center"><div style="${cellStyle}">align: center</div></WGridItem>
        <WGridItem align-self="end"><div style="${cellStyle}">align: end</div></WGridItem>
        <WGridItem justify-self="start"><div style="${cellStyle}">justify: start</div></WGridItem>
        <WGridItem justify-self="center"><div style="${cellStyle}">justify: center</div></WGridItem>
        <WGridItem justify-self="end"><div style="${cellStyle}">justify: end</div></WGridItem>
      </WGridLayout>
    `,
  }),
};

export const CustomOrder: Story = {
  render: () => ({
    components: { WGridItem, WGridLayout },
    template: `
      <WGridLayout columns="repeat(3, 1fr)" gap="16px">
        <WGridItem :order="3"><div style="${cellStyle}">First in DOM (order 3)</div></WGridItem>
        <WGridItem :order="1"><div style="${cellStyle}">Second in DOM (order 1)</div></WGridItem>
        <WGridItem :order="2"><div style="${cellStyle}">Third in DOM (order 2)</div></WGridItem>
      </WGridLayout>
    `,
  }),
};
