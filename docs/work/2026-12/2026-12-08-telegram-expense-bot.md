# 2026-12-08 — Telegram expense bot inside the backend

## What changed
`@WalletsAuraBot` now talks to the backend directly (`POST /api/telegram/webhook`) instead of a dead n8n flow. A linked user writes in plain Spanish ("gasté 12$ en perros") and the bot records the movement; an unlinked chat gets the `/telegram-login` link. Removed the unauthenticated `GET/DELETE /api/telegram/session` endpoints the n8n flow used.

## Why
Rosana (user 40) wants to log expenses by chat. `GET /telegram/session?chatId=` returned a user's JWT to anyone who knew the chat id.

## How
- `server/services/telegram_bot/`: webhook handler, OpenRouter chat-completions client (OpenAI format), one tool `registrar_movimiento` that calls the existing `createTransaction` service. Accounts and categories go in the system prompt; the tool validates ids against them.
- Model `google/gemini-2.5-flash-lite` by default (~$0.0002 per message), swappable with `OPENROUTER_MODEL`. Dry run on user 40: correct account/category for USD and VES messages, asks when the amount is missing.
- Follow-up context is an in-memory map per chat (30 min, 4 turns); lost on restart.
- Webhook auth: Telegram's `X-Telegram-Bot-Api-Secret-Token` header vs `TELEGRAM_WEBHOOK_SECRET`.

## Promoted knowledge
README §14 and Swagger tag `Telegram` (webhook added, session endpoints removed).

## Follow-ups
- [ ] Env in Dokploy: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET`, `OPENROUTER_API_KEY` (+ optional `OPENROUTER_MODEL`).
- [ ] `setWebhook` to `https://wallets.irissoftware.lat/api/telegram/webhook` with the secret.
- [ ] Read-only tools (monthly summary) if users ask for them.
