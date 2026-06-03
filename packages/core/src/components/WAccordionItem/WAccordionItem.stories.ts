import WAccordionItem from './WAccordionItem.vue';
import WAccordionGroup from '../WAccordionGroup/WAccordionGroup.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WAccordionItem> = {
  title: 'Components/AccordionItem',
  component: WAccordionItem,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Collapsible content panel used standalone or inside \`WAccordionGroup\`.

**Standalone mode:** manages its own expanded state via the \`expanded\` prop.
**Group mode:** expansion is coordinated by the parent \`WAccordionGroup\` (single or multiple).

**Accessibility:**
- \`aria-expanded\` on the trigger button
- \`aria-controls\` linking button to content panel
- \`aria-hidden\` on collapsed content
- Keyboard support: Enter and Space to toggle
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    expanded: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WAccordionItem>;

export const Default: Story = {
  args: {
    label: 'Delivery information',
  },
  render: (args) => ({
    components: { WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 600px;">
        <WAccordionItem v-bind="args">
          <p>Standard delivery is available within 3–5 working days. FREE Click & Collect is available from over 230 stores nationwide.</p>
        </WAccordionItem>
      </div>
    `,
  }),
};

export const Expanded: Story = {
  args: {
    label: 'Product specifications',
    expanded: true,
  },
  render: (args) => ({
    components: { WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 600px;">
        <WAccordionItem v-bind="args">
          <ul>
            <li>Material: Solid oak</li>
            <li>Dimensions: 1200mm × 600mm × 40mm</li>
            <li>Weight: 18kg</li>
            <li>Finish: Oiled</li>
          </ul>
        </WAccordionItem>
      </div>
    `,
  }),
};

export const MultipleStandalone: Story = {
  render: () => ({
    components: { WAccordionItem },
    template: `
      <div style="max-width: 600px; display: flex; flex-direction: column; gap: 4px;">
        <WAccordionItem label="Description">
          <p>A versatile and durable worktop suitable for any kitchen style.</p>
        </WAccordionItem>
        <WAccordionItem label="Specifications">
          <p>1200mm × 600mm × 40mm. Solid oak, oiled finish.</p>
        </WAccordionItem>
        <WAccordionItem label="Reviews (42)">
          <p>Average rating: 4.5 out of 5 stars.</p>
        </WAccordionItem>
      </div>
    `,
  }),
};

export const InsideGroup: Story = {
  render: () => ({
    components: { WAccordionItem, WAccordionGroup },
    template: `
      <div style="max-width: 600px;">
        <WAccordionGroup mode="single" variant="bordered">
          <WAccordionItem label="Delivery">
            <p>FREE Click & Collect from 230+ stores. Home delivery from £4.</p>
          </WAccordionItem>
          <WAccordionItem label="Returns">
            <p>Return within 45 days for a full refund. Items must be unused and in original packaging.</p>
          </WAccordionItem>
          <WAccordionItem label="Warranty">
            <p>This product comes with a 10-year manufacturer's warranty.</p>
          </WAccordionItem>
        </WAccordionGroup>
      </div>
    `,
  }),
};

export const RichContent: Story = {
  args: {
    label: 'Installation guide',
    expanded: true,
  },
  render: (args) => ({
    components: { WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <div style="max-width: 600px;">
        <WAccordionItem v-bind="args">
          <h4 style="margin: 0 0 8px;">Before you start</h4>
          <p>Ensure the surface is clean, dry, and level. You will need:</p>
          <ul>
            <li>Spirit level</li>
            <li>Drill with masonry bit</li>
            <li>Wall plugs and screws (included)</li>
          </ul>
          <h4 style="margin: 16px 0 8px;">Step 1</h4>
          <p>Mark the fixing positions using the template provided.</p>
        </WAccordionItem>
      </div>
    `,
  }),
};
