import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      title: figma.string('Title'),
      price: figma.string('Price'),
      badge: figma.string('Badge'),
      inStock: figma.boolean('In Stock'),
      showQuantity: figma.boolean('Show Quantity'),
      variant: figma.enum('Variant', {
        Default: 'default',
        Compact: 'compact',
        Horizontal: 'horizontal',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WProductCard } from '@takuhii/bricks-core';
        </script>

        <WProductCard
          image="/product.jpg"
          title="${props.title}"
          :price="${props.price}"
          variant="${props.variant}"
          badge="${props.badge}"
          :in-stock="${props.inStock}"
          :show-quantity="${props.showQuantity}"
          href="/product/123"
          @addToBasket="handleAdd"
        />`,
  }
);
