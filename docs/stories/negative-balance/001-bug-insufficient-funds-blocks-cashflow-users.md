# 001 — Insufficient-funds check blocks cashflow-only users

- **Status:** Delivered
- **Feature:** negative-balance ([README](README.md))
- **Date:** 2026-12-01
- **Branch:** `main` (requested directly by the owner; not committed)
- **Depends on:** None

## Narrative

As a user who only records what comes in and goes out (I do not track account balances), I want my expenses to be saved even when the account shows 0, so that I can log my spending without first inventing an opening balance.

**Expected:** an expense on an account at 0 is recorded. **Observed:** every expense fails with "Fondos insuficientes para completar la transacción." because the account balance is 0.

## Acceptance criteria

1. Accounts carry a boolean `allowNegativeBalance` (default `false`), settable on `POST /api/accounts` and `PATCH /api/accounts?id=` and returned by `GET /api/accounts`.
2. With `allowNegativeBalance = true`, an expense that exceeds the balance is recorded and the balance goes negative. This holds for: create transaction, confirm pending transaction, update transaction, debt payment (abono), transfers out of the account, recurring payments.
3. With `allowNegativeBalance = false` (every existing account), behavior is unchanged: the same 400 with the same message ("...la transacción." / "...el abono.").
4. An income on an account whose balance is negative is never rejected.

## Edge cases

- Flag switched off while the balance is negative → next expense is rejected (balance < amount); incomes still accepted.
- Balance adjustment via `PATCH balance` to a negative value works only when the flag is on (it goes through the same expense path).

## Test scenarios

- **Cashflow user logs a grocery expense on an empty account**
  - **Steps:** `PATCH /api/accounts?id={id}` `{allowNegativeBalance:true}` → `POST /api/transactions` expense of 20 USD on that account → `GET /api/accounts`.
  - **Data:** an existing user with a USD account at balance 0 and an expense ("gasto") category.
  - **Expected result:** 201; account balance -20.
- **Regular account still protected**
  - **Steps:** same expense on an account with the flag off and balance 0.
  - **Data:** same user, a second USD account at 0.
  - **Expected result:** 400 "Fondos insuficientes para completar la transacción."

## Out of scope

- UI toggle in `wallets-frontend` / `platica-app` (client work, per Cross-repo parity rule).
- A per-user setting (the flag is per account).

## Estimation

| Milestone | Est. hours | Started | Finished | Actual hours | Notes |
|-----------|-----------|---------|----------|--------------|-------|
| Migration + model + shared funds helper + call sites | 1.0 | 2026-12-01 10:30 -04:00 | 2026-12-01 10:45 -04:00 | 0.25 | `node --test` 1/1 pass |
| Accounts API (Joi, service, Swagger, README) + docs | 0.5 | 2026-12-01 10:45 -04:00 | 2026-12-01 10:55 -04:00 | 0.17 | Migration SQL printed via mocked queryInterface, not executed |

## Open questions

- None.

## Changes

- None.

## Validation

- Pending (requires running the migration in each environment).
