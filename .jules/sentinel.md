## 2026-06-18 - [Secure Storage Initialization]
**Vulnerability:** Client-side application crash due to unsanitized `JSON.parse` of `localStorage` data.
**Learning:** React `useEffect` for initial state loading causes flickering and cascading renders. Synchronous `localStorage` access in `useState` lazy initializers is preferred but requires strict error handling as `localStorage` is an untrusted external input.
**Prevention:** Always wrap `JSON.parse` of persistent storage in `try-catch` blocks and perform basic structural validation (e.g., `Array.isArray`) before setting application state.
