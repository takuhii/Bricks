import { ref } from 'vue';
import WStatusLink from './WStatusLink.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WStatusLink> = {
  title: 'Components/StatusLink',
  component: WStatusLink,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Reactive icon link that switches between two states. Built on top of WIconLink.

**Use cases:**
- Sign In / My Account toggle
- Basket (empty vs has items)
- Wishlist (empty vs has items)
- Any link that changes appearance based on application state

**Usage:**
\`\`\`vue
<WStatusLink
  :active="isSignedIn"
  :inactive-state="{ icon: 'mdi:account-outline', label: 'Sign In', href: '/login' }"
  :active-state="{ icon: 'mdi:account-circle', label: 'My Account', href: '/account' }"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    active: { control: 'boolean' },
    iconPosition: {
      control: 'select',
      options: ['top', 'bottom', 'left', 'right'],
    },
    size: { control: 'select', options: ['small', 'medium', 'large'] },
  },
};

export default meta;
type Story = StoryObj<typeof WStatusLink>;

export const SignInAccount: Story = {
  render: () => ({
    components: { WStatusLink },
    setup() {
      const isSignedIn = ref(false);
      const toggle = (event: MouseEvent) => {
        event.preventDefault();
        isSignedIn.value = !isSignedIn.value;
      };
      return { isSignedIn, toggle };
    },
    template: `
      <div>
        <WStatusLink
          :active="isSignedIn"
          :inactive-state="{ icon: 'mdi:account-outline', label: 'Sign In', href: '#' }"
          :active-state="{ icon: 'mdi:account-circle', label: 'My Account', href: '#' }"
          @click="toggle"
        />
        <p style="margin-top: 1rem; font-size: 14px; color: #6b7280;">
          State: {{ isSignedIn ? 'Signed in' : 'Signed out' }} (click to toggle)
        </p>
      </div>
    `,
  }),
};

export const BasketWithCount: Story = {
  render: () => ({
    components: { WStatusLink },
    setup() {
      const hasItems = ref(true);
      const toggle = (event: MouseEvent) => {
        event.preventDefault();
        hasItems.value = !hasItems.value;
      };
      return { hasItems, toggle };
    },
    template: `
      <div>
        <WStatusLink
          :active="hasItems"
          :inactive-state="{ icon: 'mdi:cart-outline', label: 'Basket', href: '#' }"
          :active-state="{ icon: 'mdi:cart', label: 'Basket (3)', href: '#' }"
          @click="toggle"
        />
        <p style="margin-top: 1rem; font-size: 14px; color: #6b7280;">
          {{ hasItems ? '3 items in basket' : 'Basket empty' }} (click to toggle)
        </p>
      </div>
    `,
  }),
};

export const WishlistToggle: Story = {
  render: () => ({
    components: { WStatusLink },
    setup() {
      const hasSaved = ref(false);
      const toggle = (event: MouseEvent) => {
        event.preventDefault();
        hasSaved.value = !hasSaved.value;
      };
      return { hasSaved, toggle };
    },
    template: `
      <div>
        <WStatusLink
          :active="hasSaved"
          :inactive-state="{ icon: 'mdi:heart-outline', label: 'Wishlist', href: '#' }"
          :active-state="{ icon: 'mdi:heart', label: 'Wishlist (5)', href: '#' }"
          @click="toggle"
        />
        <p style="margin-top: 1rem; font-size: 14px; color: #6b7280;">
          {{ hasSaved ? '5 saved items' : 'No saved items' }} (click to toggle)
        </p>
      </div>
    `,
  }),
};

export const InHeaderContext: Story = {
  render: () => ({
    components: { WStatusLink },
    setup() {
      const isSignedIn = ref(false);
      const toggle = (event: MouseEvent) => {
        event.preventDefault();
        isSignedIn.value = !isSignedIn.value;
      };
      return { isSignedIn, toggle };
    },
    template: `
<<<<<<< HEAD
      <div style="display: flex; gap: 1.5rem; align-items: center; background: #004E9B; padding: 1rem 2rem; border-radius: 8px;">
        <WStatusLink
          :active="isSignedIn"
          :inactive-state="{ icon: 'mdi:account-outline', label: 'Sign In', href: '#' }"
          :active-state="{ icon: 'mdi:account-circle', label: 'My Account', href: '#' }"
          size="medium"
          @click="toggle"
        />
        <WStatusLink
          :active="true"
          :inactive-state="{ icon: 'mdi:heart-outline', label: 'Wishlist', href: '#' }"
          :active-state="{ icon: 'mdi:heart', label: 'Wishlist (2)', href: '#' }"
          size="medium"
        />
        <WStatusLink
          :active="true"
          :inactive-state="{ icon: 'mdi:cart-outline', label: 'Basket', href: '#' }"
          :active-state="{ icon: 'mdi:cart', label: 'Basket (3)', href: '#' }"
          size="medium"
        />
=======
      <div>
        <p style="margin-bottom: 1rem; font-size: 14px; color: #6b7280;">
          Simulating header actions bar (click Sign In to toggle):
        </p>
        <div style="display: flex; gap: 1.5rem; align-items: center; padding: 1rem 0;">
          <WStatusLink
            :active="isSignedIn"
            :inactive-state="{ icon: 'mdi:account-outline', label: 'Sign In', href: '#' }"
            :active-state="{ icon: 'mdi:account-circle', label: 'My Account', href: '#' }"
            size="medium"
            @click="toggle"
          />
          <WStatusLink
            :active="true"
            :inactive-state="{ icon: 'mdi:heart-outline', label: 'Wishlist', href: '#' }"
            :active-state="{ icon: 'mdi:heart', label: 'Wishlist (2)', href: '#' }"
            size="medium"
          />
          <WStatusLink
            :active="true"
            :inactive-state="{ icon: 'mdi:cart-outline', label: 'Basket', href: '#' }"
            :active-state="{ icon: 'mdi:cart', label: 'Basket (3)', href: '#' }"
            size="medium"
          />
        </div>
>>>>>>> b606747 (Version bump for addition of new component)
      </div>
    `,
  }),
};

export const CustomSlotContent: Story = {
  render: () => ({
    components: { WStatusLink },
    setup() {
      const isSignedIn = ref(true);
      return { isSignedIn };
    },
    template: `
      <WStatusLink
        :active="isSignedIn"
        :inactive-state="{ icon: 'mdi:account-outline', label: 'Sign In', href: '#' }"
        :active-state="{ icon: 'mdi:account-circle', label: 'My Account', href: '#' }"
      >
        <template #default="{ active }">
          <span>{{ active ? 'Hi, Darren' : 'Sign In' }}</span>
        </template>
      </WStatusLink>
    `,
  }),
};
