# Sentinel Journal

## 2025-05-15 - [Negative Amount Transaction Exploit]
**Vulnerability:** Endpoints performing arithmetic on user balances (`amount`) failed to validate that the input was positive.
**Learning:** In a coin/points system, `balance -= amount` where `amount` is negative results in an unintended balance increase.
**Prevention:** Always use a centralized validation utility to ensure transaction amounts are finite numbers greater than zero.
