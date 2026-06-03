import WPriceBlock from './WPriceBlock.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WPriceBlock> = {
  title: 'Components/PriceBlock',
  component: WPriceBlock,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Price display component for product cards and PDP. Supports was/now pricing, per-unit pricing, savings callouts, and VAT priority switching.

**Features:**
- Was/now price with strikethrough
- Savings callout badge (e.g. "SAVE 20%")
- Per-unit price (e.g. "£12.50 per m²")
- VAT priority: show Ex-VAT or Inc-VAT as the primary price
- Secondary VAT line shows the alternate price
- Three sizes: small (cards), medium (default), large (PDP)
- Configurable currency symbol

**Usage:**
\`\`\`vue
<!-- Simple price -->
<WPriceBlock :price="35.00" />

<!-- Was/now with savings -->
<WPriceBlock :price="35.00" :was-price="42.00" savings-text="Save 17%" />

<!-- Ex-VAT priority (TradePro) -->
<WPriceBlock :price="29.17" :ex-vat-price="29.17" :inc-vat-price="35.00" vat-priority="ex" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    size: { control: 'select', options: ['small', 'medium', 'large'] },
    vatPriority: { control: 'select', options: ['inc', 'ex'] },
    price: { control: 'number' },
    wasPrice: { control: 'number' },
    priceFrom: { control: 'number' },
    incVatPrice: { control: 'number' },
    exVatPrice: { control: 'number' },
    perUnitPrice: { control: 'number' },
    perUnitLabel: { control: 'text' },
    savingsText: { control: 'text' },
    currencySymbol: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WPriceBlock>;

export const SimplePrice: Story = {
  args: { price: 35.0 },
};

export const WasNow: Story = {
  args: {
    price: 35.0,
    wasPrice: 42.0,
  },
};

export const WithSavings: Story = {
  args: {
    price: 35.0,
    wasPrice: 42.0,
    savingsText: 'Save 17%',
  },
};

export const WithPerUnit: Story = {
  args: {
    price: 12.5,
    perUnitPrice: 12.5,
    perUnitLabel: 'per m²',
  },
};

export const ExVatPriority: Story = {
  args: {
    price: 29.17,
    exVatPrice: 29.17,
    incVatPrice: 35.0,
    vatPriority: 'ex',
  },
};

export const IncVatPriority: Story = {
  args: {
    price: 35.0,
    incVatPrice: 35.0,
    exVatPrice: 29.17,
    vatPriority: 'inc',
  },
};

export const FullPDP: Story = {
  args: {
    price: 35.0,
    wasPrice: 42.0,
    incVatPrice: 35.0,
    exVatPrice: 29.17,
    vatPriority: 'inc',
    perUnitPrice: 11.67,
    perUnitLabel: 'per m²',
    savingsText: 'Save £7.00',
    size: 'large',
  },
};

export const SmallCard: Story = {
  args: {
    price: 5.99,
    wasPrice: 7.5,
    savingsText: 'Save 20%',
    size: 'small',
  },
};

export const PriceRange: Story = {
  args: {
    price: 35.0,
    priceFrom: 35.0,
  },
};

export const PriceRangeWithVat: Story = {
  args: {
    price: 29.17,
    priceFrom: 29.17,
    exVatPrice: 29.17,
    incVatPrice: 35.0,
    vatPriority: 'ex',
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WPriceBlock },
    template: `
      <div style="display: flex; gap: 3rem; align-items: flex-start;">
        <div>
          <p style="margin-bottom: 0.5rem; color: #6b7280; font-size: 0.75rem;">Small (cards)</p>
          <WPriceBlock :price="35" :was-price="42" savings-text="Save 17%" size="small" />
        </div>
        <div>
          <p style="margin-bottom: 0.5rem; color: #6b7280; font-size: 0.75rem;">Medium (default)</p>
          <WPriceBlock :price="35" :was-price="42" savings-text="Save 17%" size="medium" />
        </div>
        <div>
          <p style="margin-bottom: 0.5rem; color: #6b7280; font-size: 0.75rem;">Large (PDP)</p>
          <WPriceBlock :price="35" :was-price="42" savings-text="Save 17%" size="large" />
        </div>
      </div>
    `,
  }),
};
