import WRatingStars from './WRatingStars.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WRatingStars> = {
  title: 'Components/RatingStars',
  component: WRatingStars,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Provider-agnostic star rating display with review count link. Works with Power Reviews, Bazaarvoice, or any rating source.

**Features:**
- Full, half, and empty star rendering
- Configurable max stars (default 5)
- Optional numeric rating display
- Review count with optional link (e.g. to Power Reviews section)
- Customisable review label text
- Three sizes: small (cards), medium (default), large (PDP)
- Accessible — aria-label describes the rating

**Usage:**
\`\`\`vue
<!-- Basic -->
<WRatingStars :rating="4.5" :review-count="127" />

<!-- With link to reviews section -->
<WRatingStars :rating="4.2" :review-count="89" review-href="#reviews" show-value />

<!-- Power Reviews data -->
<WRatingStars :rating="prData.average" :review-count="prData.total" review-href="#pr-reviews" />
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    rating: { control: { type: 'range', min: 0, max: 5, step: 0.1 } },
    maxStars: { control: 'number' },
    reviewCount: { control: 'number' },
    reviewHref: { control: 'text' },
    showValue: { control: 'boolean' },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};

export default meta;
type Story = StoryObj<typeof WRatingStars>;

export const Default: Story = {
  args: { rating: 4.5, reviewCount: 127 },
};

export const WithValue: Story = {
  args: { rating: 4.2, reviewCount: 89, showValue: true },
};

export const WithLink: Story = {
  args: {
    rating: 3.8,
    reviewCount: 42,
    reviewHref: '#reviews',
    showValue: true,
  },
};

export const HalfStars: Story = {
  render: () => ({
    components: { WRatingStars },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <WRatingStars :rating="0.5" show-value />
        <WRatingStars :rating="1.5" show-value />
        <WRatingStars :rating="2.5" show-value />
        <WRatingStars :rating="3.5" show-value />
        <WRatingStars :rating="4.5" show-value />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WRatingStars },
    template: `
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <p style="margin-bottom: 0.25rem; color: #6b7280; font-size: 0.75rem;">Small (cards)</p>
          <WRatingStars :rating="4.5" :review-count="127" size="small" />
        </div>
        <div>
          <p style="margin-bottom: 0.25rem; color: #6b7280; font-size: 0.75rem;">Medium (default)</p>
          <WRatingStars :rating="4.5" :review-count="127" size="medium" />
        </div>
        <div>
          <p style="margin-bottom: 0.25rem; color: #6b7280; font-size: 0.75rem;">Large (PDP)</p>
          <WRatingStars :rating="4.5" :review-count="127" size="large" show-value />
        </div>
      </div>
    `,
  }),
};

export const NoReviews: Story = {
  args: { rating: 0, reviewCount: 0 },
};

export const FiveStars: Story = {
  args: { rating: 5, reviewCount: 312, showValue: true },
};
