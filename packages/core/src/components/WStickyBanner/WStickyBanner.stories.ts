import WStickyBanner from './WStickyBanner.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WStickyBanner> = {
  title: 'Components/StickyBanner',
  component: WStickyBanner,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Sticky promotional banner that sits at the top of the page. Flows with the header on load, then sticks to the top on scroll.

**Features:**
- Flows naturally in the document, becomes \`position: fixed\` on scroll
- Three variants: primary (red), dark, custom (any colour/image)
- Text with optional link and arrow
- Full creative support via default slot (images, rich content)
- Custom background colour, text colour, and background image
- Optional dismiss button
- Designed to be toggled on/off — just don't render it when inactive

**Usage:**
\`\`\`vue
<!-- Simple text banner -->
<WStickyBanner text="Garden offers now on" href="/garden" />

<!-- Custom creative -->
<WStickyBanner variant="custom" bg-image="/promo-bg.jpg" bg-color="#1a1a1a" text-color="#fff">
  <img src="/promo-content.png" alt="Spring sale" style="height: 36px;" />
</WStickyBanner>

<!-- Dismissible -->
<WStickyBanner text="Free delivery this weekend" dismissible @dismiss="hideBanner" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['primary', 'dark', 'custom'] },
    dismissible: { control: 'boolean' },
    showArrow: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WStickyBanner>;

export const Default: Story = {
  args: {
    text: 'Garden offers now on',
    href: '#',
  },
  render: (args) => ({
    components: { WStickyBanner },
    setup() {
      return { args };
    },
    template: `
      <div>
        <WStickyBanner v-bind="args" />
        <div style="padding: 2rem; min-height: 200vh;">
          <h2>Scroll down to see the banner stick</h2>
          <p>The banner flows with the page initially, then becomes fixed at the top when you scroll past it.</p>
        </div>
      </div>
    `,
  }),
};

export const Dark: Story = {
  args: {
    text: 'Bank Holiday sale — up to 50% off',
    href: '#',
    variant: 'dark',
  },
  render: (args) => ({
    components: { WStickyBanner },
    setup() {
      return { args };
    },
    template: `
      <div>
        <WStickyBanner v-bind="args" />
        <div style="padding: 2rem; min-height: 200vh;">
          <p>Dark variant banner.</p>
        </div>
      </div>
    `,
  }),
};

export const Dismissible: Story = {
  args: {
    text: 'Free delivery this weekend only',
    href: '#',
    dismissible: true,
  },
  render: (args) => ({
    components: { WStickyBanner },
    setup() {
      return { args };
    },
    template: `
      <div>
        <WStickyBanner v-bind="args" />
        <div style="padding: 2rem;">
          <p>Click the X to dismiss.</p>
        </div>
      </div>
    `,
  }),
};

export const CustomCreative: Story = {
  render: () => ({
    components: { WStickyBanner },
    template: `
      <div>
        <WStickyBanner variant="custom" bg-color="#c8102e" text-color="#ffffff">
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-weight: bold;">🌿 Spring Sale</span>
            <span>Up to 50% off garden &amp; outdoor</span>
            <a href="#" style="color: #fff; font-weight: bold; margin-left: 0.5rem;">Shop now →</a>
          </div>
        </WStickyBanner>
        <div style="padding: 2rem; min-height: 200vh;">
          <p>Custom creative content in the banner.</p>
        </div>
      </div>
    `,
  }),
};

export const WithBackgroundImage: Story = {
  render: () => ({
    components: { WStickyBanner },
    template: `
      <div>
        <WStickyBanner
          variant="custom"
          bg-image="https://placehold.co/1400x50/c8102e/c8102e?text=+"
          text-color="#ffffff"
          text="Garden offers now on"
          href="#"
        />
        <div style="padding: 2rem; min-height: 200vh;">
          <p>Banner with background image.</p>
        </div>
      </div>
    `,
  }),
};
