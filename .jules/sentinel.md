## 2025-05-15 - NoSQL Injection and Input Validation in Express/Mongoose
**Vulnerability:** User-provided objects (e.g., `{"$gt": ""}`) were passed directly to Mongoose query filters (like `findOne({ email })`), allowing authentication bypass and data exposure. Additionally, lack of numerical validation on transaction amounts allowed negative transfers.
**Learning:** Express `body-parser` (via `express.json()`) can parse nested objects. If these are passed directly to Mongoose, they are interpreted as query operators.
**Prevention:** Always cast user-provided strings used in filters to `String(input)`. Validate numerical inputs using `Number.isFinite(value)` and range checks before performing operations.
