import WUnorderedList from './WUnorderedList.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WUnorderedList> = {
  title: 'Components/UnorderedList',
  component: WUnorderedList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Semantic unordered list component with customizable styling and bullet markers.

**Features:**
- Semantic HTML with proper \`<ul>\` and \`<li>\` elements
- Custom bullet styling with CSS
- Three size variants (small, medium, large)
- Spacing variants (default, compact, comfortable)
- Flexible content via slots
- Accessible list structure

**When to use:**
- Feature lists
- Navigation items
- General bullet points
- Any content where order doesn't matter

**Accessibility:**
- Uses semantic \`<ul>\` element
- Proper \`role="list"\` attribute
- Screen reader compatible
- Keyboard navigation support
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'compact', 'comfortable'],
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
  },
};

export default meta;
type Story = StoryObj<typeof WUnorderedList>;

export const Default: Story = {
  args: {
    items: [
      'First item in the list',
      'Second item with more content',
      'Third item to complete the example',
    ],
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Small</h3>
          <WUnorderedList 
            size="small"
            :items="['Small list item', 'Another small item', 'Third small item']"
          />
        </div>
        
        <div>
          <h3>Medium (Default)</h3>
          <WUnorderedList 
            size="medium"
            :items="['Medium list item', 'Another medium item', 'Third medium item']"
          />
        </div>
        
        <div>
          <h3>Large</h3>
          <WUnorderedList 
            size="large"
            :items="['Large list item', 'Another large item', 'Third large item']"
          />
        </div>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Default Spacing</h3>
          <WUnorderedList 
            variant="default"
            :items="['Default spacing item', 'Another item', 'Third item']"
          />
        </div>
        
        <div>
          <h3>Compact Spacing</h3>
          <WUnorderedList 
            variant="compact"
            :items="['Compact spacing item', 'Another item', 'Third item']"
          />
        </div>
        
        <div>
          <h3>Comfortable Spacing</h3>
          <WUnorderedList 
            variant="comfortable"
            :items="['Comfortable spacing item', 'Another item', 'Third item']"
          />
        </div>
      </div>
    `,
  }),
};

export const CustomContent: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <WUnorderedList :items="['Feature 1', 'Feature 2', 'Feature 3']">
        <template #item="{ item, index }">
          <div>
            <strong>{{ item }}:</strong> Enhanced functionality
            <div style="font-size: 0.875rem; color: #6b7280; margin-top: 0.25rem;">
              Additional details about this feature
            </div>
          </div>
        </template>
      </WUnorderedList>
    `,
  }),
};

export const FeatureList: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <div>
        <h3>Product Features</h3>
        <WUnorderedList 
          variant="comfortable"
          size="medium"
          :items="[
            'Fast and reliable performance',
            'Easy to use interface',
            'Secure data encryption',
            '24/7 customer support',
            'Mobile and desktop compatibility'
          ]"
        />
      </div>
    `,
  }),
};

export const LongContent: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <WUnorderedList 
        size="medium"
        :items="[
          'This is a longer list item that demonstrates how the component handles text that wraps to multiple lines. The bullet should stay aligned at the top.',
          'Another long item with even more content to show the wrapping behavior. Notice how the bullet maintains its position and the text flows naturally.',
          'A third item that also has substantial content to demonstrate consistent formatting across all list items regardless of content length.'
        ]"
      />
    `,
  }),
};

export const MixedContent: Story = {
  render: () => ({
    components: { WUnorderedList },
    template: `
      <WUnorderedList :items="['Basic', 'Advanced', 'Premium']">
        <template #item="{ item, index }">
          <div v-if="index === 0">
            <strong>{{ item }} Plan:</strong> Essential features
            <ul style="margin: 0.5rem 0 0 1rem; font-size: 0.875rem;">
              <li>Core functionality</li>
              <li>Email support</li>
            </ul>
          </div>
          <div v-else-if="index === 1">
            <strong>{{ item }} Plan:</strong> Enhanced features
            <p style="margin: 0.5rem 0 0 0; font-size: 0.875rem; color: #6b7280;">
              Everything in Basic plus advanced tools and priority support.
            </p>
          </div>
          <div v-else>
            <strong>{{ item }} Plan:</strong> All features included
          </div>
        </template>
      </WUnorderedList>
    `,
  }),
};
