/**
 * Custom Style Dictionary transforms for @takuhii/bricks-tokens
 */

/**
 * Converts a token path array to a kebab-case name with `token-` prefix.
 * e.g. ['color', 'primary'] → 'token-color-primary'
 * e.g. ['font', 'size', 'lg'] → 'token-font-size-lg'
 */
export function tokenPathToName(path) {
  return 'token-' + path.join('-').toLowerCase();
}

/**
 * Converts a token name to SCREAMING_SNAKE_CASE.
 * e.g. 'token-color-primary' → 'TOKEN_COLOR_PRIMARY'
 */
export function toScreamingSnake(name) {
  return name.replace(/-/g, '_').toUpperCase();
}

/**
 * Checks if a token is brand-swappable.
 */
export function isBrandSwappable(token) {
  return token.$extensions && token.$extensions['brand-swappable'] === true;
}

/**
 * Gets the resolved value for a token (handles Style Dictionary v5 token structure).
 */
export function getTokenValue(token) {
  return token.$value !== undefined ? token.$value : token.value;
}
