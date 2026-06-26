## 2025-05-14 - Enforced JWT_SECRET and removed hardcoded fallback
**Vulnerability:** Hardcoded JWT secret fallback 'supersecretkey123' used if environment variable was missing.
**Learning:** Hardcoded fallbacks in authentication logic allow for easy token forgery if the source code is compromised or if the app is misconfigured in production.
**Prevention:** Remove all hardcoded secret fallbacks and implement a fail-fast check at server startup to ensure all required security-related environment variables are present.
