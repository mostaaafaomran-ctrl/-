/**
 * Centralized validation utilities for financial transactions.
 * Prevents negative amount exploits and ensures numeric validity.
 */

const isValidAmount = (amount) => {
  return typeof amount === 'number' && amount > 0 && !isNaN(amount);
};

module.exports = {
  isValidAmount,
};
