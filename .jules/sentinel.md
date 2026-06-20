## 2025-05-14 - Centralized Financial Validation and JWT Hardening
**Vulnerability:** Negative amount transfer exploit and hardcoded JWT secret fallbacks.
**Learning:** Financial routes lacked input validation, allowing negative values to manipulate balances. Additionally, hardcoded fallbacks in authentication logic (JWT) could lead to insecure sessions if environment variables are misconfigured.
**Prevention:** Implement a centralized validation utility for all financial inputs and enforce environment-only secrets for JWT in both route and middleware logic.
