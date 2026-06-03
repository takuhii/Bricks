import { ref } from 'vue';
import WSearch from './WSearch.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WSearch> = {
  title: 'Components/Search',
  component: WSearch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Provider-agnostic search component with debounced input, loading state, and a results slot.

**Features:**
- Search input with magnify icon, clear button, and submit button
- Uses WIconButton for all actions
- Debounced \`input\` event for live search (configurable delay)
- \`search\` event on form submit
- \`results\` slot for rendering search results from any provider (BloomReach, Algolia, etc.)
- \`loading\` slot for custom loading states
- Optional back button for mobile overlay patterns
- v-model support for the query string
- Keyboard accessible (Escape clears and closes)

**Usage with BloomReach:**
\`\`\`vue
<WSearch
  v-model="query"
  :loading="isSearching"
  @input="fetchBloomReachSuggestions"
  @search="navigateToResults"
>
  <template #results="{ query }">
    <BloomReachResults :query="query" />
  </template>
</WSearch>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    placeholder: { control: 'text' },
    loading: { control: 'boolean' },
    showBack: { control: 'boolean' },
    debounce: { control: 'number' },
    maxLength: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof WSearch>;

export const Default: Story = {
  render: (args) => ({
    components: { WSearch },
    setup() {
      return { args };
    },
    template: '<div style="max-width: 600px;"><WSearch v-bind="args" /></div>',
  }),
};

export const WithResults: Story = {
  render: () => ({
    components: { WSearch },
    setup() {
      const query = ref('');
      const loading = ref(false);
      const results = ref<string[]>([]);

      const handleInput = (q: string) => {
        loading.value = true;
        setTimeout(() => {
          results.value = [
            `${q} - paint`,
            `${q} - tiles`,
            `${q} - flooring`,
            `${q} - tools`,
          ];
          loading.value = false;
        }, 500);
      };

      return { query, loading, results, handleInput };
    },
    template: `
      <div style="max-width: 600px;">
        <WSearch
          v-model="query"
          :loading="loading"
          @input="handleInput"
          @search="(q) => console.log('Search:', q)"
        >
          <template #results>
            <ul style="list-style: none; margin: 0; padding: 0;">
              <li
                v-for="result in results"
                :key="result"
                style="padding: 8px 0; border-bottom: 1px solid #e5e7eb; cursor: pointer;"
              >
                {{ result }}
              </li>
            </ul>
          </template>
        </WSearch>
      </div>
    `,
  }),
};

export const Loading: Story = {
  args: {
    loading: true,
    modelValue: 'kitchen',
  },
  render: (args) => ({
    components: { WSearch },
    setup() {
      return { args };
    },
    template: '<div style="max-width: 600px;"><WSearch v-bind="args" /></div>',
  }),
};

export const WithBackButton: Story = {
  args: {
    showBack: true,
  },
  render: (args) => ({
    components: { WSearch },
    setup() {
      return { args };
    },
    template: '<div style="max-width: 600px;"><WSearch v-bind="args" /></div>',
  }),
};
