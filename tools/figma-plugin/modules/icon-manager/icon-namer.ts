/**
 * Builds a Figma component name from icon parts.
 * Pattern: {prefix}/{icon-name}
 * Example: ('mdi', 'home') → "mdi/home"
 */
export function buildIconComponentName(prefix: string, name: string): string {
  return `${prefix}/${name}`;
}

/**
 * Parses a Figma component name into icon parts.
 * Returns null if the name doesn't match the icon pattern.
 */
export function parseIconComponentName(
  componentName: string,
): { prefix: string; name: string } | null {
  const parts = componentName.split('/');
  if (parts.length !== 2) return null;

  const [prefix, name] = parts;
  if (!prefix || !name) return null;

  // Prefix must be lowercase alphanumeric with optional hyphens/digits
  if (!/^[a-z][a-z0-9-]*$/.test(prefix)) return null;

  // Name must be kebab-case
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) return null;

  return { prefix, name };
}

/**
 * Tests whether a component name matches the icon naming pattern.
 */
export function isIconComponent(componentName: string): boolean {
  return parseIconComponentName(componentName) !== null;
}
