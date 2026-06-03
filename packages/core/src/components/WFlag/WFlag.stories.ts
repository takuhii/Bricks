import WFlag from './WFlag.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WFlag> = {
  title: 'Components/Flag',
  component: WFlag,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Status indicator and label component with semantic colors for displaying badges, tags, and status information.

**Features:**
- Semantic color variants matching system states
- Three sizes (small, medium, large)
- Disabled state support
- Consistent typography and spacing
- Inline display for easy integration

**When to use:**
- Status indicators (active, inactive, pending)
- Category tags and labels
- Notification badges
- Priority indicators
- Numeric counters
- Feature flags

**Variants:**
- **Default**: Neutral, general purpose
- **Primary**: Important, highlighted information
- **Secondary**: Supporting information
- **Success**: Positive status, completed actions
- **Warning**: Cautions, attention needed
- **Error**: Problems, failures, critical issues
- **Info**: General information, tips

**Common Patterns:**
- Status badges next to user names
- Category tags on content
- Notification counters
- Priority levels
- Feature availability indicators
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [
        'default',
        'primary',
        'secondary',
        'success',
        'warning',
        'error',
        'info',
      ],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    disabled: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFlag>;

export const Default: Story = {
  args: {
    variant: 'default',
    size: 'medium',
    disabled: false,
  },
  render: (args) => ({
    components: { WFlag },
    setup() {
      return { args };
    },
    template: `
      <WFlag v-bind="args">{{ args.content || 'Flag Content' }}</WFlag>
    `,
  }),
};

export const Playground: Story = {
  render: (args) => ({
    components: { WFlag },
    setup() {
      return { args };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <WFlag 
            :variant="args.variant"
            :size="args.size"
            :disabled="args.disabled"
          >
            {{ args.content }}
          </WFlag>
        </div>
        <div style="font-size: 0.875rem; color: #666;">
          Use the controls below to customize the flag appearance and content.
        </div>
      </div>
    `,
  }),
  args: {
    variant: 'primary',
    size: 'medium',
    disabled: false,
    content: 'Interactive Flag',
  },
  argTypes: {
    content: {
      control: 'text',
      description: 'Flag content text',
    },
  },
};

export const Variants: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
        <WFlag variant="default">Default</WFlag>
        <WFlag variant="primary">Primary</WFlag>
        <WFlag variant="secondary">Secondary</WFlag>
        <WFlag variant="success">Success</WFlag>
        <WFlag variant="warning">Warning</WFlag>
        <WFlag variant="error">Error</WFlag>
        <WFlag variant="info">Info</WFlag>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WFlag size="small" variant="primary">Small</WFlag>
        <WFlag size="medium" variant="primary">Medium</WFlag>
        <WFlag size="large" variant="primary">Large</WFlag>
      </div>
    `,
  }),
};

export const StatusIndicators: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="display: grid; gap: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span>Order Status:</span>
          <WFlag variant="success" size="small">Completed</WFlag>
        </div>
        
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span>Payment Status:</span>
          <WFlag variant="warning" size="small">Pending</WFlag>
        </div>
        
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span>Delivery Status:</span>
          <WFlag variant="error" size="small">Failed</WFlag>
        </div>
        
        <div style="display: flex; align-items: center; gap: 0.5rem;">
          <span>Account Type:</span>
          <WFlag variant="info" size="small">Premium</WFlag>
        </div>
      </div>
    `,
  }),
};

export const InContent: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="max-width: 600px;">
        <h3>Product Features</h3>
        <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 1rem;">
          <li style="display: flex; align-items: center; gap: 0.5rem;">
            <WFlag variant="success" size="small">New</WFlag>
            <span>Advanced analytics dashboard</span>
          </li>
          <li style="display: flex; align-items: center; gap: 0.5rem;">
            <WFlag variant="primary" size="small">Pro</WFlag>
            <span>Real-time collaboration tools</span>
          </li>
          <li style="display: flex; align-items: center; gap: 0.5rem;">
            <WFlag variant="warning" size="small">Beta</WFlag>
            <span>AI-powered recommendations</span>
          </li>
          <li style="display: flex; align-items: center; gap: 0.5rem;">
            <WFlag variant="info" size="small">Popular</WFlag>
            <span>Custom integrations</span>
          </li>
        </ul>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
        <WFlag variant="default" disabled>Default</WFlag>
        <WFlag variant="primary" disabled>Primary</WFlag>
        <WFlag variant="success" disabled>Success</WFlag>
        <WFlag variant="warning" disabled>Warning</WFlag>
        <WFlag variant="error" disabled>Error</WFlag>
      </div>
    `,
  }),
};

export const Numbers: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <WFlag variant="error" size="small">3</WFlag>
        <span>Errors found</span>
        
        <WFlag variant="warning" size="small">12</WFlag>
        <span>Warnings</span>
        
        <WFlag variant="success" size="small">156</WFlag>
        <span>Tests passed</span>
        
        <WFlag variant="info" size="small">New</WFlag>
        <span>Updates available</span>
      </div>
    `,
  }),
};

export const InTable: Story = {
  render: () => ({
    components: { WFlag },
    template: `
      <table style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr style="border-bottom: 1px solid #e5e7eb;">
            <th style="text-align: left; padding: 0.75rem;">Name</th>
            <th style="text-align: left; padding: 0.75rem;">Status</th>
            <th style="text-align: left; padding: 0.75rem;">Type</th>
            <th style="text-align: left; padding: 0.75rem;">Priority</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 0.75rem;">User Authentication</td>
            <td style="padding: 0.75rem;"><WFlag variant="success" size="small">Active</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="primary" size="small">Feature</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="error" size="small">High</WFlag></td>
          </tr>
          <tr style="border-bottom: 1px solid #f3f4f6;">
            <td style="padding: 0.75rem;">Payment Processing</td>
            <td style="padding: 0.75rem;"><WFlag variant="warning" size="small">Testing</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="info" size="small">Integration</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="warning" size="small">Medium</WFlag></td>
          </tr>
          <tr>
            <td style="padding: 0.75rem;">Email Notifications</td>
            <td style="padding: 0.75rem;"><WFlag variant="default" size="small">Planned</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="secondary" size="small">Enhancement</WFlag></td>
            <td style="padding: 0.75rem;"><WFlag variant="success" size="small">Low</WFlag></td>
          </tr>
        </tbody>
      </table>
    `,
  }),
};
