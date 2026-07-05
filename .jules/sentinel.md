## 2025-05-14 - NoSQL Injection via Object Inputs
**Vulnerability:** Mongoose queries using plain objects from request bodies (e.g., `User.findOne({ email })`) are vulnerable to NoSQL injection if `email` is an object like `{ "$gt": "" }`. This can bypass authentication or allow unauthorized data access.
**Learning:** Even with Mongoose, user-provided filters must be sanitized if they are expected to be simple types (strings, numbers).
**Prevention:** Always cast user-provided query filters to the expected type, e.g., `User.findOne({ email: String(email) })`.
