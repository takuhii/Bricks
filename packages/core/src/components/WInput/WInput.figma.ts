import figma, { html } from '@figma/code-connect/html';

/**
 * TODO: Replace the URL below with the link to the Input master component
 * in your Figma library. Right-click the component → "Copy link".
 */
figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      label: figma.string('Label'),
      placeholder: figma.string('Placeholder'),
      disabled: figma.boolean('Disabled'),
      required: figma.boolean('Required'),
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      }),
      state: figma.enum('State', {
        Default: 'default',
        Valid: 'valid',
        Invalid: 'invalid',
      }),
      type: figma.enum('Type', {
        Text: 'text',
        Email: 'email',
        Password: 'password',
        Tel: 'tel',
        Number: 'number',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { ref } from 'vue';
          import { WInput } from '@takuhii/bricks-core';

          const value = ref('');
        </script>

        <WInput
          v-model="value"
          label="${props.label}"
          placeholder="${props.placeholder}"
          type="${props.type}"
          size="${props.size}"
          state="${props.state}"
          :disabled="${props.disabled}"
          :required="${props.required}"
        />`,
  }
);
