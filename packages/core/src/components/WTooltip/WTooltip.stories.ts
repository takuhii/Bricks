import WTooltip from './WTooltip.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WTooltip
 *
 * Tooltip component that shows contextual information on hover or focus.
 * Supports placement, trigger control, show/hide delays, and accessible
 * label mode.
 */
const meta: Meta<typeof WTooltip> = {
  title: 'Components/Tooltip',
  component: WTooltip,
  tags: ['autodocs'],
  argTypes: {
    content: { control: 'text' },
    placement: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    showDelay: { control: 'number' },
    hideDelay: { control: 'number' },
    asLabel: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WTooltip>;

export const Default: Story = {
  render: (args) => ({
    components: { WTooltip },
    setup: () => ({ args }),
    template: `
      <div style="padding: 4rem; text-align: center;">
        <WTooltip v-bind="args">
          <button>Hover me</button>
        </WTooltip>
      </div>
    `,
  }),
  args: { content: 'This is a tooltip', placement: 'top' },
};

export const Placements: Story = {
  render: () => ({
    components: { WTooltip },
    template: `
      <div style="display: flex; gap: 3rem; padding: 5rem; justify-content: center; flex-wrap: wrap;">
        <WTooltip content="Top tooltip" placement="top">
          <button>Top</button>
        </WTooltip>
        <WTooltip content="Bottom tooltip" placement="bottom">
          <button>Bottom</button>
        </WTooltip>
        <WTooltip content="Left tooltip" placement="left">
          <button>Left</button>
        </WTooltip>
        <WTooltip content="Right tooltip" placement="right">
          <button>Right</button>
        </WTooltip>
      </div>
    `,
  }),
};

export const FocusOnly: Story = {
  render: (args) => ({
    components: { WTooltip },
    setup: () => ({ args }),
    template: `
      <div style="padding: 4rem; text-align: center;">
        <WTooltip v-bind="args">
          <button>Tab to me</button>
        </WTooltip>
      </div>
    `,
  }),
  args: { content: 'Shown on focus only', trigger: ['focus'] },
};

export const AsLabel: Story = {
  render: (args) => ({
    components: { WTooltip },
    setup: () => ({ args }),
    template: `
      <div style="padding: 4rem; text-align: center;">
        <WTooltip v-bind="args">
          <button aria-label="">🔔</button>
        </WTooltip>
      </div>
    `,
  }),
  args: { content: 'Notifications', asLabel: true },
};

export const CustomContent: Story = {
  render: () => ({
    components: { WTooltip },
    template: `
      <div style="padding: 4rem; text-align: center;">
        <WTooltip>
          <button>Rich tooltip</button>
          <template #content>
            <strong>Formatted</strong> tooltip with <em>HTML</em>
          </template>
        </WTooltip>
      </div>
    `,
  }),
};
