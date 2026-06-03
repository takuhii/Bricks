import WAccordionGroup from './WAccordionGroup.vue';
import WAccordionItem from '../WAccordionItem/WAccordionItem.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WAccordionGroup> = {
  title: 'Components/AccordionGroup',
  component: WAccordionGroup,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: 'select',
      options: ['single', 'multiple', 'toggle'],
    },
    variant: {
      control: 'select',
      options: ['default', 'bordered', 'filled'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WAccordionGroup>;

export const Multiple: Story = {
  args: {
    mode: 'multiple',
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Section 1" id="section1">
          <p>Content for section 1. Multiple sections can be open at the same time.</p>
        </WAccordionItem>
        <WAccordionItem label="Section 2" id="section2">
          <p>Content for section 2 with more detailed information.</p>
          <ul>
            <li>Item 1</li>
            <li>Item 2</li>
          </ul>
        </WAccordionItem>
        <WAccordionItem label="Section 3" id="section3">
          <p>Content for section 3.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};

export const Single: Story = {
  args: {
    mode: 'single',
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Section 1" id="section1">
          <p>Only one section can be open at a time in single mode.</p>
        </WAccordionItem>
        <WAccordionItem label="Section 2" id="section2">
          <p>Opening this section will close the others.</p>
        </WAccordionItem>
        <WAccordionItem label="Section 3" id="section3">
          <p>This demonstrates single expansion mode.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};

export const Toggle: Story = {
  args: {
    mode: 'toggle',
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Section 1" id="section1">
          <p>In toggle mode, clicking an open section closes it.</p>
        </WAccordionItem>
        <WAccordionItem label="Section 2" id="section2">
          <p>Only one section can be open, and it can be closed.</p>
        </WAccordionItem>
        <WAccordionItem label="Section 3" id="section3">
          <p>This is useful for FAQ-style interfaces.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};

export const Bordered: Story = {
  args: {
    mode: 'multiple',
    variant: 'bordered',
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Bordered Section 1" id="section1">
          <p>Bordered variant groups items with a single border.</p>
        </WAccordionItem>
        <WAccordionItem label="Bordered Section 2" id="section2">
          <p>Items are visually connected as a single unit.</p>
        </WAccordionItem>
        <WAccordionItem label="Bordered Section 3" id="section3">
          <p>Good for compact layouts.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};

export const Filled: Story = {
  args: {
    mode: 'multiple',
    variant: 'filled',
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Filled Section 1" id="section1">
          <p>Filled variant adds background color and spacing.</p>
        </WAccordionItem>
        <WAccordionItem label="Filled Section 2" id="section2">
          <p>Items have visual separation with background styling.</p>
        </WAccordionItem>
        <WAccordionItem label="Filled Section 3" id="section3">
          <p>Good for content-heavy layouts.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};

export const Controlled: Story = {
  args: {
    mode: 'multiple',
    expanded: ['section1', 'section3'],
  },
  render: (args) => ({
    components: { WAccordionGroup, WAccordionItem },
    setup() {
      return { args };
    },
    template: `
      <WAccordionGroup v-bind="args">
        <WAccordionItem label="Pre-expanded Section 1" id="section1">
          <p>This section starts expanded (controlled mode).</p>
        </WAccordionItem>
        <WAccordionItem label="Collapsed Section 2" id="section2">
          <p>This section starts collapsed.</p>
        </WAccordionItem>
        <WAccordionItem label="Pre-expanded Section 3" id="section3">
          <p>This section also starts expanded.</p>
        </WAccordionItem>
      </WAccordionGroup>
    `,
  }),
};
