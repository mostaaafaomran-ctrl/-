## 2025-07-09 - Hardening Backend Routes against NoSQL Injection and Logic Flaws

**Vulnerability:**
1. NoSQL Injection: User-controlled inputs (email, username) were passed directly to Mongoose queries, allowing object-based payloads (e.g., `{"$gt": ""}`) to manipulate query logic.
2. Insecure Numerical Validation: Lack of strict checks on financial amounts allowed potentially negative or non-finite values in transfers and bids.
3. Hardcoded Secrets: Fallback JWT secrets were present in the codebase.

**Learning:**
Mongoose does not automatically sanitize objects passed as query values; if an attacker can send JSON, they can inject operators. Additionally, reliance on "truthy" checks for numbers is insufficient for financial integrity.

**Prevention:**
1. Always explicitly cast string-based query parameters using `String(input)`.
2. Use `Number.isFinite(input)` combined with range checks (e.g., `> 0`) for all currency or quantity inputs.
3. Remove all hardcoded secret fallbacks to ensure the application "fails secure" if environment variables are missing.
