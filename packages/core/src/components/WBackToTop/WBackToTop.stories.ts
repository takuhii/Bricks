import WBackToTop from './WBackToTop.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WBackToTop> = {
  title: 'Components/BackToTop',
  component: WBackToTop,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Floating back-to-top button that appears after scrolling past a configurable threshold.

**Features:**
- Appears after scrolling past \`threshold\` pixels (default: 400px)
- Smooth fade-in/slide-up transition
- Smooth scroll back to top
- Three sizes and three colour variants
- Uses \`requestAnimationFrame\` for jank-free scroll detection
- Slot override for custom icon/content
- Responsive: tighter positioning on mobile

**Usage:**
\`\`\`vue
<!-- Drop at the bottom of your layout -->
<WBackToTop />

<!-- Custom threshold and variant -->
<WBackToTop :threshold="600" variant="dark" size="large" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    threshold: { control: 'number' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    variant: { control: 'select', options: ['primary', 'dark', 'light'] },
    behavior: { control: 'select', options: ['smooth', 'instant'] },
  },
};

export default meta;
type Story = StoryObj<typeof WBackToTop>;

export const Default: Story = {
  args: {
    threshold: 100,
  },
  render: (args) => ({
    components: { WBackToTop },
    setup() {
      return { args };
    },
    template: `
      <div>
        <div style="padding: 2rem; background: #004E9B; color: white;">
          <h2>Scroll down to see the button appear</h2>
          <p>The back-to-top button appears after scrolling past the threshold.</p>
        </div>
        <div style="padding: 2rem; min-height: 200vh;">
          <p v-for="i in 30" :key="i" style="margin-bottom: 1rem; color: #6b7280;">
            Paragraph {{ i }} — keep scrolling to see the back-to-top button.
          </p>
        </div>
        <WBackToTop v-bind="args" />
      </div>
    `,
  }),
};

export const Variants: Story = {
  args: {
    threshold: 100,
  },
  render: (args) => ({
    components: { WBackToTop },
    setup() {
      return { args };
    },
    template: `
      <div>
        <div style="padding: 2rem;">
          <h2>Three variants — scroll down</h2>
          <p>Primary (bottom-right), Dark (offset), Light (further offset)</p>
        </div>
        <div style="min-height: 200vh; padding: 2rem;">
          <p v-for="i in 20" :key="i" style="margin-bottom: 1rem; color: #6b7280;">
            Content line {{ i }}
          </p>
        </div>
        <WBackToTop v-bind="args" variant="primary" />
      </div>
    `,
  }),
};

export const LargeThreshold: Story = {
  args: {
    threshold: 800,
    size: 'large',
    variant: 'dark',
  },
  render: (args) => ({
    components: { WBackToTop },
    setup() {
      return { args };
    },
    template: `
      <div>
        <div style="padding: 2rem;">
          <h2>Large threshold (800px)</h2>
          <p>You need to scroll further before the button appears.</p>
        </div>
        <div style="min-height: 300vh; padding: 2rem;">
          <p v-for="i in 40" :key="i" style="margin-bottom: 1rem; color: #6b7280;">
            Content line {{ i }}
          </p>
        </div>
        <WBackToTop v-bind="args" />
      </div>
    `,
  }),
};
