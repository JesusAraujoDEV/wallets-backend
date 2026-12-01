# 2026-12-01 — Savings goals API (metas de ahorro)

## What changed
New domain `savings-goals`: tables `savings_goals` and `savings_contributions` (migration `20261201000000-create-savings-goals.js`), models, Joi schemas, controller, router mounted at `/api/savings-goals` (7 endpoints), Swagger under `server/swagger/savings-goals/`. Every goal response carries derived fields (installment per period, next contribution date, expected vs. saved, status) computed on read.

## Why
Story [`stories/savings-goals/001-savings-goals-api.md`](../../stories/savings-goals/001-savings-goals-api.md). Web and mobile clients are built in parallel against the same contract.

## How
- Schedule math is a pure module (`server/services/savings_goals/schedule.js`, dayjs only, `today` injected) with a co-located `node --test` check; services only load rows and call `deriveProgress`.
- Derived fields are not stored: they depend on "today", so persisting them would go stale daily.
- JSON is `snake_case` in and out (contract agreed with the clients), unlike `debts` which is camelCase.
- Hard delete with DB `ON DELETE CASCADE`; not added to the paranoid set of ADR 0001.
- Contribution POST/DELETE return the recalculated goal so clients refresh without a second GET.

## Promoted knowledge
README endpoint table + section "15) Savings Goals"; Swagger tag `SavingsGoals`.

## Follow-ups
- [ ] Run the migration in each environment (not executed in this change).
- [ ] "Today" uses the server clock/timezone; revisit if users span timezones.
