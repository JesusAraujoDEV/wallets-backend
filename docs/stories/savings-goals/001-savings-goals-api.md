# 001 — Savings goals API

- **Status:** In progress
- **Feature:** savings-goals ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `feat/savings-goals`
- **Depends on:** None

## Narrative

As a Wallets user, I want to define a savings goal with a target amount, currency, target date and contribution frequency, so that the app tells me how much to save each period, when my next contribution is due, and whether I am on track.

## Acceptance criteria

1. `POST /api/savings-goals` with `{name, target_amount, currency, target_date, frequency, start_date?, icon?, color?}` creates a goal owned by the caller; `frequency` is one of `weekly`, `twice_monthly`, `monthly`; `start_date` defaults to today.
2. `GET /api/savings-goals` lists only the caller's non-archived goals; `?archived=true` also includes archived ones.
3. `GET /api/savings-goals/:id` returns the goal plus its contributions ordered by date descending.
4. `PUT /api/savings-goals/:id` partially updates any create field plus `archived`.
5. `DELETE /api/savings-goals/:id` removes the goal and its contributions.
6. `POST /api/savings-goals/:id/contributions` with `{amount, date, note?}` records a contribution; `DELETE /api/savings-goals/:id/contributions/:contributionId` removes one.
7. Every goal returned carries derived fields: `saved_amount`, `remaining_amount` (≥ 0), `progress` (0..1), `periods_remaining`, `installment_amount` (rounded up to cents; null when no periods remain), `next_contribution_date` (YYYY-MM-DD or null), `expected_saved_amount`, `status` (`completed` | `on_track` | `behind` | `overdue`).
8. Schedule rules: `weekly` = every 7 days from `start_date`; `twice_monthly` = days 1 and 15 of each month; `monthly` = `start_date`'s day-of-month, clamped to the month's last day. `periods_remaining` counts dates from today (inclusive) to `target_date`; at least 1 when something remains and the target date has not passed; 0 when overdue.
9. A goal or contribution belonging to another user answers 404, never 403.

## Edge cases

- Goal fully funded → `status = completed`, `remaining_amount = 0`, `periods_remaining = 0`, `installment_amount = null`.
- `target_date` in the past with money remaining → `status = overdue`, `periods_remaining = 0`, `installment_amount = null`, `next_contribution_date = null`.
- No schedule date left before `target_date` but target not yet reached → `periods_remaining = 1`, `next_contribution_date = target_date`.
- `target_date` before `start_date` → 400.
- `monthly` started on the 31st → February contribution falls on the 28th/29th.

## Test scenarios

- **User saves for a car with monthly contributions**
  - **Steps:** log in → `POST /api/savings-goals` `{name:"Carro", target_amount:5000, currency:"USD", target_date:"2027-06-30", frequency:"monthly", start_date:"2026-12-01"}` → `POST /api/savings-goals/{id}/contributions` `{amount:500, date:"2026-12-01"}` → `GET /api/savings-goals/{id}`.
  - **Data:** any existing user account (no seed data required; the scenario creates its own goal).
  - **Expected result:** on 2026-12-01: `saved_amount` 500, `remaining_amount` 4500, `periods_remaining` 7 (Dec 1 … Jun 1), `installment_amount` 642.86, `next_contribution_date` "2026-12-01", contribution listed.
- **Another user cannot read my goal**
  - **Steps:** user B calls `GET /api/savings-goals/{id of user A's goal}`.
  - **Data:** two existing users.
  - **Expected result:** 404.

## Out of scope

- Linking contributions to real transactions/accounts (contributions are manual records only).
- Currency conversion between contribution and goal currency (amount is in the goal currency).
- Reminders/notifications on contribution dates.
- Soft delete (ADR 0001 lists the paranoid tables; savings tables are not in it).

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Migration + models | 0.5 | 2026-12-01 09:47 -04:00 | 2026-12-01 09:48 -04:00 | 0.02 | |
| Schedule math + test | 1.0 | 2026-12-01 09:48 -04:00 | 2026-12-01 09:48 -04:00 | 0.02 | `node --test` 3/3 pass |
| Service + controller + routes + Joi | 1.5 | 2026-12-01 09:48 -04:00 | 2026-12-01 09:51 -04:00 | 0.05 | Offline HTTP smoke test with stubbed models |
| Swagger + README + work log | 0.5 | 2026-12-01 09:51 -04:00 | 2026-12-01 09:52 -04:00 | 0.02 | Swagger split in two files (200-line ceiling) |

## Open questions

- None.

## Changes

- None.

## Validation

- Pending.
