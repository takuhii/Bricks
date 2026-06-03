import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      }),
      distribution: figma.enum('Distribution', {
        Start: 'start',
        Fill: 'fill',
        Center: 'center',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WTabs } from '@takuhii/bricks-core';

          const tabs = [
            { id: 'details', label: 'Product Details' },
            { id: 'specs', label: 'Specifications' },
            { id: 'reviews', label: 'Reviews (42)' },
          ];
        </script>

        <WTabs
          v-model="activeTab"
          :items="tabs"
          size="${props.size}"
          distribution="${props.distribution}"
        />`,
  }
);
