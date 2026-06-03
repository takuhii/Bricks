import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {},
    example: () =>
      html`<script setup>
          import { WHeader } from '@takuhii/bricks-core';

          const navItems = [
            { label: 'Kitchens', href: '/kitchens' },
            { label: 'Bathrooms', href: '/bathrooms' },
            { label: 'Paint', href: '/paint' },
          ];
          const actions = [
            { icon: 'mdi:account', label: 'Account', href: '/account' },
            { icon: 'mdi:cart', label: 'Basket', href: '/basket' },
          ];
        </script>

        <WHeader
          :nav-items="navItems"
          :actions="actions"
          @search="handleSearch"
        />`,
  }
);
