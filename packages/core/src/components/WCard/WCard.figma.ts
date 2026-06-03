import figma, { html } from '@figma/code-connect/html';

/**
 * TODO: Replace the URL below with the link to the Card master component
 * in your Figma library. Right-click the component → "Copy link".
 */
figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      interactive: figma.boolean('Interactive'),
      variant: figma.enum('Variant', {
        Elevated: 'elevated',
        Outlined: 'outlined',
        Filled: 'filled',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WCard } from '@takuhii/bricks-core';
        </script>

        <WCard variant="${props.variant}" :interactive="${props.interactive}">
          <template #media>
            <!-- Image or video content -->
          </template>

          <template #header>
            <!-- Card title -->
          </template>

          <!-- Card body content -->

          <template #actions>
            <!-- Action buttons -->
          </template>
        </WCard>`,
  }
);
