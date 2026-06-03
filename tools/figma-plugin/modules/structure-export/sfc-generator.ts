/**
 * Vue SFC Generator
 *
 * Converts an exported Figma component structure into a ready-to-use
 * Vue Single File Component scaffold. Follows Bricks conventions:
 * - <template> → <script setup> → (no scoped style, uses global styleguide)
 * - Props via defineProps<Interface>()
 * - Emits via defineEmits<{}>()
 * - BEM class naming with component prefix
 * - Bricks token references in comments
 */

import { toKebabCase, toSpacingToken, toRadiusToken } from './utils';
import type { ExportedStructure, NodeStructure, PropertyDefinition } from './types';

export interface SFCGeneratorOptions {
  /** Component name without W prefix (e.g. "SortDropdown") */
  componentName: string;
}

/**
 * Generate a Vue SFC from an exported structure.
 */
export function generateSFC(
  structure: ExportedStructure,
  options: SFCGeneratorOptions
): string {
  const name = options.componentName;
  const pascalName = `W${name}`;
  const kebabName = toKebabCase(name);
  const cssClass = kebabName;

  // Extract props from component property definitions
  const { propsInterface, propsDefaults, emits } = extractPropsAndEmits(
    structure.properties,
    name
  );

  // Extract imports needed (child components referenced in the tree)
  const childComponents = collectChildComponents(structure);

  // Generate template from the first variant's root
  const defaultVariant = structure.variants[0];
  const template = defaultVariant
    ? generateTemplate(defaultVariant.root, cssClass, 2)
    : `    <div class="${cssClass}"></div>`;

  // Build the SFC
  const sections: string[] = [];

  // Template
  sections.push(`<template>`);
  sections.push(template);
  sections.push(`</template>`);
  sections.push('');

  // Script
  sections.push(`<script lang="ts" setup>`);

  // Imports
  if (childComponents.length > 0) {
    for (const comp of childComponents) {
      sections.push(`import ${comp} from '../${comp}/${comp}.vue';`);
    }
    sections.push('');
  }

  // Variant type
  const variantValues = extractVariantValues(structure.properties);
  if (variantValues.length > 0) {
    const variantType = `${name}Variant`;
    sections.push(
      `export type ${variantType} = ${variantValues.map((v) => `'${v}'`).join(' | ')};`
    );
    sections.push('');
  }

  // Props interface
  sections.push(`export interface ${name}Props {`);
  for (const line of propsInterface) {
    sections.push(`  ${line}`);
  }
  sections.push(`}`);
  sections.push('');

  // defineProps
  sections.push(`withDefaults(defineProps<${name}Props>(), {`);
  for (const line of propsDefaults) {
    sections.push(`  ${line}`);
  }
  sections.push(`});`);

  // defineEmits
  if (emits.length > 0) {
    sections.push('');
    sections.push(`defineEmits<{`);
    for (const emit of emits) {
      sections.push(`  ${emit}`);
    }
    sections.push(`}>();`);
  }

  sections.push(`</script>`);

  return sections.join('\n');
}

// ---------------------------------------------------------------------------
// Props & Emits extraction
// ---------------------------------------------------------------------------

function extractPropsAndEmits(
  properties: Record<string, PropertyDefinition>,
  componentName: string
): {
  propsInterface: string[];
  propsDefaults: string[];
  emits: string[];
} {
  const propsInterface: string[] = [];
  const propsDefaults: string[] = [];
  const emits: string[] = [];

  for (const [key, def] of Object.entries(properties)) {
    const propName = toCamelCase(key.split('#')[0].trim());

    switch (def.type) {
      case 'VARIANT': {
        const values = def.values ?? [];
        if (values.length > 0) {
          const typeName = `${componentName}Variant`;
          propsInterface.push(`/** Visual variant */`);
          propsInterface.push(`${propName}?: ${typeName};`);
          propsDefaults.push(`${propName}: '${def.defaultValue ?? values[0]}',`);
        }
        break;
      }
      case 'BOOLEAN':
        propsInterface.push(`/** ${key} */`);
        propsInterface.push(`${propName}?: boolean;`);
        propsDefaults.push(`${propName}: ${def.defaultValue ?? false},`);
        break;
      case 'TEXT':
        propsInterface.push(`/** ${key} */`);
        propsInterface.push(`${propName}?: string;`);
        if (def.defaultValue) {
          propsDefaults.push(`${propName}: '${def.defaultValue}',`);
        } else {
          propsDefaults.push(`${propName}: undefined,`);
        }
        break;
      case 'INSTANCE_SWAP':
        // Instance swaps typically become slots or component props
        propsInterface.push(`// TODO: ${key} — instance swap (consider making this a slot)`);
        break;
      case 'EXPOSED_INSTANCE':
        // Exposed instances become slots
        propsInterface.push(`// TODO: ${key} — exposed instance (use a named slot)`);
        break;
    }
  }

  return { propsInterface, propsDefaults, emits };
}

function extractVariantValues(properties: Record<string, PropertyDefinition>): string[] {
  for (const def of Object.values(properties)) {
    if (def.type === 'VARIANT' && def.values) {
      return def.values.map((v) => toKebabCase(v));
    }
  }
  return [];
}

// ---------------------------------------------------------------------------
// Template generation
// ---------------------------------------------------------------------------

function generateTemplate(
  node: NodeStructure,
  rootClass: string,
  indent: number
): string {
  const pad = ' '.repeat(indent);

  if (!node) return `${pad}<div class="${rootClass}"></div>`;

  // Root node — use the component's BEM class
  if (node.type === 'COMPONENT' || node.type === 'FRAME') {
    const children = node.children ?? [];
    if (children.length === 0) {
      return `${pad}<div class="${rootClass}"></div>`;
    }

    const lines: string[] = [];
    lines.push(`${pad}<div class="${rootClass}" :class="[\`${rootClass}--\${variant}\`]">`);

    for (const child of children) {
      lines.push(generateChildTemplate(child, rootClass, indent + 2));
    }

    lines.push(`${pad}</div>`);
    return lines.join('\n');
  }

  return `${pad}<div class="${rootClass}"></div>`;
}

function generateChildTemplate(
  node: NodeStructure,
  parentClass: string,
  indent: number
): string {
  const pad = ' '.repeat(indent);

  if (!node) return '';

  // Component instance → use the Vue component
  if (node.isComponentInstance && node.componentName) {
    const vueName = figmaNameToVueName(node.componentName);
    const comment = node.comment ? ` <!-- ${node.comment} -->` : '';

    if (node.iconName) {
      return `${pad}<${vueName} icon="${node.iconName}" />${comment}`;
    }

    return `${pad}<${vueName} />${comment}`;
  }

  // Slot node
  if (node.isSlot) {
    return `${pad}<slot name="${toKebabCase(node.name)}" />`;
  }

  // Inlined component — treat as structural
  if (node.inlined) {
    const elementClass = `${parentClass}__${toKebabCase(node.name)}`;
    const comment = node.comment ? `${pad}<!-- ${node.comment} -->\n` : '';
    const children = node.children ?? [];

    if (children.length === 0) {
      return `${comment}${pad}<div class="${elementClass}"></div>`;
    }

    const lines: string[] = [];
    if (comment) lines.push(comment.trimEnd());
    lines.push(`${pad}<div class="${elementClass}">`);
    for (const child of children) {
      lines.push(generateChildTemplate(child, parentClass, indent + 2));
    }
    lines.push(`${pad}</div>`);
    return lines.join('\n');
  }

  // Conditional visibility
  const vIf = node.conditionalVisibility
    ? ` v-if="${toCamelCase(node.conditionalVisibility)}"`
    : '';

  // TEXT node → render as text content
  if (node.type === 'TEXT') {
    const elementClass = `${parentClass}__${toKebabCase(node.name)}`;
    return `${pad}<span${vIf} class="${elementClass}">{{ ${toCamelCase(node.name)} }}</span>`;
  }

  // Regular FRAME → structural div with BEM element class
  const children = node.children ?? [];
  const elementClass = `${parentClass}__${toKebabCase(node.name)}`;

  // Add layout comment if present
  const layoutComment = node.styles?.layout
    ? ` <!-- flex-${node.styles.layout.flexDirection ?? 'row'} gap:${node.styles.layout.gap ? toSpacingToken(node.styles.layout.gap) : '0'} -->`
    : '';

  if (children.length === 0) {
    return `${pad}<div${vIf} class="${elementClass}"></div>${layoutComment}`;
  }

  const lines: string[] = [];
  lines.push(`${pad}<div${vIf} class="${elementClass}">${layoutComment}`);
  for (const child of children) {
    lines.push(generateChildTemplate(child, parentClass, indent + 2));
  }
  lines.push(`${pad}</div>`);
  return lines.join('\n');
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function collectChildComponents(structure: ExportedStructure): string[] {
  const components = new Set<string>();

  function walk(node: NodeStructure | undefined) {
    if (!node) return;
    if (node.isComponentInstance && node.componentName) {
      const vueName = figmaNameToVueName(node.componentName);
      if (vueName.startsWith('W')) {
        components.add(vueName);
      }
    }
    if (node.children) {
      for (const child of node.children) {
        walk(child);
      }
    }
  }

  for (const variant of structure.variants) {
    walk(variant.root);
  }

  return Array.from(components).sort();
}

function figmaNameToVueName(figmaName: string): string {
  // Remove spaces, keep PascalCase, add W prefix
  const pascal = figmaName
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .split(' ')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
  return pascal.startsWith('W') ? pascal : `W${pascal}`;
}

function toCamelCase(str: string): string {
  return str
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase())
    .replace(/^[A-Z]/, (c) => c.toLowerCase());
}
