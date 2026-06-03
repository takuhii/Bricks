import { ref } from 'vue';
import WDrawer from './WDrawer.vue';
import WButton from '../WButton/WButton.vue';
import WFormActions from '../WFormActions/WFormActions.vue';
import WInput from '../WInput/WInput.vue';
import type { Meta, StoryObj } from '@storybook/vue3-vite';

const meta: Meta<typeof WDrawer> = {
  title: 'Components/Drawer',
  component: WDrawer,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Slide-out panel component that appears from any screen edge for secondary content and actions.

**Features:**
- Four placement options (left, right, top, bottom)
- Multiple sizes (small, medium, large, full)
- Optional header with title and close button
- Footer slot for actions
- Overlay with click-to-close
- Keyboard navigation (Escape to close)
- Smooth animations and transitions
- Portal-based rendering

**When to use:**
- Navigation menus
- Form panels
- Settings and configuration
- Additional content that doesn't fit in main view
- Mobile-friendly side panels

**Accessibility:**
- Focus trapping within drawer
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
    placement: {
      control: 'select',
      options: ['left', 'right', 'top', 'bottom'],
    },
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
type Story = StoryObj<typeof WDrawer>;

export const Default: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Drawer</WButton>
        
        <WDrawer 
          v-model:open="isOpen"
          title="Default Drawer"
        >
          <p>This is the drawer content. You can put any content here.</p>
          <p>The drawer will close when you click the X button, press Escape, or click the overlay.</p>
        </WDrawer>
      </div>
    `,
  }),
};

export const Placements: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const leftOpen = ref(false);
      const rightOpen = ref(false);
      const topOpen = ref(false);
      const bottomOpen = ref(false);
      return { leftOpen, rightOpen, topOpen, bottomOpen };
    },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <WButton @click="leftOpen = true">Left Drawer</WButton>
        <WButton @click="rightOpen = true">Right Drawer</WButton>
        <WButton @click="topOpen = true">Top Drawer</WButton>
        <WButton @click="bottomOpen = true">Bottom Drawer</WButton>
        
        <WDrawer v-model:open="leftOpen" placement="left" title="Left Drawer">
          <p>This drawer slides in from the left side.</p>
        </WDrawer>
        
        <WDrawer v-model:open="rightOpen" placement="right" title="Right Drawer">
          <p>This drawer slides in from the right side.</p>
        </WDrawer>
        
        <WDrawer v-model:open="topOpen" placement="top" title="Top Drawer">
          <p>This drawer slides in from the top.</p>
        </WDrawer>
        
        <WDrawer v-model:open="bottomOpen" placement="bottom" title="Bottom Drawer">
          <p>This drawer slides in from the bottom.</p>
        </WDrawer>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const smallOpen = ref(false);
      const mediumOpen = ref(false);
      const largeOpen = ref(false);
      const fullOpen = ref(false);
      return { smallOpen, mediumOpen, largeOpen, fullOpen };
    },
    template: `
      <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
        <WButton @click="smallOpen = true">Small (320px)</WButton>
        <WButton @click="mediumOpen = true">Medium (480px)</WButton>
        <WButton @click="largeOpen = true">Large (640px)</WButton>
        <WButton @click="fullOpen = true">Full Width</WButton>
        
        <WDrawer v-model:open="smallOpen" size="small" title="Small Drawer">
          <p>This is a small drawer (320px wide).</p>
        </WDrawer>
        
        <WDrawer v-model:open="mediumOpen" size="medium" title="Medium Drawer">
          <p>This is a medium drawer (480px wide).</p>
        </WDrawer>
        
        <WDrawer v-model:open="largeOpen" size="large" title="Large Drawer">
          <p>This is a large drawer (640px wide).</p>
        </WDrawer>
        
        <WDrawer v-model:open="fullOpen" size="full" title="Full Width Drawer">
          <p>This drawer takes up the full width of the screen.</p>
        </WDrawer>
      </div>
    `,
  }),
};

export const WithForm: Story = {
  render: () => ({
    components: { WDrawer, WButton, WInput, WFormActions },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Form Drawer</WButton>
        
        <WDrawer v-model:open="isOpen" title="Contact Form" size="medium">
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
        </WDrawer>
      </div>
    `,
  }),
};

export const CustomHeader: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Custom Header</WButton>
        
        <WDrawer v-model:open="isOpen">
          <template #header>
            <div style="display: flex; align-items: center; gap: 0.5rem;">
              <span style="font-size: 1.25rem;">🎨</span>
              <span style="font-weight: 600; font-size: 1.125rem;">Custom Header</span>
            </div>
          </template>
          
          <p>This drawer has a custom header with an icon and styled text.</p>
          <p>You can put any content in the header slot.</p>
        </WDrawer>
      </div>
    `,
  }),
};

export const NoHeader: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open No Header</WButton>
        
        <WDrawer v-model:open="isOpen" :show-header="false">
          <div style="padding: 1rem 0;">
            <h3 style="margin: 0 0 1rem 0;">Content Without Header</h3>
            <p>This drawer has no header section, giving more space for content.</p>
            <p>You can still close it by pressing Escape or clicking the overlay.</p>
          </div>
        </WDrawer>
      </div>
    `,
  }),
};

export const PreventClose: Story = {
  render: () => ({
    components: { WDrawer, WButton },
    setup() {
      const isOpen = ref(false);
      return { isOpen };
    },
    template: `
      <div>
        <WButton @click="isOpen = true">Open Persistent Drawer</WButton>
        
        <WDrawer 
          v-model:open="isOpen" 
          title="Persistent Drawer"
          :close-on-overlay-click="false"
          :close-on-escape="false"
          :show-close-button="false"
        >
          <p>This drawer can only be closed programmatically.</p>
          <p>Overlay clicks and Escape key are disabled.</p>
          
          <div style="margin-top: 2rem;">
            <WButton @click="isOpen = false">Close Drawer</WButton>
          </div>
        </WDrawer>
      </div>
    `,
  }),
};
