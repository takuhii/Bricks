import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {},
    example: () =>
      html`<script setup>
          import { WFooter } from '@takuhii/bricks-core';

          const columns = [
            {
              title: 'Help & Support',
              links: [
                { label: 'Contact us', href: '/contact' },
                { label: 'FAQs', href: '/faqs' },
              ],
            },
            {
              title: 'About Bricks',
              links: [
                { label: 'Our story', href: '/about' },
                { label: 'Careers', href: '/careers' },
              ],
            },
          ];
        </script>

        <WFooter :columns="columns" copyright="© 2026 Bricks." />`,
  }
);
