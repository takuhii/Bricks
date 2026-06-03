import WGridLayout from './WGridLayout.vue';
import WCard from '../WCard/WCard.vue';
import WGridItem from '../WGridItem/WGridItem.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WGridLayout> = {
  title: 'Components/GridLayout',
  component: WGridLayout,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Advanced CSS Grid component for complex layouts requiring precise control. Use this when you need named grid areas, explicit positioning, or advanced grid features.

**When to use WGridLayout:**
- Complex layouts (headers, sidebars, footers)
- Named grid areas
- Precise item positioning
- Advanced CSS Grid features

**When to use WGrid instead:** Simple responsive columns that just need to stack/expand.
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact', 'comfortable'],
    },
    columns: {
      control: 'text',
    },
    gap: {
      control: 'text',
    },
    autoFit: {
      control: 'boolean',
    },
    autoFill: {
      control: 'boolean',
    },
    dense: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WGridLayout>;

export const Default: Story = {
  render: () => ({
    components: { WGridLayout, WCard },
    template: `
      <WGridLayout>
        <WCard>Item 1</WCard>
        <WCard>Item 2</WCard>
        <WCard>Item 3</WCard>
        <WCard>Item 4</WCard>
        <WCard>Item 5</WCard>
        <WCard>Item 6</WCard>
      </WGridLayout>
    `,
  }),
};

export const AutoFit: Story = {
  render: () => ({
    components: { WGridLayout, WCard },
    template: `
      <WGridLayout auto-fit min-column-width="200px">
        <WCard>Auto-fit Item 1</WCard>
        <WCard>Auto-fit Item 2</WCard>
        <WCard>Auto-fit Item 3</WCard>
        <WCard>Auto-fit Item 4</WCard>
        <WCard>Auto-fit Item 5</WCard>
      </WGridLayout>
    `,
  }),
};

export const ExplicitColumns: Story = {
  render: () => ({
    components: { WGridLayout, WCard },
    template: `
      <WGridLayout columns="1fr 2fr 1fr">
        <WCard>1fr</WCard>
        <WCard>2fr (wider)</WCard>
        <WCard>1fr</WCard>
        <WCard>Spans to next row</WCard>
        <WCard>Another item</WCard>
        <WCard>Last item</WCard>
      </WGridLayout>
    `,
  }),
};

export const WithGridItems: Story = {
  render: () => ({
    components: { WGridLayout, WGridItem, WCard },
    template: `
      <WGridLayout columns="repeat(4, 1fr)">
        <WGridItem column="1 / 3">
          <WCard>Spans 2 columns</WCard>
        </WGridItem>
        <WGridItem>
          <WCard>Normal item</WCard>
        </WGridItem>
        <WGridItem>
          <WCard>Normal item</WCard>
        </WGridItem>
        <WGridItem column="2 / 5" row="2">
          <WCard>Spans 3 columns on row 2</WCard>
        </WGridItem>
        <WGridItem>
          <WCard>Auto-placed</WCard>
        </WGridItem>
      </WGridLayout>
    `,
  }),
};

export const GridAreas: Story = {
  render: () => ({
    components: { WGridLayout, WGridItem, WCard },
    template: `
      <WGridLayout 
        columns="1fr 3fr 1fr"
        rows="auto 1fr auto"
        :areas="[
          'header header header',
          'sidebar main aside',
          'footer footer footer'
        ]"
        style="height: 400px;"
      >
        <WGridItem area="header">
          <WCard style="height: 100%;">Header</WCard>
        </WGridItem>
        <WGridItem area="sidebar">
          <WCard style="height: 100%;">Sidebar</WCard>
        </WGridItem>
        <WGridItem area="main">
          <WCard style="height: 100%;">Main Content</WCard>
        </WGridItem>
        <WGridItem area="aside">
          <WCard style="height: 100%;">Aside</WCard>
        </WGridItem>
        <WGridItem area="footer">
          <WCard style="height: 100%;">Footer</WCard>
        </WGridItem>
      </WGridLayout>
    `,
  }),
};

export const ResponsiveCards: Story = {
  render: () => ({
    components: { WGridLayout, WCard },
    template: `
      <div>
        <h3>Responsive Grid (resize window to see effect)</h3>
        <WGridLayout auto-fit min-column-width="250px" gap="1.5rem">
          <WCard>
            <template #header>
              <h4>Product 1</h4>
            </template>
            <p>This card will automatically adjust to fit the available space.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                View Details
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 2</h4>
            </template>
            <p>Cards maintain consistent sizing while being responsive.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                View Details
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 3</h4>
            </template>
            <p>The grid automatically fits as many columns as possible.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                View Details
              </button>
            </template>
          </WCard>
          
          <WCard>
            <template #header>
              <h4>Product 4</h4>
            </template>
            <p>Perfect for product grids, image galleries, and card layouts.</p>
            <template #footer>
              <button style="padding: 0.5rem 1rem; background: #007bff; color: white; border: none; border-radius: 4px;">
                View Details
              </button>
            </template>
          </WCard>
        </WGridLayout>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WGridLayout, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Compact Variant</h3>
          <WGridLayout variant="compact" columns="repeat(3, 1fr)">
            <WCard>Compact 1</WCard>
            <WCard>Compact 2</WCard>
            <WCard>Compact 3</WCard>
          </WGridLayout>
        </div>
        
        <div>
          <h3>Default Variant</h3>
          <WGridLayout variant="default" columns="repeat(3, 1fr)">
            <WCard>Default 1</WCard>
            <WCard>Default 2</WCard>
            <WCard>Default 3</WCard>
          </WGridLayout>
        </div>
        
        <div>
          <h3>Comfortable Variant</h3>
          <WGridLayout variant="comfortable" columns="repeat(3, 1fr)">
            <WCard>Comfortable 1</WCard>
            <WCard>Comfortable 2</WCard>
            <WCard>Comfortable 3</WCard>
          </WGridLayout>
        </div>
      </div>
    `,
  }),
};

export const DensePacking: Story = {
  render: () => ({
    components: { WGridLayout, WGridItem, WCard },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Normal Grid Flow</h3>
          <WGridLayout columns="repeat(4, 1fr)" gap="1rem">
            <WGridItem column="span 2">
              <WCard style="height: 60px;">Wide item (spans 2)</WCard>
            </WGridItem>
            <WCard style="height: 60px;">Item 2</WCard>
            <WCard style="height: 60px;">Item 3</WCard>
            <WCard style="height: 60px;">Item 4</WCard>
            <WCard style="height: 60px;">Item 5</WCard>
            <WGridItem column="span 3">
              <WCard style="height: 60px;">Very wide item (spans 3)</WCard>
            </WGridItem>
            <WCard style="height: 60px;">Item 7</WCard>
          </WGridLayout>
        </div>
        
        <div>
          <h3>Dense Grid Flow</h3>
          <WGridLayout columns="repeat(4, 1fr)" gap="1rem" dense>
            <WGridItem column="span 2">
              <WCard style="height: 60px;">Wide item (spans 2)</WCard>
            </WGridItem>
            <WCard style="height: 60px;">Item 2</WCard>
            <WCard style="height: 60px;">Item 3</WCard>
            <WCard style="height: 60px;">Item 4</WCard>
            <WCard style="height: 60px;">Item 5</WCard>
            <WGridItem column="span 3">
              <WCard style="height: 60px;">Very wide item (spans 3)</WCard>
            </WGridItem>
            <WCard style="height: 60px;">Item 7</WCard>
          </WGridLayout>
        </div>
      </div>
    `,
  }),
};

export const Dashboard: Story = {
  render: () => ({
    components: { WGridLayout, WGridItem, WCard },
    template: `
      <WGridLayout 
        columns="repeat(12, 1fr)"
        gap="1rem"
        style="min-height: 500px;"
      >
        <!-- Header spanning full width -->
        <WGridItem column="1 / -1">
          <WCard style="height: 100%;">
            <template #header>
              <h2>Dashboard Header</h2>
            </template>
            <p>Welcome to your dashboard</p>
          </WCard>
        </WGridItem>
        
        <!-- Sidebar -->
        <WGridItem column="1 / 4" row="2 / 4">
          <WCard style="height: 100%;">
            <template #header>
              <h3>Navigation</h3>
            </template>
            <ul style="list-style: none; padding: 0;">
              <li style="padding: 0.5rem 0;">Dashboard</li>
              <li style="padding: 0.5rem 0;">Analytics</li>
              <li style="padding: 0.5rem 0;">Settings</li>
            </ul>
          </WCard>
        </WGridItem>
        
        <!-- Main content area -->
        <WGridItem column="4 / 10" row="2">
          <WCard style="height: 100%;">
            <template #header>
              <h3>Main Content</h3>
            </template>
            <p>This is the main content area with charts and data.</p>
          </WCard>
        </WGridItem>
        
        <!-- Stats sidebar -->
        <WGridItem column="10 / -1" row="2">
          <WCard style="height: 100%;">
            <template #header>
              <h3>Quick Stats</h3>
            </template>
            <div style="display: flex; flex-direction: column; gap: 0.5rem;">
              <div>Users: 1,234</div>
              <div>Sales: £45,678</div>
              <div>Orders: 89</div>
            </div>
          </WCard>
        </WGridItem>
        
        <!-- Bottom section -->
        <WGridItem column="4 / -1" row="3">
          <WCard style="height: 100%;">
            <template #header>
              <h3>Recent Activity</h3>
            </template>
            <p>Recent user activities and system updates.</p>
          </WCard>
        </WGridItem>
      </WGridLayout>
    `,
  }),
};
