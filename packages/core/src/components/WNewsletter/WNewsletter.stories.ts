import { ref } from 'vue';
import WNewsletter from './WNewsletter.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WNewsletter> = {
  title: 'Components/Newsletter',
  component: WNewsletter,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
Newsletter sign-up component on a default blue background. Reuses WSearch styling for the input group, validates email format, and shows a thank-you modal (WModal) on success.

**Features:**
- Email-only input with regex validation
- Reuses WSearch input-with-button styling
- Error message inline below the input
- Success confirmation in a WModal
- v-model support
- Exposed \`showSuccessModal()\` method for the consuming app to trigger after API success

**Usage:**
\`\`\`vue
<WNewsletter
  v-model="email"
  :loading="isSubmitting"
  @subscribe="handleSignup"
  ref="newsletter"
/>

<script setup>
const newsletter = ref()

async function handleSignup(email) {
  await api.subscribe(email)
  newsletter.value.showSuccessModal()
}
</script>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    loading: { control: 'boolean' },
    placeholder: { control: 'text' },
    successTitle: { control: 'text' },
    successMessage: { control: 'text' },
    errorMessage: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof WNewsletter>;

export const Default: Story = {
  render: (args) => ({
    components: { WNewsletter },
    setup() {
      return { args };
    },
    template: '<WNewsletter v-bind="args" />',
  }),
};

export const Interactive: Story = {
  render: () => ({
    components: { WNewsletter },
    setup() {
      const email = ref('');
      const loading = ref(false);
      const newsletterRef = ref<InstanceType<typeof WNewsletter> | null>(null);

      const handleSubscribe = (_email: string) => {
        loading.value = true;
        setTimeout(() => {
          loading.value = false;
          newsletterRef.value?.showSuccessModal();
        }, 1000);
      };

      return { email, loading, newsletterRef, handleSubscribe };
    },
    template: `
      <WNewsletter
        ref="newsletterRef"
        v-model="email"
        :loading="loading"
        @subscribe="handleSubscribe"
      />
    `,
  }),
};

export const WithError: Story = {
  render: () => ({
    components: { WNewsletter },
    setup() {
      const email = ref('not-an-email');
      return { email };
    },
    template: '<WNewsletter v-model="email" />',
  }),
};
