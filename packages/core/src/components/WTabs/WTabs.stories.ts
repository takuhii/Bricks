import { expect, userEvent, within } from 'storybook/test';
import { ref } from 'vue';
import WTabs from './WTabs.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WTabs> = {
  title: 'Components/Tabs',
  component: WTabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Tab component for organising content into switchable panels.

**Features:**
- Data-driven tab definitions with named slots for panel content
- Animated selection indicator that slides between tabs
- Horizontal and vertical orientations
- Three distribution modes (start, grow, equal)
- Three size variants (small, medium, large)
- Disabled tab support
- Keyboard navigation per WAI-ARIA tabs pattern

**Usage:**
\`\`\`vue
<WTabs v-model="active" :tabs="[{ id: 'one', label: 'One' }, { id: 'two', label: 'Two' }]">
  <template #one>First panel content</template>
  <template #two>Second panel content</template>
</WTabs>
\`\`\`

**Accessibility:**
- ARIA tablist, tab, and tabpanel roles
- Arrow key navigation (direction-aware for vertical)
- Home/End key support
- Skips disabled tabs during navigation
- Proper aria-selected, aria-controls, aria-orientation
- Focus management on tab switch
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    distribution: {
      control: 'select',
      options: ['start', 'grow', 'equal'],
    },
    vertical: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof WTabs>;

const defaultTabs = [
  { id: 'details', label: 'Details' },
  { id: 'specs', label: 'Specifications' },
  { id: 'reviews', label: 'Reviews' },
];

export const Default: Story = {
  render: (args: Record<string, unknown>) => ({
    components: { WTabs },
    setup() {
      const active = ref('details');
      return { args, active, defaultTabs };
    },
    template: `
      <WTabs v-model="active" :tabs="defaultTabs" :size="args.size" :distribution="args.distribution" :vertical="args.vertical">
        <template #details><p>Product details and description go here.</p></template>
        <template #specs><p>Technical specifications and dimensions.</p></template>
        <template #reviews><p>Customer reviews and ratings.</p></template>
      </WTabs>
    `,
  }),
  args: {
    size: 'medium',
    distribution: 'start',
    vertical: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // First tab is active by default
    const detailsTab = canvas.getByRole('tab', { name: 'Details' });
    await expect(detailsTab).toHaveAttribute('aria-selected', 'true');
    await expect(
      canvas.getByText('Product details and description go here.')
    ).toBeVisible();

    // Click second tab
    const specsTab = canvas.getByRole('tab', { name: 'Specifications' });
    await userEvent.click(specsTab);
    await expect(specsTab).toHaveAttribute('aria-selected', 'true');
    await expect(detailsTab).toHaveAttribute('aria-selected', 'false');
    await expect(
      canvas.getByText('Technical specifications and dimensions.')
    ).toBeVisible();

    // Click third tab
    const reviewsTab = canvas.getByRole('tab', { name: 'Reviews' });
    await userEvent.click(reviewsTab);
    await expect(reviewsTab).toHaveAttribute('aria-selected', 'true');
    await expect(
      canvas.getByText('Customer reviews and ratings.')
    ).toBeVisible();
  },
};

export const Playground: Story = {
  render: (args: Record<string, unknown>) => ({
    components: { WTabs },
    setup() {
      const active = ref('tab1');
      return { args, active };
    },
    template: `
      <div>
        <WTabs
          v-model="active"
          :tabs="[
            { id: 'tab1', label: 'First' },
            { id: 'tab2', label: 'Second' },
            { id: 'tab3', label: 'Third' },
          ]"
          :size="args.size"
          :distribution="args.distribution"
          :vertical="args.vertical"
        >
          <template #tab1><p>First tab content</p></template>
          <template #tab2><p>Second tab content</p></template>
          <template #tab3><p>Third tab content</p></template>
        </WTabs>
        <div style="margin-top: 1rem; font-size: 0.875rem; color: #666;">
          <strong>Active tab:</strong> {{ active }}
        </div>
      </div>
    `,
  }),
  args: {
    size: 'medium',
    distribution: 'start',
    vertical: false,
  },
};

export const Vertical: Story = {
  render: () => ({
    components: { WTabs },
    setup() {
      const active = ref('account');
      return { active };
    },
    template: `
      <WTabs
        v-model="active"
        vertical
        :tabs="[
          { id: 'account', label: 'Account' },
          { id: 'security', label: 'Security' },
          { id: 'notifications', label: 'Notifications' },
          { id: 'billing', label: 'Billing' },
        ]"
      >
        <template #account><p>Account settings and profile information.</p></template>
        <template #security><p>Password, two-factor authentication, and sessions.</p></template>
        <template #notifications><p>Email, push, and SMS notification preferences.</p></template>
        <template #billing><p>Payment methods and invoices.</p></template>
      </WTabs>
    `,
  }),
};

export const Distribution: Story = {
  render: () => ({
    components: { WTabs },
    setup() {
      const s = ref('a');
      const g = ref('a');
      const e = ref('a');
      const tabs = [
        { id: 'a', label: 'Tab A' },
        { id: 'b', label: 'Tab B' },
        { id: 'c', label: 'Tab C' },
      ];
      return { s, g, e, tabs };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <p style="margin-bottom: 0.5rem; font-size: 0.875rem; color: #666;">Start (default)</p>
          <WTabs v-model="s" :tabs="tabs" distribution="start">
            <template #a><p>Start distribution content</p></template>
            <template #b><p>Panel B</p></template>
            <template #c><p>Panel C</p></template>
          </WTabs>
        </div>
        <div>
          <p style="margin-bottom: 0.5rem; font-size: 0.875rem; color: #666;">Grow</p>
          <WTabs v-model="g" :tabs="tabs" distribution="grow">
            <template #a><p>Grow distribution content</p></template>
            <template #b><p>Panel B</p></template>
            <template #c><p>Panel C</p></template>
          </WTabs>
        </div>
        <div>
          <p style="margin-bottom: 0.5rem; font-size: 0.875rem; color: #666;">Equal</p>
          <WTabs v-model="e" :tabs="tabs" distribution="equal">
            <template #a><p>Equal distribution content</p></template>
            <template #b><p>Panel B</p></template>
            <template #c><p>Panel C</p></template>
          </WTabs>
        </div>
      </div>
    `,
  }),
};

export const WithDisabledTab: Story = {
  render: () => ({
    components: { WTabs },
    setup() {
      const active = ref('general');
      return { active };
    },
    template: `
      <WTabs
        v-model="active"
        :tabs="[
          { id: 'general', label: 'General' },
          { id: 'billing', label: 'Billing', disabled: true },
          { id: 'notifications', label: 'Notifications' },
        ]"
      >
        <template #general><p>General settings.</p></template>
        <template #billing><p>Billing info (disabled).</p></template>
        <template #notifications><p>Notification preferences.</p></template>
      </WTabs>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disabledTab = canvas.getByRole('tab', { name: 'Billing' });

    // Disabled tab should be disabled
    await expect(disabledTab).toBeDisabled();

    // Click disabled tab — should not become active
    await userEvent.click(disabledTab);
    await expect(disabledTab).toHaveAttribute('aria-selected', 'false');

    // First tab should still be active
    const generalTab = canvas.getByRole('tab', { name: 'General' });
    await expect(generalTab).toHaveAttribute('aria-selected', 'true');
  },
};

export const Sizes: Story = {
  render: () => ({
    components: { WTabs },
    setup() {
      const s = ref('a');
      const m = ref('a');
      const l = ref('a');
      const tabs = [
        { id: 'a', label: 'Tab A' },
        { id: 'b', label: 'Tab B' },
        { id: 'c', label: 'Tab C' },
      ];
      return { s, m, l, tabs };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <WTabs v-model="s" :tabs="tabs" size="small">
          <template #a><p>Small tabs content</p></template>
          <template #b><p>Panel B</p></template>
          <template #c><p>Panel C</p></template>
        </WTabs>
        <WTabs v-model="m" :tabs="tabs" size="medium">
          <template #a><p>Medium tabs content</p></template>
          <template #b><p>Panel B</p></template>
          <template #c><p>Panel C</p></template>
        </WTabs>
        <WTabs v-model="l" :tabs="tabs" size="large">
          <template #a><p>Large tabs content</p></template>
          <template #b><p>Panel B</p></template>
          <template #c><p>Panel C</p></template>
        </WTabs>
      </div>
    `,
  }),
};

export const AllStates: Story = {
  render: () => ({
    components: { WTabs },
    setup() {
      const h = ref('a');
      const v = ref('x');
      return { h, v };
    },
    template: `
      <div style="display: flex; flex-direction: column; gap: 2rem;">
        <div>
          <p style="margin-bottom: 0.5rem; font-size: 0.875rem; color: #666;">Horizontal with disabled</p>
          <WTabs v-model="h" :tabs="[
            { id: 'a', label: 'Active' },
            { id: 'b', label: 'Normal' },
            { id: 'c', label: 'Disabled', disabled: true },
          ]">
            <template #a><p>Active tab content</p></template>
            <template #b><p>Normal tab content</p></template>
            <template #c><p>Disabled tab content</p></template>
          </WTabs>
        </div>
        <div>
          <p style="margin-bottom: 0.5rem; font-size: 0.875rem; color: #666;">Vertical</p>
          <WTabs v-model="v" vertical :tabs="[
            { id: 'x', label: 'Section X' },
            { id: 'y', label: 'Section Y' },
            { id: 'z', label: 'Section Z' },
          ]">
            <template #x><p>Section X content</p></template>
            <template #y><p>Section Y content</p></template>
            <template #z><p>Section Z content</p></template>
          </WTabs>
        </div>
      </div>
    `,
  }),
};
