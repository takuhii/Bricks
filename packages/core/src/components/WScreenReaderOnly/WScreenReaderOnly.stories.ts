import { ref } from 'vue';
import WScreenReaderOnly from './WScreenReaderOnly.vue';
import WButton from '../WButton/WButton.vue';
import WInput from '../WInput/WInput.vue';
import WLink from '../WLink/WLink.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

/**
 * ## WScreenReaderOnly
 *
 * Hides content visually while keeping it accessible to screen readers.
 * Uses a `<span>` so it can be nested inside paragraphs and inline elements.
 */
const meta: Meta<typeof WScreenReaderOnly> = {
  title: 'Components/ScreenReaderOnly',
  component: WScreenReaderOnly,
  tags: ['autodocs'],
  argTypes: {
    id: { control: 'text', description: 'Element ID' },
  },
};

export default meta;
type Story = StoryObj<typeof WScreenReaderOnly>;

export const Default: Story = {
  render: () => ({
    components: { WScreenReaderOnly, WInput },
    template: `
      <div style="max-width: 400px;">
        <WInput label="Email address" type="email" placeholder="you@example.com">
        </WInput>
        <WScreenReaderOnly>Required field — please enter a valid email address</WScreenReaderOnly>
        <p style="margin-top: 1rem; padding: 0.75rem; background: #f5f6f7; border-radius: 4px; font-size: 0.875rem; color: #6b7280;">
          The text "Required field — please enter a valid email address" is visually hidden above but announced by screen readers.
        </p>
      </div>
    `,
  }),
};

export const NavigationHints: Story = {
  render: () => ({
    components: { WScreenReaderOnly, WLink },
    template: `
      <div>
        <nav>
          <ul style="display: flex; gap: 1.5rem; list-style: none; padding: 0; margin: 0;">
            <li>
              <WLink href="#home">
                Home
                <WScreenReaderOnly>(Current page)</WScreenReaderOnly>
              </WLink>
            </li>
            <li>
              <WLink href="#about">
                About
                <WScreenReaderOnly>(Opens in new tab)</WScreenReaderOnly>
              </WLink>
            </li>
            <li>
              <WLink href="#contact">
                Contact
                <WScreenReaderOnly>(External link)</WScreenReaderOnly>
              </WLink>
            </li>
          </ul>
        </nav>
        <p style="margin-top: 1rem; padding: 0.75rem; background: #f5f6f7; border-radius: 4px; font-size: 0.875rem; color: #6b7280;">
          Each link has hidden context like "(Current page)" that screen readers announce.
        </p>
      </div>
    `,
  }),
};

export const LiveRegion: Story = {
  render: () => ({
    components: { WScreenReaderOnly, WButton },
    setup() {
      const count = ref(0);
      return { count };
    },
    template: `
      <div>
        <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
          <WButton size="small" @click="count++">Increment</WButton>
          <span style="font-size: 1.25rem; font-weight: 600;">{{ count }}</span>
        </div>
        <WScreenReaderOnly aria-live="polite">Counter updated to {{ count }}</WScreenReaderOnly>
        <p style="padding: 0.75rem; background: #f5f6f7; border-radius: 4px; font-size: 0.875rem; color: #6b7280;">
          A hidden live region announces the updated count to screen readers on each click.
        </p>
      </div>
    `,
  }),
};

export const FormInstructions: Story = {
  render: () => ({
    components: { WScreenReaderOnly, WInput, WButton },
    template: `
      <div style="max-width: 400px; display: flex; flex-direction: column; gap: 1rem;">
        <div>
          <WInput label="Password" type="password" required />
          <WScreenReaderOnly>Must be at least 8 characters with one number</WScreenReaderOnly>
        </div>
        <div>
          <WInput label="Phone" type="tel" placeholder="(123) 456-7890" />
          <WScreenReaderOnly>Optional — format: (123) 456-7890</WScreenReaderOnly>
        </div>
        <WButton variant="primary" size="medium">Submit</WButton>
        <p style="padding: 0.75rem; background: #f5f6f7; border-radius: 4px; font-size: 0.875rem; color: #6b7280;">
          Each field has hidden instructions only announced by screen readers.
        </p>
      </div>
    `,
  }),
};
