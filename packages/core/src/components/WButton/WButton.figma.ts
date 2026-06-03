import figma, { html } from '@figma/code-connect/html';

/**
 * TODO: Replace the URL below with the link to the Button master component
 * in your Figma library. Right-click the component → "Copy link".
 */
figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      label: figma.string('Label'),
      disabled: figma.boolean('Disabled'),
      loading: figma.boolean('Loading'),
      variant: figma.enum('Variant', {
        Primary: 'primary',
        Secondary: 'secondary',
        Outline: 'outline',
        Ghost: 'ghost',
        Danger: 'danger',
      }),
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WButton } from '@takuhii/bricks-core';
        </script>

        <WButton
          variant="${props.variant}"
          size="${props.size}"
          :disabled="${props.disabled}"
          :loading="${props.loading}"
        >
          ${props.label}
        </WButton>`,
  }
);
