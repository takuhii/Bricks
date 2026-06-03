import WFooter from './WFooter.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const sampleColumns = [
  {
    title: 'About Bricks',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Corporate Responsibility', href: '#' },
      { label: 'Investor Relations', href: '#' },
    ],
  },
  {
    title: 'Help & Support',
    links: [
      { label: 'Contact Us', href: '#' },
      { label: 'FAQs', href: '#' },
      { label: 'Delivery Information', href: '#' },
      { label: 'Returns & Refunds', href: '#' },
      { label: 'Track My Order', href: '#' },
    ],
  },
  {
    title: 'Our Policies',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Terms & Conditions', href: '#' },
      { label: 'Accessibility', href: '#' },
    ],
  },
  {
    title: 'Our Services',
    links: [
      { label: 'Kitchen Design', href: '#' },
      { label: 'Bathroom Design', href: '#' },
      { label: 'Installation Service', href: '#' },
      { label: 'TradePro', href: '#' },
    ],
  },
];

const sampleSocial = [
  { icon: 'mdi:instagram', href: '#', label: 'Instagram' },
  { icon: 'mdi:facebook', href: '#', label: 'Facebook' },
  { icon: 'mdi:twitter', href: '#', label: 'X (Twitter)' },
  { icon: 'mdi:youtube', href: '#', label: 'YouTube' },
  { icon: 'mdi:pinterest', href: '#', label: 'Pinterest' },
];

const samplePayments = [
  { src: 'https://placehold.co/60x24/ffffff/333?text=Visa', alt: 'Visa' },
  { src: 'https://placehold.co/60x24/ffffff/333?text=MC', alt: 'Mastercard' },
  { src: 'https://placehold.co/60x24/ffffff/333?text=PayPal', alt: 'PayPal' },
  { src: 'https://placehold.co/60x24/ffffff/333?text=Klarna', alt: 'Klarna' },
  { src: 'https://placehold.co/60x24/ffffff/333?text=Apple', alt: 'Apple Pay' },
  {
    src: 'https://placehold.co/60x24/ffffff/333?text=Google',
    alt: 'Google Pay',
  },
];

const meta: Meta<typeof WFooter> = {
  title: 'Components/Footer',
  component: WFooter,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Site footer with four-column link layout, social links, payment icons, and copyright.

**Features:**
- Four-column link grid on desktop
- Accordion collapse on mobile (≤768px)
- Social media icon links row
- Payment method icons row
- Copyright text
- Emits \`navigate\` event for SPA routing
- Fully data-driven via props

**Usage:**
\`\`\`vue
<WFooter
  :columns="footerColumns"
  :social-links="socials"
  :payment-icons="payments"
  copyright="© 2026 Bricks"
  @navigate="handleNav"
/>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof WFooter>;

export const Default: Story = {
  args: {
    columns: sampleColumns,
    socialLinks: sampleSocial,
    paymentIcons: samplePayments,
    copyright:
      '© 2026 example.com Your Company Limited, Vision House, 19 Colonial Way, Watford, WD24 4JL',
  },
};

export const WithoutPayments: Story = {
  args: {
    columns: sampleColumns,
    socialLinks: sampleSocial,
    paymentIcons: [],
    copyright: '© 2026 example.com',
  },
};

export const MinimalFooter: Story = {
  args: {
    columns: sampleColumns.slice(0, 2),
    socialLinks: [],
    paymentIcons: [],
    copyright: '© 2026 Bricks',
  },
};
