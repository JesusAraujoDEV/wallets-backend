# one-time-payments

Scheduled payments that happen once (non-periodic installments: university fees, Cashea / buy-now-pay-later) reuse recurring transactions with `frequency: 'once'`.

| # | Story | Status |
|---|-------|--------|
| 001 | [One-time scheduled payment](001-once-frequency.md) | Delivered |

Backend shared by web (`wallets-frontend`, source of truth) and mobile (`platica-app`); see Cross-repo parity rule in `AGENTS.md`.
