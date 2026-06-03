import WBreadcrumbs from './WBreadcrumbs.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * Navigation breadcrumbs component that shows the user's current location within a site hierarchy.
 *
 * The WBreadcrumbs component displays a trail of links separated by customizable separators,
 * helping users understand their current location and navigate back to parent pages.
 * The last item in the breadcrumb trail represents the current page and is not clickable.
 */
const meta: Meta<typeof WBreadcrumbs> = {
  title: 'Components/Breadcrumbs',
  component: WBreadcrumbs,
  tags: ['autodocs'],
  argTypes: {
    separator: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WBreadcrumbs>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Category', href: '/products/category' },
      { label: 'Current Page' },
    ],
  },
};

export const WithoutLinks: Story = {
  args: {
    items: [
      { label: 'Home' },
      { label: 'Products' },
      { label: 'Category' },
      { label: 'Current Page' },
    ],
  },
};

export const CustomSeparator: Story = {
  args: {
    separator: '>',
    items: [
      { label: 'Home', href: '/' },
      { label: 'Products', href: '/products' },
      { label: 'Current Page' },
    ],
  },
};

export const SingleItem: Story = {
  args: {
    items: [{ label: 'Current Page' }],
  },
};

export const LongPath: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Category', href: '/category' },
      { label: 'Subcategory', href: '/category/subcategory' },
      { label: 'Product Type', href: '/category/subcategory/type' },
      { label: 'Brand', href: '/category/subcategory/type/brand' },
      { label: 'Current Product' },
    ],
  },
};
