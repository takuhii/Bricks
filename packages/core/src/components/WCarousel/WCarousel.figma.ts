import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      perView: figma.enum('Per View', {
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WCarousel, WProductCard } from '@takuhii/bricks-core';
        </script>

        <WCarousel :per-view="${props.perView}">
          <WProductCard
            v-for="product in products"
            :key="product.id"
            v-bind="product"
          />
        </WCarousel>`,
  }
);
