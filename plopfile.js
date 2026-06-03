import fs from 'node:fs';
import path from 'node:path';

export default function plopfile(plop) {
  // ─── Helpers ───────────────────────────────────────────────────────────────

  /**
   * Convert a hex colour to an "r, g, b" string for rgba() usage.
   */
  plop.setHelper('hexToRgb', (hex) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  });

  /**
   * Darken a hex colour by a percentage.
   */
  function darken(hex, percent) {
    const h = hex.replace('#', '');
    const r = Math.max(0, Math.round(parseInt(h.substring(0, 2), 16) * (1 - percent / 100)));
    const g = Math.max(0, Math.round(parseInt(h.substring(2, 4), 16) * (1 - percent / 100)));
    const b = Math.max(0, Math.round(parseInt(h.substring(4, 6), 16) * (1 - percent / 100)));
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  /**
   * Lighten a hex colour by a percentage.
   */
  function lighten(hex, percent) {
    const h = hex.replace('#', '');
    const r = Math.min(255, Math.round(parseInt(h.substring(0, 2), 16) + (255 - parseInt(h.substring(0, 2), 16)) * (percent / 100)));
    const g = Math.min(255, Math.round(parseInt(h.substring(2, 4), 16) + (255 - parseInt(h.substring(2, 4), 16)) * (percent / 100)));
    const b = Math.min(255, Math.round(parseInt(h.substring(4, 6), 16) + (255 - parseInt(h.substring(4, 6), 16)) * (percent / 100)));
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  function hexToRgbString(hex) {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return `${r}, ${g}, ${b}`;
  }

  // ─── Custom Actions ────────────────────────────────────────────────────────

  plop.setActionType('registerComponent', (answers) => {
    const name = plop.getHelper('pascalCase')(answers.name);
    const componentName = `W${name}`;
    const indexPath = 'packages/core/src/index.ts';
    let content = fs.readFileSync(indexPath, 'utf8');

    const importLine = `import ${componentName} from './components/${componentName}/${componentName}.vue';`;
    if (!content.includes(importLine)) {
      content = content.replace(
        "import type { App } from 'vue';",
        `${importLine}\nimport type { App } from 'vue';`
      );
    }

    const exportBlockEnd = /(\s+\w+,\n)(};[\s\S]*?export default)/;
    const exportMatch = content.match(exportBlockEnd);
    if (exportMatch && !content.includes(`  ${componentName},`)) {
      content = content.replace(exportBlockEnd, `$1  ${componentName},\n$2`);
    }

    const lastAppComponent = /( {4}app\.component\('[^']+', \w+\);)\n( {2}},\n};)/;
    const installMatch = content.match(lastAppComponent);
    if (installMatch && !content.includes(`app.component('${componentName}'`)) {
      content = content.replace(
        lastAppComponent,
        `$1\n    app.component('${componentName}', ${componentName});\n$2`
      );
    }

    fs.writeFileSync(indexPath, content, 'utf8');
    return `Registered ${componentName} in ${indexPath}`;
  });

  plop.setActionType('unregisterComponent', (answers) => {
    const name = plop.getHelper('pascalCase')(answers.name);
    const componentName = `W${name}`;
    const indexPath = 'packages/core/src/index.ts';
    let content = fs.readFileSync(indexPath, 'utf8');

    const importRegex = new RegExp(`import ${componentName} from './components/${componentName}\\.vue';\\n`, 'g');
    content = content.replace(importRegex, '');

    const exportRegex = new RegExp(`\\s*${componentName},\\n`, 'g');
    content = content.replace(exportRegex, '\n');

    const appComponentRegex = new RegExp(`\\s*app\\.component\\('${componentName}', ${componentName}\\);\\n`, 'g');
    content = content.replace(appComponentRegex, '\n');

    const typeExportRegex = new RegExp(`export type \\{[^}]*\\} from './components/${componentName}\\.vue';\\n?`, 'g');
    content = content.replace(typeExportRegex, '');

    content = content.replace(/\n{3,}/g, '\n\n');

    fs.writeFileSync(indexPath, content, 'utf8');
    return `Unregistered ${componentName} from ${indexPath}`;
  });

  plop.setActionType('deleteFile', (_answers, config) => {
    const filePath = config.path;
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      return `Deleted ${filePath}`;
    }
    return `Skipped ${filePath} (not found)`;
  });

  plop.setActionType('registerTheme', (answers) => {
    const camel = plop.getHelper('camelCase')(answers.name);
    const themesIndexPath = 'packages/brand/src/themes/index.ts';
    const brandIndexPath = 'packages/brand/src/index.ts';

    // Add export to themes/index.ts
    let themesContent = fs.readFileSync(themesIndexPath, 'utf8');
    const themeExportLine = `export { ${camel}Theme } from './${plop.getHelper('kebabCase')(answers.name)}';`;
    if (!themesContent.includes(themeExportLine)) {
      themesContent = themesContent.replace(
        "export type { BrandTheme } from '@takuhii/bricks-core';",
        `${themeExportLine}\nexport type { BrandTheme } from '@takuhii/bricks-core';`
      );
      fs.writeFileSync(themesIndexPath, themesContent, 'utf8');
    }

    // Add export to brand/src/index.ts
    let brandContent = fs.readFileSync(brandIndexPath, 'utf8');
    const brandExportLine = `export { ${camel}Theme } from './themes';`;
    if (!brandContent.includes(brandExportLine)) {
      brandContent = brandContent.replace(
        "export type { BrandTheme } from './themes';",
        `${brandExportLine}\nexport type { BrandTheme } from './themes';`
      );
      fs.writeFileSync(brandIndexPath, brandContent, 'utf8');
    }

    return `Registered ${camel}Theme in themes/index.ts and brand/src/index.ts`;
  });

  plop.setActionType('renameComponent', (answers) => {
    const oldName = plop.getHelper('pascalCase')(answers.oldName);
    const newName = plop.getHelper('pascalCase')(answers.newName);
    const oldComponent = `W${oldName}`;
    const newComponent = `W${newName}`;
    const oldKebab = plop.getHelper('kebabCase')(answers.oldName);
    const newKebab = plop.getHelper('kebabCase')(answers.newName);

    const renames = [
      [`packages/core/src/components/${oldComponent}`, `packages/core/src/components/${newComponent}`],
      [`packages/core/src/styles/_${oldKebab}.scss`, `packages/core/src/styles/_${newKebab}.scss`],
      [`docs/components/${oldKebab}.md`, `docs/components/${newKebab}.md`],
    ];

    const renamed = [];
    for (const [from, to] of renames) {
      if (fs.existsSync(from)) {
        fs.renameSync(from, to);
        renamed.push(`${from} → ${to}`);
      }
    }

    // Rename files inside the component directory
    const componentDir = `packages/core/src/components/${newComponent}`;
    if (fs.existsSync(componentDir)) {
      const innerRenames = [
        [`${oldComponent}.vue`, `${newComponent}.vue`],
        [`${oldComponent}.figma.ts`, `${newComponent}.figma.ts`],
        [`${oldComponent}.stories.ts`, `${newComponent}.stories.ts`],
        [`${oldComponent}.test.ts`, `${newComponent}.test.ts`],
      ];
      for (const [from, to] of innerRenames) {
        const fromPath = `${componentDir}/${from}`;
        const toPath = `${componentDir}/${to}`;
        if (fs.existsSync(fromPath)) {
          fs.renameSync(fromPath, toPath);
          renamed.push(`${fromPath} → ${toPath}`);
        }
      }
    }

    // Update index.ts references
    const indexPath = 'packages/core/src/index.ts';
    let content = fs.readFileSync(indexPath, 'utf8');
    content = content.replaceAll(oldComponent, newComponent);
    fs.writeFileSync(indexPath, content, 'utf8');

    // Update content inside renamed files (class names, imports, etc.)
    const filesToUpdate = [
      `packages/core/src/components/${newComponent}/${newComponent}.vue`,
      `packages/core/src/components/${newComponent}/${newComponent}.stories.ts`,
      `packages/core/src/components/${newComponent}/${newComponent}.test.ts`,
    ];

    for (const file of filesToUpdate) {
      if (fs.existsSync(file)) {
        let fileContent = fs.readFileSync(file, 'utf8');
        fileContent = fileContent.replaceAll(oldComponent, newComponent);
        fileContent = fileContent.replaceAll(oldKebab, newKebab);
        fileContent = fileContent.replaceAll(oldName, newName);
        fs.writeFileSync(file, fileContent, 'utf8');
      }
    }

    return `Renamed ${oldComponent} → ${newComponent}\n  ${renamed.join('\n  ')}`;
  });

  // ─── Generators ────────────────────────────────────────────────────────────

  plop.setGenerator('component', {
    description: 'Generate a new Vue component with story, test, doc, and full index registration',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Component name (without W prefix, e.g. Input, ProductCard):',
      },
    ],
    actions: [
      {
        type: 'add',
        path: 'packages/core/src/components/W{{pascalCase name}}/W{{pascalCase name}}.vue',
        templateFile: 'plp-templates/Component.vue.hbs',
      },
      {
        type: 'add',
        path: 'packages/core/src/components/W{{pascalCase name}}/W{{pascalCase name}}.stories.ts',
        templateFile: 'plp-templates/Component.stories.ts.hbs',
      },
      {
        type: 'add',
        path: 'packages/core/src/components/W{{pascalCase name}}/W{{pascalCase name}}.test.ts',
        templateFile: 'plp-templates/Component.test.ts.hbs',
      },
      {
        type: 'add',
        path: 'packages/core/src/components/W{{pascalCase name}}/W{{pascalCase name}}.figma.ts',
        templateFile: 'plp-templates/Component.figma.ts.hbs',
      },
      {
        type: 'add',
        path: 'docs/components/{{kebabCase name}}.md',
        templateFile: 'plp-templates/Component.doc.md.hbs',
      },
      { type: 'registerComponent' },
    ],
  });

  plop.setGenerator('remove', {
    description: 'Remove a component and all its associated files',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Component name to remove (without W prefix, e.g. Input, ProductCard):',
      },
      {
        type: 'confirm',
        name: 'confirm',
        message: (answers) => {
          const name = plop.getHelper('pascalCase')(answers.name);
          return `Are you sure you want to remove W${name}? This will delete the component, story, test, doc, and figma files.`;
        },
        default: false,
      },
    ],
    actions: (answers) => {
      if (!answers.confirm) {
        return [() => 'Aborted — no files removed.'];
      }

      const name = plop.getHelper('pascalCase')(answers.name);
      const kebab = plop.getHelper('kebabCase')(answers.name);

      return [
        { type: 'deleteFile', path: `packages/core/src/components/W${name}/W${name}.vue` },
        { type: 'deleteFile', path: `packages/core/src/components/W${name}/W${name}.figma.ts` },
        { type: 'deleteFile', path: `packages/core/src/components/W${name}/W${name}.stories.ts` },
        { type: 'deleteFile', path: `packages/core/src/components/W${name}/W${name}.test.ts` },
        { type: 'deleteFile', path: `packages/core/src/styles/_${kebab}.scss` },
        { type: 'deleteFile', path: `docs/components/${kebab}.md` },
        { type: 'unregisterComponent' },
      ];
    },
  });

  plop.setGenerator('rename', {
    description: 'Rename a component and update all references',
    prompts: [
      {
        type: 'input',
        name: 'oldName',
        message: 'Current component name (without W prefix, e.g. Input, ProductCard):',
      },
      {
        type: 'input',
        name: 'newName',
        message: 'New component name (without W prefix):',
      },
      {
        type: 'confirm',
        name: 'confirm',
        message: (answers) => {
          const oldName = plop.getHelper('pascalCase')(answers.oldName);
          const newName = plop.getHelper('pascalCase')(answers.newName);
          return `Rename W${oldName} → W${newName}? This updates all files and references.`;
        },
        default: true,
      },
    ],
    actions: (answers) => {
      if (!answers.confirm) {
        return [() => 'Aborted — nothing renamed.'];
      }
      return [{ type: 'renameComponent' }];
    },
  });

  plop.setGenerator('theme', {
    description: 'Generate a new brand theme with Storybook story',
    prompts: [
      {
        type: 'input',
        name: 'name',
        message: 'Theme name (e.g. brandTradePro, brandKitchens):',
      },
      {
        type: 'input',
        name: 'primaryColor',
        message: 'Primary colour (hex, e.g. #333333):',
        validate: (input) => /^#[0-9a-fA-F]{6}$/.test(input) || 'Must be a valid 6-digit hex colour',
      },
    ],
    actions: (answers) => {
      // Derive colour variants from the primary
      const primary = answers.primaryColor;
      answers.primaryDark = darken(primary, 20);
      answers.primaryLight = lighten(primary, 20);
      answers.primaryActive = darken(primary, 40);
      answers.primaryLightBg = lighten(primary, 85);
      answers.primaryRgb = hexToRgbString(primary);

      const kebab = plop.getHelper('kebabCase')(answers.name);

      return [
        {
          type: 'add',
          path: `packages/brand/src/themes/${kebab}.ts`,
          templateFile: 'plp-templates/Theme.ts.hbs',
        },
        {
          type: 'add',
          path: `stories/components/${plop.getHelper('pascalCase')(answers.name)}.stories.ts`,
          templateFile: 'plp-templates/Theme.stories.ts.hbs',
        },
        { type: 'registerTheme' },
      ];
    },
  });
}
