# 001 — One-time scheduled payment (`frequency: 'once'`)

- **Status:** Delivered
- **Feature:** one-time-payments ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `main` (requested directly by the owner; not committed)
- **Depends on:** None

## Narrative

As a user paying non-periodic installments (university: 225 USD on 2026-12-07, 2026-12-28, 2027-01-18, 2027-02-08, 2027-03-01; Cashea), I want each installment to behave like a fixed expense — listed in upcoming payments, reminded, turned into a pending transaction on its date — but happen only once.

## Acceptance criteria

1. `POST/PATCH /api/recurring-transactions` accept `frequency: 'once'` (alongside `weekly`, `monthly`, `yearly`).
2. On its `nextDate` the worker creates the transaction exactly like any recurring (`manual` → `pending`, `auto` → `completed`) and sets `isActive = false`; no next date is computed.
3. `POST /:id/pay-now` on a `once` row pays it and sets `isActive = false`.
4. The 60-day agenda forecast lists a `once` row only if its `nextDate` falls in the window (one entry, no repeats).
5. Existing frequencies behave as before.

## Edge cases

- Inactive `once` row is skipped by the worker (existing `isActive` filter), so it never fires twice.
- Reactivating a `once` row via `PATCH {isActive:true, nextDate}` schedules it again for that date.

## Test scenarios

- **University installment**
  - **Steps:** create `{type:'gasto', amount:225, currency:'USD', frequency:'once', startDate:'2026-12-07', executionMode:'manual'}` → run `POST /trigger` on/after 2026-12-07 → `GET /api/recurring-transactions`.
  - **Data:** a user with a USD account and an expense category.
  - **Expected result:** one pending transaction dated 2026-12-07; the recurring shows `isActive:false`, `nextDate:'2026-12-07'`; a second trigger creates nothing.
- **Pure logic:** `node --test server/services/recurring/next_state.test.js`.

## Out of scope

- Bulk-creating an installment plan in one request (create one `once` per installment).

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Joi + `nextStateAfterRun` helper + worker/pay-now/agenda | 0.75 | 2026-12-01 15:50 -04:00 | 2026-12-01 16:03 -04:00 | 0.22 | `node --test` 2/2 pass |
| Swagger + README + docs | 0.25 | 2026-12-01 16:03 -04:00 | 2026-12-01 16:10 -04:00 | 0.12 | No migration: `frequency` is STRING(20) without CHECK |

## Open questions

- None.

## Changes

- None.

## Validation

- Logic verified with `node --test`; endpoint scenario pending against a non-production DB.
