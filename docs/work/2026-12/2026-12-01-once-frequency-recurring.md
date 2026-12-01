# 2026-12-01 — `frequency: 'once'` for recurring transactions

## What changed
Recurring transactions accept `frequency: 'once'`: a single scheduled payment that, once created by the worker or paid via pay-now, sets `isActive = false` instead of advancing `nextDate`. No migration (`recurring_transactions.frequency` is STRING(20) with no CHECK constraint).

## Why
Story [`stories/one-time-payments/001-once-frequency.md`](../../stories/one-time-payments/001-once-frequency.md): non-periodic installments (university, Cashea) need the fixed-expense flow (upcoming, reminder, pending transaction) but only once.

## How
- `server/services/recurring/calculate_next_date.js` — `calculateNextDate` moved out of the worker (unchanged behavior; still throws for unknown frequencies).
- `server/services/recurring/next_state.js` — `nextStateAfterRun(recurring)` → `{ isActive, nextDate }`; used by the worker and pay-now so neither calls `calculateNextDate` for `once`.
- `agenda_service` stops iterating after the first occurrence of a `once` row.
- Co-located check: `server/services/recurring/next_state.test.js`.

## Promoted knowledge
README section "8) Recurring Transactions" (frequency values and `once` semantics); Swagger `frequency` enum.

## Follow-ups
- [ ] Clients: `wallets-frontend` frequency option + labels, mirrored in `platica-app`.
