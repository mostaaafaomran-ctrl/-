/**
 * Utility functions for security validation
 */

/**
 * Validates that an amount is a positive number.
 * @param {any} amount - The amount to validate.
 * @returns {boolean} - True if the amount is a positive number, false otherwise.
 */
const isValidAmount = (amount) => {
  return typeof amount === 'number' && !isNaN(amount) && amount > 0;
};

/**
 * Validates that a value is a positive integer (e.g. for durations).
 * @param {any} value - The value to validate.
 * @returns {boolean} - True if the value is a positive integer, false otherwise.
 */
const isValidPositiveInteger = (value) => {
  return Number.isInteger(value) && value > 0;
};

module.exports = {
  isValidAmount,
  isValidPositiveInteger
};
