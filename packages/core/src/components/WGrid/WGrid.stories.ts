import WGrid from './WGrid.vue';
import WCard from '../WCard/WCard.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WGrid> = {
  title: 'Components/Grid',
  component: WGrid,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Simple grid component for basic responsive column layouts. Use this for straightforward responsive grids that just need columns to stack and expand.

**When to use WGrid:**
- Simple responsive columns
- Basic product/card grids  
- Quick layouts without complex positioning

**When to use WGridLayout instead:** Complex layouts requiring precise control, named areas, or advanced CSS Grid features.
        `,
      },
    },
  },
  argTypes: {
    columns: {
      control: 'number',
    },
    variant: {
      control: 'select',
      options: ['default', 'compact', 'comfortable'],
    },
    gap: {
      control: 'text',
    },
    rowGap: {
      control: 'text',
    },
    columnGap: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WGrid>;

export const Default: Story = {
  args: {
    columns: 3,
  },
  render: (args) => ({
    components: { WGrid, WCard },
    setup() {
      return { args };
    },
    template: `
      <WGrid v-bind="args">
        <WCard>Item 1</WCard>
        <WCard>Item 2</WCard>
        <WCard>Item 3</WCard>
        <WCard>Item 4</WCard>
        <WCard>Item 5</WCard>
        <WCard>Item 6</WCard>
      </WGrid>
    `,
  }),
};

export const ColumnVariations: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>1 Column</h3>
          <WGrid :columns="1">
            <WCard>Single column item</WCard>
            <WCard>Another item</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>2 Columns</h3>
          <WGrid :columns="2">
            <WCard>Item 1</WCard>
            <WCard>Item 2</WCard>
            <WCard>Item 3</WCard>
            <WCard>Item 4</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>4 Columns</h3>
          <WGrid :columns="4">
            <WCard>1</WCard>
            <WCard>2</WCard>
            <WCard>3</WCard>
            <WCard>4</WCard>
            <WCard>5</WCard>
            <WCard>6</WCard>
            <WCard>7</WCard>
            <WCard>8</WCard>
          </WGrid>
        </div>
      </div>
    `,
  }),
};

export const ResponsiveColumns: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div>
        <h3>Responsive Grid (1 → 2 → 3 → 4 columns)</h3>
        <p>Resize window to see responsive behavior</p>
        <WGrid :columns="{ xs: 1, sm: 2, md: 3, lg: 4 }">
          <WCard>Responsive Item 1</WCard>
          <WCard>Responsive Item 2</WCard>
          <WCard>Responsive Item 3</WCard>
          <WCard>Responsive Item 4</WCard>
          <WCard>Responsive Item 5</WCard>
          <WCard>Responsive Item 6</WCard>
          <WCard>Responsive Item 7</WCard>
          <WCard>Responsive Item 8</WCard>
        </WGrid>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Compact Variant</h3>
          <WGrid :columns="3" variant="compact">
            <WCard>Compact 1</WCard>
            <WCard>Compact 2</WCard>
            <WCard>Compact 3</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>Default Variant</h3>
          <WGrid :columns="3" variant="default">
            <WCard>Default 1</WCard>
            <WCard>Default 2</WCard>
            <WCard>Default 3</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>Comfortable Variant</h3>
          <WGrid :columns="3" variant="comfortable">
            <WCard>Comfortable 1</WCard>
            <WCard>Comfortable 2</WCard>
            <WCard>Comfortable 3</WCard>
          </WGrid>
        </div>
      </div>
    `,
  }),
};

export const CustomGap: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Small Gap (0.5rem)</h3>
          <WGrid :columns="3" gap="0.5rem">
            <WCard>Item 1</WCard>
            <WCard>Item 2</WCard>
            <WCard>Item 3</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>Large Gap (2rem)</h3>
          <WGrid :columns="3" gap="2rem">
            <WCard>Item 1</WCard>
            <WCard>Item 2</WCard>
            <WCard>Item 3</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>No Gap (0)</h3>
          <WGrid :columns="3" gap="0">
            <WCard>Item 1</WCard>
            <WCard>Item 2</WCard>
            <WCard>Item 3</WCard>
          </WGrid>
        </div>
      </div>
    `,
  }),
};

export const SeparateGaps: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Different Row and Column Gaps</h3>
          <WGrid :columns="3" row-gap="0.5rem" column-gap="2rem">
            <WCard>Small row gap</WCard>
            <WCard>Large column gap</WCard>
            <WCard>Different spacing</WCard>
            <WCard>Row 2 Item 1</WCard>
            <WCard>Row 2 Item 2</WCard>
            <WCard>Row 2 Item 3</WCard>
          </WGrid>
        </div>
        
        <div>
          <h3>Large Row Gap, Small Column Gap</h3>
          <WGrid :columns="4" row-gap="2rem" column-gap="0.25rem">
            <WCard>Tight columns</WCard>
            <WCard>Wide rows</WCard>
            <WCard>Item 3</WCard>
            <WCard>Item 4</WCard>
            <WCard>Row 2 starts here</WCard>
            <WCard>Item 6</WCard>
            <WCard>Item 7</WCard>
            <WCard>Item 8</WCard>
          </WGrid>
        </div>
      </div>
    `,
  }),
};

export const ProductGrid: Story = {
  render: () => ({
    components: { WGrid, WCard },
    template: `
      <div>
        <h3>Product Grid Example</h3>
        <WGrid :columns="{ xs: 1, sm: 2, lg: 3 }" gap="1.5rem">
          <WCard>
            <template #header>
              <h4>Product 1</h4>
            </template>
            <p>Simple and effective product layout using basic grid columns.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                £29.99
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 2</h4>
            </template>
            <p>Perfect for simple product catalogs and content grids.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                £39.99
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 3</h4>
            </template>
            <p>Use WGridLayout for more complex layouts with spanning.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                £49.99
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 4</h4>
            </template>
            <p>Responsive columns adapt to screen size automatically.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                £19.99
              </button>
            </template>
          </WCard>
        </WGrid>
      </div>
    `,
  }),
};
