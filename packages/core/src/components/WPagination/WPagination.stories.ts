import { ref } from 'vue';
import WPagination from './WPagination.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WPagination
 *
 * Navigation component for paginated content with page numbers and navigation controls.
 *
 * ### Features
 * - Smart page number display with ellipsis for large page counts
 * - Configurable sibling and boundary page counts
 * - Optional first/last page navigation buttons
 * - Accessible navigation with proper ARIA labels
 * - Size variants for different contexts
 * - Keyboard navigation support
 *
 * ### Usage
 * Use WPagination to navigate through large datasets split across multiple pages.
 * The component automatically handles page number display logic and provides
 * accessible navigation controls.
 */
const meta: Meta<typeof WPagination> = {
  title: 'Components/Pagination',
  component: WPagination,
  tags: ['autodocs'],
  argTypes: {
    page: {
      control: 'number',
      description: 'Current page number',
    },
    totalItems: {
      control: 'number',
      description: 'Total number of items',
    },
    pageSize: {
      control: 'number',
      description: 'Number of items per page',
    },
    siblings: {
      control: 'number',
      description: 'Number of sibling pages to show around current page',
    },
    boundaries: {
      control: 'number',
      description: 'Number of boundary pages to show at start/end',
    },
    showFirstLast: {
      control: 'boolean',
      description: 'Show first/last page buttons',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: 'Size variant',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WPagination>;

export const Default: Story = {
  render: (args) => ({
    components: { WPagination },
    setup() {
      const currentPage = ref(args.page || 1);

      const handlePageChange = (page: number) => {
        currentPage.value = page;
        console.log('Page changed to:', page);
      };

      return {
        args,
        currentPage,
        handlePageChange,
      };
    },
    template: `
      <div>
        <p style="margin-bottom: 1rem;">
          Current page: <strong>{{ currentPage }}</strong> of {{ Math.ceil(args.totalItems / args.pageSize) }}
        </p>
        <WPagination 
          :page="currentPage"
          :total-items="args.totalItems"
          :page-size="args.pageSize"
          :siblings="args.siblings"
          :boundaries="args.boundaries"
          :show-first-last="args.showFirstLast"
          :size="args.size"
          @page-change="handlePageChange"
        />
      </div>
    `,
  }),
  args: {
    page: 1,
    totalItems: 100,
    pageSize: 10,
    siblings: 1,
    boundaries: 1,
    showFirstLast: false,
    size: 'medium',
  },
};

export const WithFirstLast: Story = {
  render: (args) => ({
    components: { WPagination },
    setup() {
      const currentPage = ref(5);

      const handlePageChange = (page: number) => {
        currentPage.value = page;
      };

      return {
        args: {
          ...args,
          page: currentPage.value,
        },
        currentPage,
        handlePageChange,
      };
    },
    template: `
      <div>
        <p>Current page: {{ currentPage }}</p>
        <WPagination 
          :page="currentPage"
          :total-items="args.totalItems"
          :page-size="args.pageSize"
          :siblings="args.siblings"
          :boundaries="args.boundaries"
          :show-first-last="args.showFirstLast"
          :size="args.size"
          @page-change="handlePageChange"
        />
      </div>
    `,
  }),
  args: {
    totalItems: 500,
    pageSize: 10,
    siblings: 2,
    boundaries: 1,
    showFirstLast: true,
    size: 'medium',
  },
};

export const LargeDataset: Story = {
  render: (args) => ({
    components: { WPagination },
    setup() {
      const currentPage = ref(25);

      const handlePageChange = (page: number) => {
        currentPage.value = page;
      };

      return {
        args: {
          ...args,
          page: currentPage.value,
        },
        currentPage,
        handlePageChange,
      };
    },
    template: `
      <div>
        <p>Current page: {{ currentPage }} of {{ Math.ceil(args.totalItems / args.pageSize) }}</p>
        <WPagination 
          :page="currentPage"
          :total-items="args.totalItems"
          :page-size="args.pageSize"
          :siblings="args.siblings"
          :boundaries="args.boundaries"
          :show-first-last="args.showFirstLast"
          :size="args.size"
          @page-change="handlePageChange"
        />
      </div>
    `,
  }),
  args: {
    totalItems: 1000,
    pageSize: 20,
    siblings: 1,
    boundaries: 2,
    showFirstLast: true,
    size: 'medium',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WPagination },
    setup() {
      const smallPage = ref(3);
      const mediumPage = ref(3);
      const largePage = ref(3);

      return {
        smallPage,
        mediumPage,
        largePage,
      };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h4>Small</h4>
          <WPagination 
            :page="smallPage"
            :total-items="100"
            :page-size="10"
            size="small"
            @page-change="(page) => smallPage = page"
          />
        </div>
        
        <div>
          <h4>Medium</h4>
          <WPagination 
            :page="mediumPage"
            :total-items="100"
            :page-size="10"
            size="medium"
            @page-change="(page) => mediumPage = page"
          />
        </div>
        
        <div>
          <h4>Large</h4>
          <WPagination 
            :page="largePage"
            :total-items="100"
            :page-size="10"
            size="large"
            @page-change="(page) => largePage = page"
          />
        </div>
      </div>
    `,
  }),
};
