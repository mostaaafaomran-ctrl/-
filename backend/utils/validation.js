/**
 * Validates if a value is a positive integer (greater than 0).
 * @param {any} value - The value to validate.
 * @returns {boolean} - True if the value is a positive integer, false otherwise.
 */
const isValidPositiveInteger = (value) => {
  return Number.isInteger(value) && value > 0;
};

module.exports = {
  isValidPositiveInteger,
};
