## 2025-05-21 - Mongoose NoSQL Injection in Find Queries
**Vulnerability:** User-provided objects (like `{$gt: ""}`) could be passed to Mongoose `findOne` filters, bypassing authentication or accessing other users' data.
**Learning:** Mongoose filters accept objects, so if Express `req.body` or `req.query` contains a parsed object, it's passed directly to MongoDB.
**Prevention:** Always explicitly cast user-provided identifiers (email, username) to `String()` before using them in Mongoose query filters.

## 2025-05-21 - Insufficient Numerical Validation for Financial Transactions
**Vulnerability:** Lack of strict numerical validation allowed negative values or non-finite numbers to be processed in coin transfers and auction bids.
**Learning:** Relying on implicit conversion or missing checks for `NaN`/`Infinity` can lead to balance manipulation.
**Prevention:** Use `Number.isFinite(value)` and range checks (e.g., `value > 0`) to validate all financial or quantity-based inputs from users.
