## 2025-05-15 - [Critical] Negative Value Exploits and Hardcoded Secrets
**Vulnerability:** The application was vulnerable to negative amount transfers and bids, allowing users to steal coins or gain balance unfairly. Additionally, the JWT authentication system had a hardcoded fallback secret ('supersecretkey123') in both routes and middleware.

**Learning:** Lack of centralized input validation for financial transactions and reliance on insecure fallbacks for environment variables are common but high-impact security gaps in early-stage Node.js applications.

**Prevention:** Always validate that numeric inputs representing currency or duration are positive numbers. Never use hardcoded secrets or fallbacks in production-critical paths like authentication. Use a centralized validation utility (e.g., `backend/utils/validation.js`) to enforce these rules consistently across the codebase.
