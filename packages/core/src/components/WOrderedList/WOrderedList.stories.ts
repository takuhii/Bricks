import WOrderedList from './WOrderedList.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WOrderedList> = {
  title: 'Components/OrderedList',
  component: WOrderedList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Semantic ordered list component with customizable styling and counter display.

**Features:**
- Semantic HTML with proper \`<ol>\` and \`<li>\` elements
- Custom counter styling with CSS counters
- Three size variants (small, medium, large)
- Spacing variants (default, compact, comfortable)
- Flexible content via slots
- Accessible list structure

**When to use:**
- Step-by-step instructions
- Ranked lists or rankings
- Sequential processes
- Any content where order matters

**Accessibility:**
- Uses semantic \`<ol>\` element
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
type Story = StoryObj<typeof WOrderedList>;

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
    components: { WOrderedList },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Small</h3>
          <WOrderedList 
            size="small"
            :items="['Small list item', 'Another small item', 'Third small item']"
          />
        </div>
        
        <div>
          <h3>Medium (Default)</h3>
          <WOrderedList 
            size="medium"
            :items="['Medium list item', 'Another medium item', 'Third medium item']"
          />
        </div>
        
        <div>
          <h3>Large</h3>
          <WOrderedList 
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
    components: { WOrderedList },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <h3>Default Spacing</h3>
          <WOrderedList 
            variant="default"
            :items="['Default spacing item', 'Another item', 'Third item']"
          />
        </div>
        
        <div>
          <h3>Compact Spacing</h3>
          <WOrderedList 
            variant="compact"
            :items="['Compact spacing item', 'Another item', 'Third item']"
          />
        </div>
        
        <div>
          <h3>Comfortable Spacing</h3>
          <WOrderedList 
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
    components: { WOrderedList },
    template: `
      <WOrderedList :items="['Item 1', 'Item 2', 'Item 3']">
        <template #item="{ item, index }">
          <div>
            <strong>Step {{ index + 1 }}:</strong> {{ item }}
            <div style="font-size: 0.875rem; color: #6b7280; margin-top: 0.25rem;">
              Additional details for this step
            </div>
          </div>
        </template>
      </WOrderedList>
    `,
  }),
};

export const Instructions: Story = {
  render: () => ({
    components: { WOrderedList },
    template: `
      <div>
        <h3>How to Setup Your Account</h3>
        <WOrderedList 
          variant="comfortable"
          size="medium"
          :items="[
            'Create your account with email and password',
            'Verify your email address by clicking the link sent to your inbox',
            'Complete your profile by adding your name and photo',
            'Choose your preferences and notification settings',
            'Start using the application!'
          ]"
        />
      </div>
    `,
  }),
};

export const LongContent: Story = {
  render: () => ({
    components: { WOrderedList },
    template: `
      <WOrderedList 
        size="medium"
        :items="[
          'This is a longer list item that demonstrates how the component handles text that wraps to multiple lines. The counter should stay aligned at the top.',
          'Another long item with even more content to show the wrapping behavior. Notice how the counter maintains its position and the text flows naturally.',
          'A third item that also has substantial content to demonstrate consistent formatting across all list items regardless of content length.'
        ]"
      />
    `,
  }),
};

export const MixedContent: Story = {
  render: () => ({
    components: { WOrderedList },
    template: `
      <WOrderedList :items="['First', 'Second', 'Third']">
        <template #item="{ item, index }">
          <div v-if="index === 0">
            <strong>{{ item }} Step:</strong> Initial setup
            <ul style="margin: 0.5rem 0 0 1rem; font-size: 0.875rem;">
              <li>Download the application</li>
              <li>Install on your device</li>
            </ul>
          </div>
          <div v-else-if="index === 1">
            <strong>{{ item }} Step:</strong> Configuration
            <p style="margin: 0.5rem 0 0 0; font-size: 0.875rem; color: #6b7280;">
              Set up your preferences and connect your accounts.
            </p>
          </div>
          <div v-else>
            <strong>{{ item }} Step:</strong> Start using the app!
          </div>
        </template>
      </WOrderedList>
    `,
  }),
};
