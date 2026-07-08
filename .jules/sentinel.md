## 2025-05-14 - NoSQL Injection via Object Payloads in Mongoose

**Vulnerability:** Mongoose queries using user-provided objects (e.g., `{ email: { "$ne": null } }`) can bypass authentication or extract data because Mongoose passes these objects directly to MongoDB.

**Learning:** Express `req.body` can contain nested objects if the `json` middleware is used without strict type checking. If these objects are passed directly to `Model.findOne()`, they are interpreted as MongoDB query operators.

**Prevention:** Always explicitly cast user-provided identifiers to strings using `String(input)` before using them in a database query. Additionally, use `Number.isFinite()` for numerical validation to reject objects, arrays, and non-finite numbers that might otherwise bypass simple `>` checks or cause unexpected behavior.
