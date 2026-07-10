## 2025-05-14 - NoSQL Injection and Numerical Validation in Coin Transfers

**Vulnerability:**
1. NoSQL Injection: The application used user-provided objects (e.g., `{ "$gt": "" }`) directly in Mongoose queries like `User.findOne({ email })`, allowing attackers to bypass authentication or find arbitrary users.
2. Negative Transfers: The `/api/user/transfer` route did not validate if the `amount` was positive, allowing users to gain coins by transferring a negative amount to others (e.g., `sender.coins -= -500` results in `sender.coins += 500`).

**Learning:**
- Mongoose does not automatically cast objects to strings when the schema expects a string if the object contains MongoDB operators.
- Lack of strict numerical validation (`Number.isFinite`) on currency operations can lead to business logic flaws like infinite money glitches.

**Prevention:**
- Always explicitly cast user-provided query filters to strings: `User.findOne({ email: String(email) })`.
- Use `Number.isFinite(value) && value > 0` to validate any numerical input used in balance or quantity updates.
- Remove hardcoded secrets/fallbacks to ensure environment-only configuration.
