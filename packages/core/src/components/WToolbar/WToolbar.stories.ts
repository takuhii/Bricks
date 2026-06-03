import WToolbar from './WToolbar.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WToolbar> = {
  title: 'Components/Toolbar',
  component: WToolbar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Utility toolbar for the top of the page. Right-aligned icon links on a dark bar, typically above the header.

**Features:**
- Data-driven via \`items\` prop or fully slotted
- Right-aligned by default, optional left slot for branding/labels
- Uses WIconLink internally — inline icon + label
- Three variants: dark, light, primary
- Scrolls horizontally on mobile

**Usage:**
\`\`\`vue
<WToolbar :items="[
  { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '/ideas' },
  { icon: 'mdi:truck-outline', label: 'Track my order', href: '/track' },
  { icon: 'mdi:clipboard-list-outline', label: 'Project list', href: '/projects' },
]" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['dark', 'light', 'primary'] },
  },
};

export default meta;
type Story = StoryObj<typeof WToolbar>;

export const Default: Story = {
  args: {
    items: [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '#' },
      { icon: 'mdi:truck-outline', label: 'Track my order', href: '#' },
      { icon: 'mdi:clipboard-list-outline', label: 'Project list', href: '#' },
    ],
  },
};

export const WithLeftContent: Story = {
  args: {
    items: [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '#' },
      { icon: 'mdi:truck-outline', label: 'Track my order', href: '#' },
    ],
  },
  render: (args) => ({
    components: { WToolbar },
    setup() {
      return { args };
    },
    template: `
      <WToolbar v-bind="args">
        <template #start>
          <span style="font-size: 0.7rem; color: rgba(255,255,255,0.5); text-transform: uppercase; letter-spacing: 0.05em;">example.com</span>
        </template>
      </WToolbar>
    `,
  }),
};

export const LightVariant: Story = {
  args: {
    variant: 'light',
    items: [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '#' },
      { icon: 'mdi:truck-outline', label: 'Track my order', href: '#' },
      { icon: 'mdi:clipboard-list-outline', label: 'Project list', href: '#' },
    ],
  },
};

export const PrimaryVariant: Story = {
  args: {
    variant: 'primary',
    items: [
      { icon: 'mdi:lightbulb-outline', label: 'Ideas & Advice', href: '#' },
      { icon: 'mdi:truck-outline', label: 'Track my order', href: '#' },
    ],
  },
};
