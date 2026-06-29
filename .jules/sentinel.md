## 2025-05-15 - [NoSQL Injection & Input Validation in Coin Transfer]
**Vulnerability:** The `/api/user/transfer` endpoint was vulnerable to NoSQL injection through the `recipientUsername` field and lacked validation for negative `amount` values.
**Learning:** MongoDB queries using objects as filters (e.g., `{ username: { $ne: 'admin' } }`) can be manipulated if user input is not explicitly cast to a string. Additionally, not checking for non-positive numbers in financial transactions can lead to "infinite money" exploits or balance theft.
**Prevention:** Always cast user-provided query filters to strings using `String(input)`. Use `Number.isFinite(amount) && amount > 0` for all currency-related input validation. Always implement self-transfer checks to prevent logic errors.
