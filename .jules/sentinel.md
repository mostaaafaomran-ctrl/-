## 2025-05-14 - [Negative Value Exploit in Financial Routes]
**Vulnerability:** Transactional routes (/api/user/transfer, /api/auction/list, /api/auction/bid) lacked input validation for numeric amounts, allowing negative values to be processed.
**Learning:** A simple check like `if (sender.coins < amount)` is insufficient if `amount` can be negative, as `100 < -500` is false, but `sender.coins -= amount` results in `100 - (-500) = 600`, effectively creating coins out of thin air.
**Prevention:** Always validate that financial inputs are positive integers using a centralized utility before processing transactions.
