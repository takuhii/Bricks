import figma, { html } from '@figma/code-connect/html';

/**
 * TODO: Replace the URL below with the link to the Modal master component
 * in your Figma library. Right-click the component → "Copy link".
 */
figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      title: figma.string('Title'),
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
        Full: 'full',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { ref } from 'vue';
          import { WModal } from '@takuhii/bricks-core';

          const isOpen = ref(false);
        </script>

        <WModal
          v-model:open="isOpen"
          title="${props.title}"
          size="${props.size}"
        >
          <!-- Modal content -->

          <template #footer>
            <WButton variant="secondary" @click="isOpen = false"
              >Cancel</WButton
            >
            <WButton variant="primary">Confirm</WButton>
          </template>
        </WModal>`,
  }
);
