## 2025-05-15 - Hardening JWT and Preventing NoSQL Injection

**Vulnerability:** Hardcoded JWT secret fallback and potential NoSQL injection in User.findOne.
**Learning:** Hardcoded fallbacks like `process.env.JWT_SECRET || 'supersecretkey123'` are dangerous as they might be used in production if the environment variable is misconfigured. Additionally, Mongoose queries are susceptible to NoSQL injection if user-provided objects (e.g., `{"$ne": null}`) are passed directly to query filters.
**Prevention:**
1. Implement a fail-fast check at application startup to ensure all required security environment variables are present.
2. Remove all hardcoded fallbacks for secrets.
3. Always cast user-provided query inputs to the expected type (e.g., `String(input)`) before passing them to Mongoose or MongoDB drivers.
