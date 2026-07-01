## 2025-05-15 - [Security Hardening] Comprehensive Input Validation and Secret Management
**Vulnerability:** Multiple high/critical issues: NoSQL injection in auth/user routes, negative/non-numeric input in financial logic (transfers, bids), and hardcoded JWT secrets.
**Learning:** The application lacked consistent input sanitization and strict numeric validation, relying on implicit coercion which allowed logic bypasses. Hardcoded secrets were used as fallbacks, risking insecure production deployments.
**Prevention:** 1. Always cast user-provided query filters (email, username) to `String()` to block NoSQL injection objects. 2. Use `Number.isFinite()` for all numeric inputs to exclude `NaN` and `Infinity`. 3. Enforce environment variable presence for secrets with fatal process exits.
