import WTextBlock from './WTextBlock.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WTextBlock
 *
 * Polymorphic text component for rendering headings, paragraphs, spans, and other
 * text elements with consistent size, weight, alignment, and truncation options.
 */
const meta: Meta<typeof WTextBlock> = {
  title: 'Components/TextBlock',
  component: WTextBlock,
  tags: ['autodocs'],
  argTypes: {
    as: {
      control: 'select',
      options: [
        'h1',
        'h2',
        'h3',
        'h4',
        'h5',
        'h6',
        'p',
        'div',
        'span',
        'label',
        'legend',
      ],
    },
    size: {
      control: 'select',
      options: ['xs', 'small', 'medium', 'large', 'xl', '2xl', '3xl'],
    },
    weight: {
      control: 'select',
      options: ['regular', 'medium', 'semibold', 'bold'],
    },
    align: { control: 'select', options: ['left', 'center', 'right'] },
    transform: {
      control: 'select',
      options: ['none', 'uppercase', 'lowercase', 'capitalize'],
    },
    maxLines: { control: 'number' },
    noCrop: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WTextBlock>;

export const Default: Story = {
  render: (args) => ({
    components: { WTextBlock },
    setup: () => ({ args }),
    template:
      '<WTextBlock v-bind="args">The quick brown fox jumps over the lazy dog.</WTextBlock>',
  }),
  args: { as: 'p', size: 'medium' },
};

export const Sizes: Story = {
  render: () => ({
    components: { WTextBlock },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <WTextBlock size="xs">Extra small text (xs)</WTextBlock>
        <WTextBlock size="small">Small text</WTextBlock>
        <WTextBlock size="medium">Medium text (default)</WTextBlock>
        <WTextBlock size="large">Large text</WTextBlock>
        <WTextBlock size="xl">Extra large text (xl)</WTextBlock>
        <WTextBlock size="2xl">2XL text</WTextBlock>
        <WTextBlock size="3xl">3XL text</WTextBlock>
      </div>
    `,
  }),
};

export const Weights: Story = {
  render: () => ({
    components: { WTextBlock },
    template: `
      <div style="display: flex; flex-direction: column; gap: 0.5rem;">
        <WTextBlock weight="regular">Regular weight</WTextBlock>
        <WTextBlock weight="medium">Medium weight</WTextBlock>
        <WTextBlock weight="semibold">Semibold weight</WTextBlock>
        <WTextBlock weight="bold">Bold weight</WTextBlock>
      </div>
    `,
  }),
};

export const AsHeading: Story = {
  render: (args) => ({
    components: { WTextBlock },
    setup: () => ({ args }),
    template: '<WTextBlock v-bind="args">Section Heading</WTextBlock>',
  }),
  args: { as: 'h2', size: 'xl', weight: 'bold' },
};

export const Truncated: Story = {
  render: (args) => ({
    components: { WTextBlock },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 300px;">
        <WTextBlock v-bind="args">
          This is a long paragraph that should be truncated after two lines.
          It contains enough text to demonstrate the line clamping behaviour
          when the maxLines prop is set to a specific value.
        </WTextBlock>
      </div>
    `,
  }),
  args: { maxLines: 2 },
};

export const Uppercase: Story = {
  render: (args) => ({
    components: { WTextBlock },
    setup: () => ({ args }),
    template:
      '<WTextBlock v-bind="args">Uppercase transformed text</WTextBlock>',
  }),
  args: { transform: 'uppercase', weight: 'semibold', size: 'small' },
};

export const CenteredHeading: Story = {
  render: (args) => ({
    components: { WTextBlock },
    setup: () => ({ args }),
    template: '<WTextBlock v-bind="args">Centered Heading</WTextBlock>',
  }),
  args: { as: 'h1', size: '3xl', weight: 'bold', align: 'center' },
};

export const MobileViewport: Story = {
  render: () => ({
    components: { WTextBlock },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WTextBlock as="h1" size="3xl" weight="bold">Mobile Heading</WTextBlock>
        <WTextBlock size="medium">Body text that wraps naturally on a narrow mobile viewport to test readability and line length.</WTextBlock>
        <WTextBlock size="small" :max-lines="2">This text is truncated to two lines on mobile. It contains enough content to demonstrate the line clamping behaviour when space is limited on smaller screens.</WTextBlock>
      </div>
    `,
  }),
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
};
