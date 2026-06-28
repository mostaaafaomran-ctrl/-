## 2026-06-28 - [NoSQL Injection & Input Validation]
**Vulnerability:** Critical NoSQL injection via object payloads (e.g., `{$gt: ""}`) in authentication and user lookup routes, and high-priority negative coin transfer exploit.
**Learning:** MongoDB/Mongoose `findOne` queries are vulnerable to NoSQL injection if user input is not sanitized or explicitly cast to a primitive type. Additionally, numeric validations must use `Number.isFinite` to prevent `NaN` or `Infinity` payloads from causing logic errors.
**Prevention:** Always cast user-provided query parameters to `String()` when used in filter objects. Use `Number.isFinite(val) && val > 0` for validating positive numeric inputs in financial or quantity-based operations.
>>>>>>> REPLACE
