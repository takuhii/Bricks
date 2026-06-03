import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      title: figma.string('Title'),
      expanded: figma.boolean('Expanded'),
    },
    example: (props) =>
      html`<script setup>
          import { WAccordion } from '@takuhii/bricks-core';
        </script>

        <WAccordion title="${props.title}" :expanded="${props.expanded}">
          <p>Accordion content goes here.</p>
        </WAccordion>`,
  }
);
