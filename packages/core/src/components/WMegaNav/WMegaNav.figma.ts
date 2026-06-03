import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {},
    example: () =>
      html`<script setup>
          import { WMegaNav } from '@takuhii/bricks-core';

          const items = [
            {
              label: 'Kitchens',
              groups: [
                {
                  title: 'By Style',
                  links: [
                    { label: 'Modern', href: '/kitchens/modern' },
                    { label: 'Traditional', href: '/kitchens/traditional' },
                  ],
                },
              ],
            },
          ];
        </script>

        <WMegaNav :items="items" />`,
  }
);
