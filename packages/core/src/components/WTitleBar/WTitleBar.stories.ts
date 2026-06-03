import WTitleBar from './WTitleBar.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WTitleBar
 *
 * Section header component with a heading and an optional action area.
 * Useful for content sections that need a title with a "View all" link or button.
 */
const meta: Meta<typeof WTitleBar> = {
  title: 'Components/TitleBar',
  component: WTitleBar,
  tags: ['autodocs'],
  argTypes: {
    headingAs: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'span'],
    },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    divider: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WTitleBar>;

export const Default: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: '<WTitleBar v-bind="args">Latest articles</WTitleBar>',
  }),
  args: { headingAs: 'h3', size: 'medium' },
};

export const WithAction: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: `
      <WTitleBar v-bind="args">
        Popular products
        <template #action>
          <a href="#">View all</a>
        </template>
      </WTitleBar>
    `,
  }),
  args: { size: 'medium' },
};

export const Small: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: '<WTitleBar v-bind="args">Subsection</WTitleBar>',
  }),
  args: { headingAs: 'h4', size: 'small' },
};

export const Large: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: '<WTitleBar v-bind="args">Page Section</WTitleBar>',
  }),
  args: { headingAs: 'h2', size: 'large' },
};

export const WithDivider: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: `
      <WTitleBar v-bind="args">
        Featured
        <template #action>
          <button>See more</button>
        </template>
      </WTitleBar>
    `,
  }),
  args: { size: 'medium', divider: true },
};

export const Sizes: Story = {
  render: () => ({
    components: { WTitleBar },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WTitleBar size="small" heading-as="h4">Small title bar</WTitleBar>
        <WTitleBar size="medium" heading-as="h3">Medium title bar</WTitleBar>
        <WTitleBar size="large" heading-as="h2">Large title bar</WTitleBar>
      </div>
    `,
  }),
};

export const MobileViewport: Story = {
  render: (args) => ({
    components: { WTitleBar },
    setup: () => ({ args }),
    template: `
      <WTitleBar v-bind="args">
        Popular products
        <template #action>
          <a href="#">View all</a>
        </template>
      </WTitleBar>
    `,
  }),
  args: { size: 'medium' },
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
