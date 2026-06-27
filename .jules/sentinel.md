## 2025-05-14 - [Vulnerability in Coin Transfer Logic]
**Vulnerability:** The `/api/user/transfer` route lacked numerical validation for the `amount` field, allowing negative and non-finite values (like `Infinity` or `NaN`) to be processed.
**Learning:** In JavaScript/Node.js, `typeof amount === 'number'` is insufficient for security validation because `Infinity` and `NaN` are also numbers. An attacker could use a negative amount to "steal" coins or `Infinity` to corrupt user balances.
**Prevention:** Use `!Number.isFinite(amount) || amount <= 0` to robustly validate currency and quantity inputs, ensuring they are finite, positive numbers.
