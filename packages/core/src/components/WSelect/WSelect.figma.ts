import figma, { html } from '@figma/code-connect/html';

figma.connect(
  'https://www.figma.com/design/REPLACE_WITH_FILE_ID?node-id=REPLACE_WITH_NODE_ID',
  {
    props: {
      label: figma.string('Label'),
      placeholder: figma.string('Placeholder'),
      disabled: figma.boolean('Disabled'),
      size: figma.enum('Size', {
        Small: 'small',
        Medium: 'medium',
        Large: 'large',
      }),
      state: figma.enum('State', {
        Default: 'default',
        Invalid: 'invalid',
        Success: 'success',
      }),
    },
    example: (props) =>
      html`<script setup>
          import { WSelect } from '@takuhii/bricks-core';

          const options = [
            { value: 'relevance', label: 'Relevance' },
            { value: 'price-asc', label: 'Price: Low to High' },
            { value: 'price-desc', label: 'Price: High to Low' },
          ];
        </script>

        <WSelect
          v-model="selected"
          label="${props.label}"
          placeholder="${props.placeholder}"
          :options="options"
          size="${props.size}"
          state="${props.state}"
          :disabled="${props.disabled}"
        />`,
  }
);
