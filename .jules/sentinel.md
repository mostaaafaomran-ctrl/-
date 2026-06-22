## 2025-05-15 - Hardcoded JWT Secret Fallback
**Vulnerability:** The backend used a hardcoded string `'supersecretkey123'` as a fallback if `process.env.JWT_SECRET` was missing in `auth.js` routes and middleware.
**Learning:** Hardcoded fallbacks provide a "fail-open" state for developers but create a critical vulnerability in production if environment variables are misconfigured.
**Prevention:** Explicitly check for required environment variables and return a 500 "Server configuration error" if they are missing, ensuring the application fails securely.
