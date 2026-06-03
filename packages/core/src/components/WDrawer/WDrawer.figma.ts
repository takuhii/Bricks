import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      title: figma.string('Title'),
      placement: figma.enum('Placement', {
        Left: 'left',
        Right: 'right',
        Top: 'top',
        Bottom: 'bottom',
      }),
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
        Full: 'full',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WDrawer } from '@takuhii/bricks-core';

          const open = ref(false);
        </script>

        <WDrawer
          v-model="open"
          title="${props.title}"
          placement="${props.placement}"
          size="${props.size}"
        >
          <p>Drawer content</p>
        </WDrawer>`,
  }
);
