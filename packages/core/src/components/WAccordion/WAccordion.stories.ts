import { expect, userEvent, within } from 'storybook/test';
import WAccordion from './WAccordion.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * Standalone collapsible content section that can expand and collapse to show or hide content.
 *
 * The WAccordion component provides a single expandable section with a clickable header
 * and collapsible content area. Use this for individual collapsible sections, or use
 * WAccordionGroup for multiple related accordion items with coordinated behavior.
 */
const meta: Meta<typeof WAccordion> = {
  title: 'Components/Accordion (Standalone)',
  component: WAccordion,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    expanded: { control: 'boolean' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Standalone accordion component. For grouped accordions with advanced behavior, use WAccordionGroup with WAccordionItem components.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WAccordion>;

export const Default: Story = {
  args: {
    label: 'Click to expand',
  },
  render: (args) => ({
    components: { WAccordion },
    setup() {
      return { args };
    },
    template: `
      <WAccordion v-bind="args">
        <p>This is a standalone accordion that manages its own state independently.</p>
      </WAccordion>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByText('Click to expand');

    // Initially collapsed
    await expect(header.closest('button')).toHaveAttribute(
      'aria-expanded',
      'false'
    );

    // Click to expand
    await userEvent.click(header);
    await expect(header.closest('button')).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    // Click to collapse
    await userEvent.click(header);
    await expect(header.closest('button')).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  },
};

export const Expanded: Story = {
  args: {
    label: 'Already expanded',
    expanded: true,
  },
  render: (args) => ({
    components: { WAccordion },
    setup() {
      return { args };
    },
    template: `
      <WAccordion v-bind="args">
        <p>This accordion starts in an expanded state.</p>
      </WAccordion>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByText('Already expanded');

    // Starts expanded
    await expect(header.closest('button')).toHaveAttribute(
      'aria-expanded',
      'true'
    );

    // Click to collapse
    await userEvent.click(header);
    await expect(header.closest('button')).toHaveAttribute(
      'aria-expanded',
      'false'
    );
  },
};

export const Multiple: Story = {
  render: () => ({
    components: { WAccordion },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WAccordion label="Independent Section 1">
          <p>Each accordion works independently when used standalone.</p>
        </WAccordion>
        <WAccordion label="Independent Section 2">
          <p>They don't communicate with each other.</p>
        </WAccordion>
        <WAccordion label="Independent Section 3" :expanded="true">
          <p>Multiple can be open simultaneously.</p>
        </WAccordion>
      </div>
    `,
  }),
};
