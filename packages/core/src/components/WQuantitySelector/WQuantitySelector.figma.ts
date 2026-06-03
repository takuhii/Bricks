import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {},
    example: () =>
      html`<script setup>
          import { WQuantitySelector } from '@takuhii/bricks-core';
        </script>

        <WQuantitySelector />`,
  }
);
