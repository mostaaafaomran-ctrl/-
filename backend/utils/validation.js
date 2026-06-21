/**
 * Validates that an amount is a finite number greater than zero.
 * @param {any} amount - The amount to validate.
 * @returns {boolean} - True if valid, false otherwise.
 */
const isValidAmount = (amount) => {
  const num = Number(amount);
  return typeof num === 'number' && Number.isFinite(num) && num > 0;
};

module.exports = {
  isValidAmount,
};
