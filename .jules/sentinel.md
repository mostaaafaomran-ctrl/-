## 2025-05-14 - [Critical] Negative Transfers and NoSQL Injection Patterns

**Vulnerability:**
1. Users could transfer negative amounts of coins to others, effectively stealing coins from the recipient and increasing their own balance.
2. Lack of explicit string casting in Mongoose queries (`User.findOne({ email })`) allowed for potential NoSQL injection if an object (e.g., `{$gt: ""}`) was passed instead of a string.
3. Hardcoded JWT secret fallbacks existed in multiple files.

**Learning:**
1. Simple numerical checks like `sender.coins < amount` are insufficient if `amount` can be negative.
2. Express `req.body` can contain objects even when strings are expected, which Mongoose may interpret as query operators.
3. Fallback secrets are often left in code for "convenience" but represent a major security risk in production.

**Prevention:**
1. Always use `Number.isFinite(amount) && amount > 0` for any financial transactions.
2. Explicitly cast user-provided query filters to strings: `User.findOne({ email: String(email) })`.
3. Implement fail-fast checks for mandatory environment variables at application startup and remove all code fallbacks.
