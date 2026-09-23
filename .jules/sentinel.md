## 2026-06-16 - [Foundational Security Infrastructure]
**Vulnerability:** Lack of automated security update mechanisms and insecure project defaults in a fresh repository.
**Learning:** Even an empty repository benefits from foundational security settings like `private: true` and Dependabot to prevent future regressions and ensure dependencies stay patched from day one.
**Prevention:** Always initialize new repositories with `package.json` (setting `private: true`) and `.github/dependabot.yml`.
