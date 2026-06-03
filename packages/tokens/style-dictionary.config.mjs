/**
 * Style Dictionary v5 configuration for @takuhii/bricks-tokens
 *
 * Compiles W3C DTCG-format JSON token source files into:
 * - SCSS variables (dist/scss/_tokens.scss)
 * - CSS custom properties (dist/css/tokens.css)
 * - TypeScript constants (dist/ts/tokens.ts)
 */
import StyleDictionary from 'style-dictionary';
import { tokenPathToName, toScreamingSnake, isBrandSwappable, getTokenValue } from './src/transforms.mjs';

const HEADER_COMMENT = `// AUTO-GENERATED — DO NOT EDIT\n// Source: @takuhii/bricks-tokens\n`;
const CSS_HEADER_COMMENT = `/* AUTO-GENERATED — DO NOT EDIT */\n/* Source: @takuhii/bricks-tokens */\n`;

// =============================================================================
// CUSTOM FILE HEADER for CSS platform
// =============================================================================

StyleDictionary.registerFileHeader({
  name: 'bricks/auto-generated',
  fileHeader: () => ['AUTO-GENERATED — DO NOT EDIT', 'Source: @takuhii/bricks-tokens'],
});

// =============================================================================
// CUSTOM TRANSFORM: name/token-prefix
// =============================================================================

StyleDictionary.registerTransform({
  name: 'name/token-prefix',
  type: 'name',
  transform: (token) => {
    return tokenPathToName(token.path);
  },
});

// =============================================================================
// CUSTOM FORMAT: scss/bricks-variables
// =============================================================================

StyleDictionary.registerFormat({
  name: 'scss/bricks-variables',
  format: ({ dictionary }) => {
    let output = HEADER_COMMENT + '\n';

    const tokens = dictionary.allTokens;

    for (const token of tokens) {
      const name = token.name;
      const value = getTokenValue(token);

      if (isBrandSwappable(token)) {
        const cssVar = token.$extensions['css-var'];
        if (cssVar) {
          output += `$${name}: var(${cssVar}, ${value});\n`;
        } else {
          // Fallback: emit literal value if css-var is missing
          output += `$${name}: ${value};\n`;
        }
      } else {
        output += `$${name}: ${value};\n`;
      }
    }

    return output;
  },
});

// =============================================================================
// CUSTOM FORMAT: ts/bricks-constants
// =============================================================================

StyleDictionary.registerFormat({
  name: 'ts/bricks-constants',
  format: ({ dictionary }) => {
    let output = HEADER_COMMENT + '\n';

    const tokens = dictionary.allTokens;

    for (const token of tokens) {
      const name = toScreamingSnake(token.name);
      const value = getTokenValue(token);
      output += `export const ${name}: string = '${value}';\n`;
    }

    return output;
  },
});

// =============================================================================
// STYLE DICTIONARY CONFIGURATION
// =============================================================================

const sd = new StyleDictionary({
  source: ['src/tokens/**/*.json'],
  platforms: {
    scss: {
      transforms: ['name/token-prefix'],
      buildPath: 'dist/scss/',
      files: [
        {
          destination: '_tokens.scss',
          format: 'scss/bricks-variables',
        },
      ],
    },
    css: {
      transforms: ['name/token-prefix'],
      buildPath: 'dist/css/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            outputReferences: false,
            selector: ':root',
            fileHeader: 'bricks/auto-generated',
          },
        },
      ],
    },
    ts: {
      transforms: ['name/token-prefix'],
      buildPath: 'dist/ts/',
      files: [
        {
          destination: 'tokens.ts',
          format: 'ts/bricks-constants',
        },
      ],
    },
  },
});

// =============================================================================
// BUILD
// =============================================================================

await sd.buildAllPlatforms();

console.log('\n✅ Token build complete!');
console.log('   dist/scss/_tokens.scss');
console.log('   dist/css/tokens.css');
console.log('   dist/ts/tokens.ts');
