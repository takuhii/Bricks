import WPageTitle from './WPageTitle.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WPageTitle> = {
  title: 'Components/PageTitle',
  component: WPageTitle,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
**Semantic heading component that separates visual appearance from document structure.**

The WPageTitle component allows you to maintain proper heading hierarchy for accessibility and SEO while controlling the visual appearance independently. For example, you can have an h3 element that visually looks like an h1 for design purposes while maintaining semantic meaning.

**Key Features:**
- Semantic HTML with proper heading levels (h1-h6)
- Visual variants independent of semantic level
- Accessibility-compliant heading hierarchy
- Flexible styling options

**When to use:**
- Page titles and section headings
- When you need to separate semantic meaning from visual design
- Building accessible heading hierarchies
        `,
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    headingLevel: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
      description: 'Semantic heading level (also determines size)',
    },
    variant: {
      control: 'select',
      options: ['default', 'display', 'section'],
      description: 'Visual style variant',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    headingLevel: 'h1',
    variant: 'default',
  },
  render: (args) => ({
    components: { WPageTitle },
    setup() {
      return { args };
    },
    template: `
      <WPageTitle v-bind="args">
        Welcome to Our Platform
      </WPageTitle>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WPageTitle },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Default</h3>
          <WPageTitle variant="default">Default Page Title</WPageTitle>
        </div>
        <div>
          <h3>Display</h3>
          <WPageTitle variant="display">Display Page Title</WPageTitle>
        </div>
        <div>
          <h3>Section</h3>
          <WPageTitle variant="section">Section Page Title</WPageTitle>
        </div>
      </div>
    `,
  }),
};

export const HeadingLevels: Story = {
  render: () => ({
    components: { WPageTitle },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WPageTitle heading-level="h1">H1 Page Title (Largest)</WPageTitle>
        <WPageTitle heading-level="h2">H2 Page Title</WPageTitle>
        <WPageTitle heading-level="h3">H3 Page Title</WPageTitle>
        <WPageTitle heading-level="h4">H4 Page Title</WPageTitle>
        <WPageTitle heading-level="h5">H5 Page Title</WPageTitle>
        <WPageTitle heading-level="h6">H6 Page Title (Smallest)</WPageTitle>
      </div>
    `,
  }),
};

export const Combined: Story = {
  render: () => ({
    components: { WPageTitle },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <WPageTitle heading-level="h1" variant="display">
          Main Page Headline
        </WPageTitle>
        <WPageTitle heading-level="h2" variant="section">
          Section Header
        </WPageTitle>
        <WPageTitle heading-level="h3" variant="default">
          Content Title
        </WPageTitle>
      </div>
    `,
  }),
};
