import figma, { html } from '@figma/code-connect/html';

/**
 * TODO: Replace the URL below with the link to the Banner master component
 * in your Figma library. Right-click the component → "Copy link".
 */
figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      dismissible: figma.boolean('Dismissible'),
      showIcon: figma.boolean('Show Icon'),
      variant: figma.enum('Variant', {
        Info: 'info',
        Success: 'success',
        Warning: 'warning',
        Error: 'error',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WBanner } from '@takuhii/bricks-core';
        </script>

        <WBanner
          variant="${props.variant}"
          :dismissible="${props.dismissible}"
          :show-icon="${props.showIcon}"
        >
          Banner message content
        </WBanner>`,
  }
);
