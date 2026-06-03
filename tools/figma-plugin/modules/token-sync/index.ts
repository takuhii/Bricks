import { toFigmaName, toTokenPath, collectionToFileName, fileNameToCollection } from './token-path-mapper';
import { hexToFigmaRGBA, rgbaStringToFigmaRGBA, figmaRGBAToColorString } from './color-converter';
import { extractTokens, generateDTCGOutput, getTokenFileName } from './token-parser';
import { diffTokens } from './token-differ';
import type {
  DTCGToken,
  DTCGTokenFile,
  FigmaRGBA,
  FigmaVariableType,
  SyncResult,
  TokenDiffEntry,
  TokenFileName,
} from './types';

/**
 * Token-sync orchestrator.
 * Coordinates Figma Variables API calls with pure token-path-mapper,
 * color-converter, token-parser, and token-differ modules.
 */

/** Storage key for persisting the last-known code tokens for preview diffing */
const CODE_TOKENS_STORAGE_KEY = 'token-sync-code-tokens';

// ─── Pull: Figma → JSON ─────────────────────────────────────────────────────

/**
 * Reads all Figma local variables, converts them to DTCG token format,
 * and posts the generated token files back to the UI.
 *
 * Reports unmapped variables as warnings in the SyncResult.
 */
export async function pullTokens(): Promise<void> {
  const result: SyncResult = {
    created: 0,
    updated: 0,
    unchanged: 0,
    orphaned: [],
    warnings: [],
  };

  try {
    const tokens = new Map<string, DTCGToken>();
    const variables = await figma.variables.getLocalVariablesAsync();

    for (const variable of variables) {
      const collection = await figma.variables.getVariableCollectionByIdAsync(
        variable.variableCollectionId,
      );

      if (!collection) {
        result.warnings.push(
          `Variable "${variable.name}" has no collection (id: ${variable.variableCollectionId})`,
        );
        continue;
      }

      // Validate the collection maps to a known token file
      try {
        collectionToFileName(collection.name);
      } catch {
        result.warnings.push(
          `Unmapped variable "${variable.name}" in unknown collection "${collection.name}"`,
        );
        continue;
      }

      const tokenPath = toTokenPath(variable.name);
      const modeIds = Object.keys(variable.valuesByMode);
      // Use the first mode's value as the canonical value
      const rawValue = variable.valuesByMode[modeIds[0]!];

      const token = figmaValueToDTCGToken(variable.resolvedType as FigmaVariableType, rawValue);
      if (token) {
        tokens.set(tokenPath, token);
        result.created++;
      } else {
        result.warnings.push(
          `Could not convert variable "${variable.name}" (type: ${variable.resolvedType})`,
        );
      }
    }

    const files = generateDTCGOutput(tokens);

    figma.ui.postMessage({
      type: 'sync-pull-complete',
      result,
      files,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({
      type: 'error',
      source: 'token-sync:pull',
      message: `Pull failed: ${message}`,
    });
  }
}

// ─── Push: JSON → Figma ─────────────────────────────────────────────────────

/**
 * Takes DTCG token files, creates or updates Figma variables to match.
 * Posts a SyncResult back to the UI summarising what changed.
 *
 * Also persists the pushed tokens to clientStorage for later preview diffing.
 */
export async function pushTokens(
  tokenFiles: Record<TokenFileName, DTCGTokenFile>,
): Promise<void> {
  const result: SyncResult = {
    created: 0,
    updated: 0,
    unchanged: 0,
    orphaned: [],
    warnings: [],
  };

  try {
    const existingVariables = await figma.variables.getLocalVariablesAsync();
    const existingByName = new Map<string, Variable>();
    for (const v of existingVariables) {
      existingByName.set(v.name, v);
    }

    // Build a set of all variable names we intend to push
    const pushedNames = new Set<string>();

    // Collect all collections for lookup by name
    const collectionsByName = new Map<string, VariableCollection>();
    const seenCollectionIds = new Set<string>();

    for (const v of existingVariables) {
      if (!seenCollectionIds.has(v.variableCollectionId)) {
        seenCollectionIds.add(v.variableCollectionId);
        const collection = await figma.variables.getVariableCollectionByIdAsync(
          v.variableCollectionId,
        );
        if (collection) {
          collectionsByName.set(collection.name, collection);
        }
      }
    }

    for (const [fileName, fileContent] of Object.entries(tokenFiles) as [
      TokenFileName,
      DTCGTokenFile,
    ][]) {
      const tokens = extractTokens(fileContent);

      for (const [tokenPath, token] of tokens) {
        const figmaName = toFigmaName(tokenPath);
        pushedNames.add(figmaName);

        const existing = existingByName.get(figmaName);
        const figmaValue = dtcgTokenToFigmaValue(token);

        if (figmaValue === undefined) {
          result.warnings.push(
            `Could not convert token "${tokenPath}" to Figma value (type: ${token.$type})`,
          );
          continue;
        }

        if (existing) {
          // Check if value differs
          const modeIds = Object.keys(existing.valuesByMode);
          const currentValue = existing.valuesByMode[modeIds[0]!];

          if (valuesEqual(currentValue, figmaValue)) {
            result.unchanged++;
          } else {
            existing.setValueForMode(modeIds[0]!, figmaValue as VariableValue);
            result.updated++;
          }
        } else {
          // Create new variable — find or warn about collection
          const collectionName = fileNameToCollection(fileName);
          const collection = collectionsByName.get(collectionName);

          if (!collection) {
            result.warnings.push(
              `No Figma collection "${collectionName}" found for token "${tokenPath}". Cannot create variable.`,
            );
            continue;
          }

          const variableType = dtcgTypeToFigmaType(token.$type);
          const newVariable = figma.variables.createVariable(
            figmaName,
            collection.id,
            variableType,
          );
          const modeIds = Object.keys(newVariable.valuesByMode);
          newVariable.setValueForMode(modeIds[0]!, figmaValue as VariableValue);
          result.created++;
        }
      }
    }

    // Identify orphaned variables (exist in Figma but not in pushed tokens)
    for (const [name] of existingByName) {
      if (!pushedNames.has(name)) {
        result.orphaned.push(name);
      }
    }

    // Persist pushed tokens for later preview diffing
    await figma.clientStorage.setAsync(CODE_TOKENS_STORAGE_KEY, tokenFiles);

    figma.ui.postMessage({
      type: 'sync-push-complete',
      result,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({
      type: 'error',
      source: 'token-sync:push',
      message: `Push failed: ${message}`,
    });
  }
}

// ─── Preview: Diff Figma vs Code ────────────────────────────────────────────

/**
 * Compares current Figma variable state against the last-pushed code tokens
 * using token-differ. Posts an array of diff entries to the UI.
 *
 * If no code tokens have been pushed yet, posts a warning.
 */
export async function previewSync(): Promise<void> {
  try {
    // Load last-pushed code tokens from clientStorage
    const storedTokenFiles = await figma.clientStorage.getAsync(CODE_TOKENS_STORAGE_KEY) as
      | Record<TokenFileName, DTCGTokenFile>
      | undefined;

    if (!storedTokenFiles) {
      figma.ui.postMessage({
        type: 'error',
        source: 'token-sync:preview',
        message: 'No code tokens available for comparison. Push tokens first to enable preview.',
      });
      return;
    }

    // Build figma tokens map (path → string value)
    const figmaTokens = new Map<string, string>();
    const variables = await figma.variables.getLocalVariablesAsync();

    for (const variable of variables) {
      const collection = await figma.variables.getVariableCollectionByIdAsync(
        variable.variableCollectionId,
      );

      if (!collection) continue;

      // Skip unmapped collections
      try {
        collectionToFileName(collection.name);
      } catch {
        continue;
      }

      const tokenPath = toTokenPath(variable.name);
      const modeIds = Object.keys(variable.valuesByMode);
      const rawValue = variable.valuesByMode[modeIds[0]!];
      const stringValue = figmaValueToString(
        variable.resolvedType as FigmaVariableType,
        rawValue,
      );

      if (stringValue !== undefined) {
        figmaTokens.set(tokenPath, stringValue);
      }
    }

    // Build code tokens map (path → string value)
    const codeTokens = new Map<string, string>();
    for (const [, fileContent] of Object.entries(storedTokenFiles)) {
      const tokens = extractTokens(fileContent as DTCGTokenFile);
      for (const [path, token] of tokens) {
        codeTokens.set(path, token.$value);
      }
    }

    const diffs = diffTokens(figmaTokens, codeTokens);

    figma.ui.postMessage({
      type: 'sync-preview-complete',
      diffs,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    figma.ui.postMessage({
      type: 'error',
      source: 'token-sync:preview',
      message: `Preview failed: ${message}`,
    });
  }
}

// ─── Internal Helpers ────────────────────────────────────────────────────────

/**
 * Converts a Figma variable value to a DTCGToken based on its resolved type.
 */
function figmaValueToDTCGToken(
  type: FigmaVariableType,
  value: unknown,
): DTCGToken | undefined {
  switch (type) {
    case 'COLOR': {
      const color = value as FigmaRGBA;
      return {
        $value: figmaRGBAToColorString(color),
        $type: 'color',
      };
    }
    case 'FLOAT': {
      return {
        $value: String(value),
        $type: 'number',
      };
    }
    case 'STRING': {
      return {
        $value: String(value),
        $type: 'string',
      };
    }
    default:
      return undefined;
  }
}

/**
 * Converts a DTCGToken to a Figma-compatible value for setting on a variable.
 */
function dtcgTokenToFigmaValue(token: DTCGToken): unknown {
  switch (token.$type) {
    case 'color': {
      if (token.$value.startsWith('#')) {
        return hexToFigmaRGBA(token.$value);
      }
      if (token.$value.startsWith('rgb')) {
        return rgbaStringToFigmaRGBA(token.$value);
      }
      return undefined;
    }
    case 'number':
    case 'dimension':
    case 'fontWeight': {
      return parseFloat(token.$value);
    }
    case 'string':
    case 'fontFamily': {
      return token.$value;
    }
    default:
      return undefined;
  }
}

/**
 * Maps a DTCG $type to the corresponding Figma variable type.
 */
function dtcgTypeToFigmaType(type: DTCGToken['$type']): FigmaVariableType {
  switch (type) {
    case 'color':
      return 'COLOR';
    case 'number':
    case 'dimension':
    case 'fontWeight':
      return 'FLOAT';
    case 'string':
    case 'fontFamily':
      return 'STRING';
    default:
      return 'STRING';
  }
}

/**
 * Converts a Figma variable value to a string representation for diffing.
 */
function figmaValueToString(
  type: FigmaVariableType,
  value: unknown,
): string | undefined {
  switch (type) {
    case 'COLOR':
      return figmaRGBAToColorString(value as FigmaRGBA);
    case 'FLOAT':
      return String(value);
    case 'STRING':
      return String(value);
    default:
      return undefined;
  }
}

/**
 * Compares two Figma variable values for equality.
 */
function valuesEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;

  // Handle RGBA comparison
  if (isRGBA(a) && isRGBA(b)) {
    return (
      Math.abs(a.r - b.r) < 0.001 &&
      Math.abs(a.g - b.g) < 0.001 &&
      Math.abs(a.b - b.b) < 0.001 &&
      Math.abs(a.a - b.a) < 0.001
    );
  }

  return false;
}

/**
 * Type guard for FigmaRGBA objects.
 */
function isRGBA(value: unknown): value is FigmaRGBA {
  return (
    typeof value === 'object' &&
    value !== null &&
    'r' in value &&
    'g' in value &&
    'b' in value &&
    'a' in value
  );
}
