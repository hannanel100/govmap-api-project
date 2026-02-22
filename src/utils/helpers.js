/**
 * Validates that a GovMap API token is provided and non-empty.
 * @param {string} token
 * @returns {boolean}
 */
export const isValidToken = (token) => {
  return typeof token === 'string' && token.trim().length > 0;
};

/**
 * Formats coordinates for display.
 * @param {number} x
 * @param {number} y
 * @returns {string}
 */
export const formatCoordinates = (x, y) => {
  return `X: ${x.toFixed(2)}, Y: ${y.toFixed(2)}`;
};