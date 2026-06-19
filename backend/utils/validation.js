/**
 * Validates if the given amount is a positive number.
 * Prevents logic errors like negative transfers or bids.
 */
const isValidAmount = (amount) => {
  return typeof amount === 'number' && !isNaN(amount) && amount > 0;
};

module.exports = { isValidAmount };
