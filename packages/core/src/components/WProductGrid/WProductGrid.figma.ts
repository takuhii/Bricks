import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      title: figma.string('Title'),
      variant: figma.enum('Variant', {
        Default: 'default',
        Compact: 'compact',
        Comfortable: 'comfortable',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WProductGrid, WProductCard } from '@takuhii/bricks-core';

          const products = ref([]);
          const loading = ref(true);
        </script>

        <WProductGrid
          title="${props.title}"
          variant="${props.variant}"
          :loading="loading"
          :empty="!loading && products.length === 0"
        >
          <WProductCard
            v-for="product in products"
            :key="product.id"
            v-bind="product"
          />
        </WProductGrid>`,
  }
);
