# 2026-12-01 — Per-account `allowNegativeBalance` (funds check opt-out)

## What changed
New column `accounts.allow_negative_balance` (BOOLEAN NOT NULL DEFAULT false, migration `20261201010000-add-allow-negative-balance-to-accounts.js`), exposed as `allowNegativeBalance` in the accounts API. The insufficient-funds check, previously duplicated in transaction create/confirm/update and debt pay, now lives in one helper `server/services/accounts/assert_funds.js` that skips accounts with the flag on.

## Why
Story [`stories/negative-balance/001-bug-insufficient-funds-blocks-cashflow-users.md`](../../stories/negative-balance/001-bug-insufficient-funds-blocks-cashflow-users.md): a cashflow-only user could not record any expense because her accounts sit at 0.

## How
- `assertSufficientFunds(account, amount, message?)` keeps the existing messages; transfers, recurring payments and balance adjustments are covered because they route through `createTransactionInT`.
- The redundant `newBalance < 0` re-checks in create/confirm were removed: for expenses they equal `balance < amount`; for incomes they could only reject income on an already-negative account, which is wrong once negatives are allowed.
- Co-located `node --test` check: `server/services/accounts/assert_funds.test.js`.

## Promoted knowledge
README section "4) Accounts" (field + semantics); Swagger `Account`, `AccountCreate`, `AccountUpdate`.

## Follow-ups
- [ ] Run the migration in each environment (not executed in this change).
- [ ] Set the flag on the affected user's accounts once migrated.
- [ ] Toggle in `wallets-frontend` account form, mirrored in `platica-app`.
