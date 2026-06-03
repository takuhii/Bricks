import WDivider from './WDivider.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WDivider> = {
  title: 'Components/Divider',
  component: WDivider,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'dashed', 'dotted'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    vertical: {
      control: 'boolean',
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A divider component for separating content sections with various styles and orientations.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WDivider>;

export const Default: Story = {
  args: {
    variant: 'solid',
    size: 'medium',
  },
  render: (args) => ({
    components: { WDivider },
    setup() {
      return { args };
    },
    template: `
      <div>
        <p>Content above the divider</p>
        <WDivider v-bind="args" />
        <p>Content below the divider</p>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WDivider },
    template: `
      <div>
        <h3>Solid</h3>
        <WDivider variant="solid" />
        
        <h3>Dashed</h3>
        <WDivider variant="dashed" />
        
        <h3>Dotted</h3>
        <WDivider variant="dotted" />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WDivider },
    template: `
      <div>
        <p>Small spacing</p>
        <WDivider size="small" />
        <p>Medium spacing</p>
        <WDivider size="medium" />
        <p>Large spacing</p>
        <WDivider size="large" />
        <p>End content</p>
      </div>
    `,
  }),
};

export const Vertical: Story = {
  render: () => ({
    components: { WDivider },
    template: `
      <div style="display: flex; align-items: center; gap: 0;">
        <span>Left content</span>
        <WDivider vertical />
        <span>Middle content</span>
        <WDivider vertical variant="dashed" />
        <span>Right content</span>
      </div>
    `,
  }),
};

export const VerticalSizes: Story = {
  render: () => ({
    components: { WDivider },
    template: `
      <div style="display: flex; align-items: center; gap: 0;">
        <span>Small</span>
        <WDivider vertical size="small" />
        <span>Medium</span>
        <WDivider vertical size="medium" />
        <span>Large</span>
        <WDivider vertical size="large" />
        <span>End</span>
      </div>
    `,
  }),
};

export const InContent: Story = {
  render: () => ({
    components: { WDivider },
    template: `
      <div>
        <h2>Article Title</h2>
        <p>This is the first paragraph of content that introduces the topic.</p>
        
        <WDivider />
        
        <h3>Section Heading</h3>
        <p>This section contains more detailed information about the topic.</p>
        
        <WDivider variant="dashed" size="small" />
        
        <p>Additional content continues here with a smaller divider above.</p>
        
        <WDivider size="large" />
        
        <h3>Final Section</h3>
        <p>The conclusion of the article with a large divider above.</p>
      </div>
    `,
  }),
};
