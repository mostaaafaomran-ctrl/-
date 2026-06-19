## 2024-06-19 - Centralized Financial Input Validation
**Vulnerability:** Business logic flaw in coin transfers and auction bids allowed negative amounts, enabling users to "steal" coins or reverse transactions.
**Learning:** Common financial logic gaps often occur when assuming client-side validation is sufficient or that inputs are always positive.
**Prevention:** Implement a reusable `isValidAmount` utility in `backend/utils/validation.js` and apply it to all routes handling currency/numeric value modifications.
