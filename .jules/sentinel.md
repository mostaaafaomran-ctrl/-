## 2025-05-14 - Currency Theft via Negative Transfer and NoSQL Injection Prevention

**Vulnerability:**
1.  **Logical Flaw:** The `/api/user/transfer` route did not validate that the `amount` was positive. An attacker could transfer a negative amount to another user, which resulted in the attacker's balance increasing and the recipient's balance decreasing.
2.  **NoSQL Injection:** User-controlled inputs like `email` and `username` were passed directly into Mongoose `findOne` queries. An attacker could provide an object (e.g., `{"$gt": ""}`) instead of a string to manipulate the query logic.
3.  **Hardcoded Secrets:** JWT operations had a fallback to a hardcoded string `supersecretkey123`, making the system vulnerable if `JWT_SECRET` was not explicitly set in the environment.

**Learning:**
- Numerical inputs must be checked for both type (using `Number.isFinite`) and range (e.g., `> 0`) to prevent business logic bypasses.
- Mongoose does not automatically cast object-based inputs to strings in query filters, which allows for NoSQL injection. Explicit casting with `String()` is a simple and effective defense.
- Fallback secrets in code provide a false sense of utility while significantly lowering the security floor of the application.

**Prevention:**
- Always validate numerical inputs using `Number.isFinite(val) && val > 0`.
- Explicitly cast all user-provided strings used in database queries to `String()`.
- Enforce the presence of environment variables for secrets and fail fast if they are missing.
