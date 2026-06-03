import { ref } from 'vue';
import WModal from './WModal.vue';
import WButton from '../WButton/WButton.vue';
import WFormActions from '../WFormActions/WFormActions.vue';
import WInput from '../WInput/WInput.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WModal> = {
  title: 'Components/Modal',
  component: WModal,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Centered overlay dialog component for displaying content that requires user attention or interaction.

**Features:**
- Four size options (small, medium, large, full)
- Optional header with title and close button
- Footer slot for actions
- Overlay with click-to-close
- Keyboard navigation (Escape to close)
- Smooth animations and transitions
- Portal-based rendering
- Focus management

**When to use:**
- Confirmations and alerts
- Forms that need focus
- Image galleries or media viewers
- Settings and configuration dialogs
- Any content requiring immediate attention

**Accessibility:**
- Focus trapping within modal
- Escape key handling
- Proper ARIA attributes
- Screen reader announcements

**Interaction:**
- Click overlay to close (configurable)
- Escape key to close (configurable)
- Close button in header
- Programmatic control via v-model
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['small', 'medium', 'large', 'full'],
    },
    open: {
      control: 'boolean',
    },
    showHeader: {
      control: 'boolean',
    },
    showCloseButton: {
      control: 'boolean',
    },
    closeOnOverlayClick: {
      control: 'boolean',
    },
    closeOnEscape: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof WModal>;

export const Default: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Modal</WButton>
        
        <WModal 
          v-model:open="isOpen"
          title="Default Modal"
        >
          <p>This is the modal content. You can put any content here.</p>
          <p>The modal will close when you click the X button, press Escape, or click the overlay.</p>
        </WModal>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const smallOpen = ref(false);
      const mediumOpen = ref(false);
      const largeOpen = ref(false);
      const fullOpen = ref(false);
      return { smallOpen, mediumOpen, largeOpen, fullOpen };
    },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <WButton @click="smallOpen = true">Small Modal</WButton>
        <WButton @click="mediumOpen = true">Medium Modal</WButton>
        <WButton @click="largeOpen = true">Large Modal</WButton>
        <WButton @click="fullOpen = true">Full Screen</WButton>
        
        <WModal v-model:open="smallOpen" size="small" title="Small Modal">
          <p>This is a small modal (400px max width).</p>
        </WModal>
        
        <WModal v-model:open="mediumOpen" size="medium" title="Medium Modal">
          <p>This is a medium modal (600px max width).</p>
        </WModal>
        
        <WModal v-model:open="largeOpen" size="large" title="Large Modal">
          <p>This is a large modal (800px max width).</p>
        </WModal>
        
        <WModal v-model:open="fullOpen" size="full" title="Full Screen Modal">
          <p>This modal takes up most of the screen (95% width and height).</p>
        </WModal>
      </div>
    `,
  }),
};

export const WithForm: Story = {
  render: () => ({
    components: { WModal, WButton, WInput, WFormActions },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Form Modal</WButton>
        
        <WModal v-model:open="isOpen" title="Contact Form" size="medium">
          <div style="display: flex; flex-direction: column; gap: 1rem;">
            <WInput label="Name" placeholder="Enter your name" />
            <WInput label="Email" type="email" placeholder="Enter your email" />
            <WInput label="Subject" placeholder="Enter subject" />
            
            <label>
              <span style="display: block; margin-bottom: 0.5rem; font-weight: 600;">Message</span>
              <textarea 
                style="width: 100%; min-height: 120px; padding: 0.75rem; border: 1px solid #e5e7eb; border-radius: 6px;"
                placeholder="Enter your message"
              ></textarea>
            </label>
          </div>
          
          <template #footer>
            <WFormActions alignment="space-between">
              <WButton variant="secondary" @click="isOpen = false">Cancel</WButton>
              <WButton variant="primary">Send Message</WButton>
            </WFormActions>
          </template>
        </WModal>
      </div>
    `,
  }),
};

export const CustomHeader: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Custom Header</WButton>
        
        <WModal v-model:open="isOpen">
          <template #header>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 1.25rem;">🎨</span>
              <span style="font-weight: 600; font-size: 1.125rem;">Custom Header</span>
            </div>
          </template>
          
          <p>This modal has a custom header with an icon and styled text.</p>
          <p>You can put any content in the header slot.</p>
        </WModal>
      </div>
    `,
  }),
};

export const NoHeader: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open No Header</WButton>
        
        <WModal v-model:open="isOpen" :show-header="false">
          <div style="padding: 1rem 0;">
            <h3 style="margin: 0 0 1rem 0;">Content Without Header</h3>
            <p>This modal has no header section, giving more space for content.</p>
            <p>You can still close it by pressing Escape or clicking the overlay.</p>
          </div>
        </WModal>
      </div>
    `,
  }),
};

export const PreventClose: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Persistent Modal</WButton>
        
        <WModal 
          v-model:open="isOpen" 
          title="Persistent Modal"
          :close-on-overlay-click="false"
          :close-on-escape="false"
          :show-close-button="false"
        >
          <p>This modal can only be closed programmatically.</p>
          <p>Overlay clicks and Escape key are disabled.</p>
          
          <div style="margin-top: 2rem;">
            <WButton @click="isOpen = false">Close Modal</WButton>
          </div>
        </WModal>
      </div>
    `,
  }),
};

export const LongContent: Story = {
  render: () => ({
    components: { WModal, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Long Content</WButton>
        
        <WModal v-model:open="isOpen" title="Long Content Modal" size="medium">
          <div>
            <p>This modal demonstrates scrollable content when the content exceeds the modal height.</p>
            ${Array.from({ length: 20 }, (_, i) => `<p>Paragraph ${i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>`).join('')}
          </div>
          
          <template #footer>
            <WFormActions alignment="right">
              <WButton variant="primary" @click="isOpen = false">Close</WButton>
            </WFormActions>
          </template>
        </WModal>
      </div>
    `,
  }),
};
