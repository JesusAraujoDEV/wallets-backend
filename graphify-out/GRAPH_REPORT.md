# Graph Report - wallets-backend  (2026-12-01)

## Corpus Check
- 308 files · ~126,061 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2184 nodes · 3166 edges · 226 communities (212 shown, 14 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 306 edges (avg confidence: 0.51)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `03931b84`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- stats_service.js
- transactions/summary.js
- recurring/crud.js
- kiro-guard-code-quality.js
- transfer.js
- package.json
- build_exports.js
- budgets/crud.js
- auth_controller.js
- telegram_router.js
- budget_router.js
- setupModels
- server.js
- exchange_rate_service.js
- auth_handler.js
- auth_router.js
- models/index.js
- recurring_transaction_router.js
- link_transactions.js
- index.js
- debt_router.js
- password_reset.js
- metrics.js
- category_group_router.js
- email_change.js
- errors.js
- user.model.js
- transaction_router.js
- category_service.js
- debts/crud.js
- category.model.js
- bootstrap
- agenda_router.js
- account_router.js
- category_router.js
- category_group_service.js
- stats_controller.js
- account_service.js
- services/auth/google.js
- budget.model.js
- goals.js
- credentials.js
- mailer_service.js
- spec.js
- auth_service.js
- dependencies
- category_group_controller.js
- debt_controller.js
- summary_controller.js
- debt.model.js
- AGENTS.md — wallets-backend IA Entry
- transaction.model.js
- soft_delete_purge_service.js
- exchange_rate_controller.js
- transaction_service.js
- 20260714000000-add-soft-delete-to-domain-tables.js
- 20260330000300-alter-recurring-transactions-execution-mode.js
- What You Must Do When Invoked
- sequelize.js
- FUTURAS_PROPUESTAS.md
- 001 — Savings goals API
- savings_goal_router.js
- express
- Crew (meta-role)
- Wallets Backend
- UX Architect
- Where to write — decision criteria
- 0002 — Exclude internal movements and balance adjustments from analytics
- Analytics Architect
- 3) Auth
- agenda_service.js
- analytics_group_filter.js
- 2026-07-21 — Full session summary (wallets-frontend + wallets-backend)
- Commercial Strategist
- 🔌 Documentación de la API (Endpoints)
- transaction_controller.js
- tag_router.js
- budgets/status.js
- config.js
- exchange_rate_provider.js
- Delivery Coordinator
- Documentation Steward
- DX Architect (API — extended profile)
- Functional Analyst
- Platform (OPS)
- Product Strategist
- The circuit
- El circuito
- Data Experience Architect
- Frontend Architect
- QA Test Architect
- System Architect
- 7) Transactions
- savings_goal.model.js
- 🧭 Módulos Funcionales
- Data Architect
- Researcher
- Security Compliance
- recurring_transaction_controller.js
- tag_controller.js
- { Sequelize }
- recurring_worker_service.js
- tag_service.js
- 💸 Módulo de Transacciones
- 📈 Módulo de Estadísticas
- graphify reference: extra exports and benchmark
- 2026-07-17 — Backend "God File" audit
- External Services Handler
- Swagger Docs Enforcer
- crew session baseline
- 10) Stats
- password.js
- transaction_tag.model.js
- NNNN — {Decision title in imperative}
- 0001 — Adopt logical delete on domain tables via Sequelize paranoid
- Documentation Maintenance Rules
- crew automatic role routing (MANDATORY)
- pay_now.js
- 🧩 Módulo de Categorías
- Briefs — Project manifestos
- 2026-07-14 — Logical delete for domain tables + 90-day purge
- 2026-07-15 — Exchange rates: backend-owned BCV integration + Tasas screen
- 2026-07-15 — Backfill historical USDT/Binance rate onto transactions
- 2026-07-17 — Comparative MoM: arbitrary date-range comparisons, locale-neutral period boundaries
- 2026-07-17 — Exchange rate worker: self-healing sync instead of single daily upsert
- 2026-07-21 — Budget EUR rate_source now actually converts, instead of just labeling
- 2026-07-21 — Budget spend-tracking bug fix, per-budget rate source
- 2026-07-22 — Close the analytics-exclusion gap in the stats module
- 2026-07-22 — Cross-currency transfer direction bug and analytics-include false-exclusion
- 2026-07-30 — Cross-repo parity rule recorded in AGENTS.md
- 2026-08-04 — Weekend/holiday gaps in rate history left unfilled
- 12) Debts
- 8) Recurring Transactions
- budget_controller.js
- category_group.model.js
- otp_code.model.js
- telegram_session.model.js
- pay.js
- 👮 Módulo de Autenticación
- graphify reference: query, path, explain
- Architectural Decision Records (ADRs)
- Writing — communication craft
- 11) Budgets
- 6) Category Groups
- backfill_transaction_usdt.js
- 🔐 Autenticación y Seguridad
- 🏦 Módulo de Cuentas
- 🤖 Módulo de Telegram
- Requirements — Technical work items
- Stories — Functional work items
- 14) Telegram
- 4) Accounts
- 5) Categories
- graphify reference: add a URL and watch a folder
- graphify reference: commit hook and native CLAUDE.md integration
- graphify reference: incremental update and cluster-only
- Documentation Index
- Work — Historical log (evidence, never truth)
- graphify reference: GitHub clone and cross-repo merge
- graphify reference: transcribe video and audio
- Accepted deviations from the crew documentation standard
- Proposals — Ownerless ideas
- CLAUDE.md
- .claude/CLAUDE.md
- extraction-spec.md
- db-migration-handler/SKILL.md
- new-endpoint-creator/SKILL.md
- wallet-transaction-manager/SKILL.md

## God Nodes (most connected - your core abstractions)
1. `models` - 55 edges
2. `setupModels()` - 47 edges
3. `BadRequestError` - 35 edges
4. `resolveAnalyticsCategoryFilter()` - 24 edges
5. `applyAnalyticsCategoryFilter()` - 23 edges
6. `{ Sequelize }` - 21 edges
7. `express` - 20 edges
8. `express` - 19 edges
9. `NotFoundError` - 19 edges
10. `parseSinglePositiveId()` - 17 edges

## Surprising Connections (you probably didn't know these)
- `parseIdFilter()` --indirect_call--> `n()`  [INFERRED]
  server/services/stats/shared.js → .kiro/crew/bin/metrics.js
- `parseIdFilter()` --indirect_call--> `n()`  [INFERRED]
  server/services/transactions/shared.js → .kiro/crew/bin/metrics.js
- `parseMonthStr()` --indirect_call--> `n()`  [INFERRED]
  server/services/transactions/shared.js → .kiro/crew/bin/metrics.js
- `getNetCashFlow()` --indirect_call--> `income()`  [INFERRED]
  server/services/stats/cash_flow.js → server/controllers/summary_controller.js
- `bootstrap()` --indirect_call--> `requestOriginLogger()`  [INFERRED]
  server/server.js → server/middlewares/request_origin_logger.js

## Import Cycles
- None detected.

## Communities (226 total, 14 thin omitted)

### Community 0 - "stats_service.js"
Cohesion: 0.08
Nodes (51): getNetCashFlow(), { models }, { Op, fn, col, literal }, { parseIdFilter, assertDateStr, formatPeriod, parseSinglePositiveId }, { resolveAnalyticsCategoryFilter, applyAnalyticsCategoryFilter }, getComparativeMoM(), getComparativeMoMIncome(), { models } (+43 more)

### Community 1 - "transactions/summary.js"
Cohesion: 0.11
Nodes (34): n(), buildCategoryInclude(), buildGroupedWhere(), getGroupedTransactions(), { models }, { Op, fn, col, literal, where: sqWhere }, { parseIdFilter, parseDebtIdFilter, monthToRange, parseAnalyticsBehavior }, getAllTransactions() (+26 more)

### Community 2 - "recurring/crud.js"
Cohesion: 0.22
Nodes (14): { BadRequestError }, createRecurringTransaction(), deleteRecurringTransaction(), listRecurringTransactions(), { models }, { normalizeInput, shapeRecurringTransaction, ensureOwnedReferences }, updateRecurringTransaction(), { BadRequestError } (+6 more)

### Community 3 - "kiro-guard-code-quality.js"
Cohesion: 0.07
Nodes (43): { configFor }, { dirname }, { violation, isExempt, findRoot }, {
  WRITE_TOOLS,
  filePath,
  readHookInput,
  respond,
  resultingContent,
  toolName,
}, { configFor }, { existsSync, readFileSync }, {
  WRITE_TOOLS,
  filePath,
  readHookInput,
  respond,
  resultingContent,
  toolName,
}, { configFor } (+35 more)

### Community 4 - "transfer.js"
Cohesion: 0.07
Nodes (39): findCategoryGroupIdByBehavior(), findOrCreateCategoryByName(), { models }, { Op }, { BadRequestError }, createTransaction(), createTransactionInT(), { findOrCreateCategoryByName, findCategoryGroupIdByBehavior } (+31 more)

### Community 5 - "package.json"
Cohesion: 0.07
Nodes (26): nodemon, author, description, devDependencies, nodemon, sequelize-cli, license, main (+18 more)

### Community 6 - "build_exports.js"
Cohesion: 0.16
Nodes (19): buildTransactionsExportFromDb(), buildTransactionsListExport(), buildTransfersExport(), { config }, { createTransactionsListPdfBuffer }, { createTransfersPdfBuffer, reactPdf }, dayjs, ExcelJS (+11 more)

### Community 7 - "budgets/crud.js"
Cohesion: 0.19
Nodes (19): { createBudget, listBudgets, updateBudget, deleteBudget }, { getBudgetStatus }, { BadRequestError, ConflictError, NotFoundError }, createBudget(), deleteBudget(), findDuplicateBudget(), listBudgets(), { models } (+11 more)

### Community 8 - "auth_controller.js"
Cohesion: 0.10
Nodes (22): { forgotPassword, resetPassword, changePassword }, { login, me, logout, register }, { loginGoogle, unlinkGoogle }, { requestEmailChange, verifyOldEmailOtp, confirmNewEmail }, { updateProfile }, authService, confirmNewEmail(), requestEmailChange() (+14 more)

### Community 9 - "telegram_router.js"
Cohesion: 0.14
Nodes (15): { BadRequestError }, express, passport, router, telegramCtrl, { telegramExistsSchema, telegramGetByChatIdSchema, telegramDeleteByChatIdSchema }, { telegramSessionSchema }, { validator } (+7 more)

### Community 10 - "budget_router.js"
Cohesion: 0.14
Nodes (16): budgetController, {
  createBudgetSchema,
  listBudgetsQuerySchema,
  updateBudgetSchema,
  budgetIdParamSchema,
  budgetStatusQuerySchema,
}, express, { protect }, router, { validator }, budgetIdParamSchema, budgetStatusQuerySchema (+8 more)

### Community 11 - "setupModels"
Cohesion: 0.12
Nodes (10): Account, Budget, Category, ExchangeRate, setupModels(), RecurringTransaction, SavingsGoal, Tag (+2 more)

### Community 12 - "server.js"
Cohesion: 0.10
Nodes (18): requestLogger(), requestOriginLogger(), { buildApiRouter }, { config }, { logErrors, boomErrorHandler, ormErrorHandler, errorHandler }, net, passport, path (+10 more)

### Community 13 - "exchange_rate_service.js"
Cohesion: 0.20
Nodes (16): resolveDateUtc(), { BadRequestError }, getCurrentRate(), getRateForDate(), getRateHistory(), { models }, { Op }, { resolveDateUtc, fetchRateFromProvider, getRateWithFallback } (+8 more)

### Community 14 - "auth_handler.js"
Cohesion: 0.16
Nodes (11): jwt, { models }, protect(), exchangeRateCtrl, express, { protect }, router, express (+3 more)

### Community 15 - "auth_router.js"
Cohesion: 0.16
Nodes (18): authCtrl, express, { protect }, {
	registerSchema,
	googleLoginSchema,
	loginSchema,
	forgotPasswordSchema,
	resetPasswordSchema,
	updateProfileSchema,
	requestEmailChangeSchema,
	verifyOldEmailOtpSchema,
	confirmNewEmailSchema,
	unlinkGoogleSchema,
	changePasswordSchema,
}, router, { validator }, changePasswordSchema, confirmNewEmailSchema (+10 more)

### Community 16 - "models/index.js"
Cohesion: 0.11
Nodes (17): ExchangeRateSchema, { Model, DataTypes, Sequelize }, { Account, AccountSchema }, { Budget, BudgetSchema }, { Category, CategorySchema }, { CategoryGroup, CategoryGroupSchema }, { Debt, DebtSchema }, { ExchangeRate, ExchangeRateSchema } (+9 more)

### Community 17 - "recurring_transaction_router.js"
Cohesion: 0.13
Nodes (17): {
  createRecurringTransactionSchema,
  updateRecurringTransactionSchema,
  recurringTransactionIdParamSchema,
  payNowSchema,
}, express, { protect }, recurringTransactionCtrl, router, { validator }, createRecurringTransactionSchema, currencyCode (+9 more)

### Community 18 - "link_transactions.js"
Cohesion: 0.27
Nodes (9): updateDebt(), { calcPaidAmount, computeStatus }, linkTransactions(), { NotFoundError }, { Op }, { sequelize, models }, calcPaidAmount(), computeStatus() (+1 more)

### Community 19 - "index.js"
Cohesion: 0.14
Nodes (14): accountRoutes, app, authRoutes, categoryRoutes, cors, corsOptions, express, FRONTEND_URLS (+6 more)

### Community 20 - "debt_router.js"
Cohesion: 0.17
Nodes (14): {
  createDebtSchema,
  updateDebtSchema,
  debtIdParamSchema,
  payDebtSchema,
  listDebtsQuerySchema,
  linkTransactionsSchema,
}, debtController, express, { protect }, router, { validator }, createDebtSchema, dateOnly (+6 more)

### Community 21 - "password_reset.js"
Cohesion: 0.22
Nodes (8): { BadRequestError }, bcrypt, crypto, forgotPassword(), mailerService, { Op }, resetPassword(), { sequelize, models }

### Community 22 - "metrics.js"
Cohesion: 0.15
Nodes (12): analyze(), args, csv, devs, exec, { execSync }, files, git() (+4 more)

### Community 23 - "category_group_router.js"
Cohesion: 0.17
Nodes (13): categoryGroupCtrl, {
	createCategoryGroupSchema,
	updateCategoryGroupSchema,
	idParamSchema,
	assignCategoriesSchema,
}, express, { protect }, router, { validator }, analyticsBehavior, assignCategoriesSchema (+5 more)

### Community 24 - "email_change.js"
Cohesion: 0.19
Nodes (13): { BadRequestError, UnauthorizedError, NotFoundError }, bcrypt, { buildOtpCode, buildOtpExpirationDate }, confirmNewEmail(), mailerService, { Op }, requestEmailChange(), { sequelize, models } (+5 more)

### Community 25 - "errors.js"
Cohesion: 0.09
Nodes (9): accountService, { BadRequestError, NotFoundError }, { BadRequestError, NotFoundError }, categoryService, { BadRequestError, NotFoundError }, telegramService, BadRequestError, ForbiddenError (+1 more)

### Community 26 - "user.model.js"
Cohesion: 0.15
Nodes (11): AccountSchema, { Model, DataTypes, Sequelize }, { USER_TABLE }, { ACCOUNT_TABLE }, { CATEGORY_TABLE }, { DEBT_TABLE }, { Model, DataTypes, Sequelize }, RecurringTransactionSchema (+3 more)

### Community 27 - "transaction_router.js"
Cohesion: 0.18
Nodes (12): {
	createTransactionSchema,
	transferSchema,
	confirmTransactionSchema,
}, express, { protect }, router, txCtrl, { validator }, confirmTransactionSchema, createTransactionSchema (+4 more)

### Community 28 - "category_service.js"
Cohesion: 0.20
Nodes (9): DEFAULT_CATEGORIES, DEFAULT_CATEGORY_GROUPS, { BadRequestError }, create(), { DEFAULT_CATEGORY_GROUPS, DEFAULT_CATEGORIES }, listFiltered(), { models }, normalizeType() (+1 more)

### Community 29 - "debts/crud.js"
Cohesion: 0.21
Nodes (11): { linkTransactions }, { listDebts, getDebtById, createDebt, updateDebt, deleteDebt }, { payDebt }, { calcPaidAmount, computeStatus }, createDebt(), deleteDebt(), getDebtById(), listDebts() (+3 more)

### Community 30 - "category.model.js"
Cohesion: 0.22
Nodes (5): { CATEGORY_TABLE }, { CATEGORY_GROUP_TABLE }, CategorySchema, { Model, DataTypes, Sequelize }, { USER_TABLE }

### Community 31 - "bootstrap"
Cohesion: 0.23
Nodes (12): { AppError }, boom, boomErrorHandler(), errorHandler(), logErrors(), ormErrorHandler(), statusToCode(), bootstrap() (+4 more)

### Community 32 - "agenda_router.js"
Cohesion: 0.18
Nodes (10): boom, validator(), agendaController, { agendaForecastQuerySchema }, express, { protect }, router, { validator } (+2 more)

### Community 33 - "account_router.js"
Cohesion: 0.19
Nodes (11): accountCtrl, { createAccountSchema, updateAccountSchema, idQuerySchema }, express, { protect }, router, { validator }, createAccountSchema, currency (+3 more)

### Community 34 - "category_router.js"
Cohesion: 0.19
Nodes (11): categoryCtrl, { createCategorySchema, updateCategorySchema, idQuerySchema }, express, { protect }, router, { validator }, createCategorySchema, idQuerySchema (+3 more)

### Community 35 - "category_group_service.js"
Cohesion: 0.21
Nodes (10): ALLOWED_ANALYTICS_BEHAVIOR, ALLOWED_TYPES, { BadRequestError, ConflictError }, createGroup(), normalizeAnalyticsBehavior(), { sequelize, models }, updateGroup(), validateAnalyticsBehavior() (+2 more)

### Community 36 - "stats_controller.js"
Cohesion: 0.29
Nodes (11): { BadRequestError }, comparativeMoM(), comparativeMoMIncome(), expenseVolatility(), incomeHeatmap(), incomeVolatility(), monthlyForecast(), netCashFlow() (+3 more)

### Community 37 - "account_service.js"
Cohesion: 0.33
Nodes (4): create(), { models, sequelize }, txService, update()

### Community 38 - "services/auth/google.js"
Cohesion: 0.16
Nodes (12): buildUniqueUsername(), bcrypt, { buildUniqueUsername }, categoryService, googleClient, jwt, loginWithGoogle(), { OAuth2Client } (+4 more)

### Community 39 - "budget.model.js"
Cohesion: 0.24
Nodes (8): { BUDGET_TABLE }, down(), removeIndexIfExists(), up(), BudgetSchema, { CATEGORY_TABLE }, { Model, DataTypes, Sequelize }, { USER_TABLE }

### Community 40 - "goals.js"
Cohesion: 0.08
Nodes (46): addContribution(), getById(), remove(), removeContribution(), savingsGoalService, toId(), update(), { addContribution, deleteContribution } (+38 more)

### Community 41 - "credentials.js"
Cohesion: 0.24
Nodes (9): bcrypt, categoryService, { ConflictError }, { generateToken }, login(), { Op }, register(), { sequelize, models } (+1 more)

### Community 42 - "mailer_service.js"
Cohesion: 0.32
Nodes (7): { AppError }, buildOtpEmailHtml(), buildPasswordResetHtml(), nodemailer, sendOtpEmail(), sendPasswordResetEmail(), transporter

### Community 43 - "spec.js"
Cohesion: 0.25
Nodes (6): config, { config }, options, servers, swaggerJsdoc, swaggerSpec

### Community 44 - "auth_service.js"
Cohesion: 0.18
Nodes (11): { BadRequestError, UnauthorizedError, NotFoundError }, bcrypt, changePassword(), { models }, { Op }, updateProfile(), { forgotPassword, resetPassword }, { login, register } (+3 more)

### Community 45 - "dependencies"
Cohesion: 0.04
Nodes (49): axios, bcryptjs, cookie-parser, cors, dayjs, dotenv, exceljs, google-auth-library (+41 more)

### Community 48 - "summary_controller.js"
Cohesion: 0.46
Nodes (7): { BadRequestError }, balance(), expense(), income(), parseOptionalGroupId(), txService, validateAnalyticsBehavior()

### Community 49 - "debt.model.js"
Cohesion: 0.25
Nodes (5): { CATEGORY_TABLE }, Debt, DebtSchema, { Model, DataTypes, Sequelize }, { USER_TABLE }

### Community 50 - "AGENTS.md — wallets-backend IA Entry"
Cohesion: 0.06
Nodes (30): Agent rules, AGENTS.md — wallets-backend IA Entry, Architecture rules, Business & Discovery, Code quality rules (MANDATORY), Common commands, Communication (MANDATORY), Cross-repo parity rule (MANDATORY) (+22 more)

### Community 51 - "transaction.model.js"
Cohesion: 0.20
Nodes (7): { ACCOUNT_TABLE }, { CATEGORY_TABLE }, { DEBT_TABLE }, { Model, DataTypes, Sequelize }, Transaction, TransactionSchema, { USER_TABLE }

### Community 52 - "soft_delete_purge_service.js"
Cohesion: 0.33
Nodes (6): cron, { models }, { Op }, PURGE_ORDER, purgeSoftDeletedRecords(), startSoftDeletePurgeCron()

### Community 54 - "transaction_service.js"
Cohesion: 0.09
Nodes (26): { confirmPendingTransaction }, { createTransactionInT, createTransaction }, { createTransfer }, { deleteTransaction }, { getAllTransactions }, { getGroupedTransactions }, { getMonthlySummary }, { getTransactionsSummary, getBalanceSummary } (+18 more)

### Community 55 - "20260714000000-add-soft-delete-to-domain-tables.js"
Cohesion: 0.60
Nodes (4): down(), removeIndexIfExists(), TABLES, up()

### Community 56 - "20260330000300-alter-recurring-transactions-execution-mode.js"
Cohesion: 0.83
Nodes (3): down(), removeIndexIfExists(), up()

### Community 78 - "What You Must Do When Invoked"
Cohesion: 0.07
Nodes (26): For /graphify add and --watch, For /graphify query, For the commit hook and native CLAUDE.md integration, For --update and --cluster-only, /graphify, Honesty Rules, Interpreter guard for subcommands, Part A - Structural extraction for code files (+18 more)

### Community 79 - "sequelize.js"
Cohesion: 0.11
Nodes (13): { config }, models, { setupModels }, { models }, options, passport, { Strategy: JwtStrategy, ExtractJwt }, { models } (+5 more)

### Community 80 - "FUTURAS_PROPUESTAS.md"
Cohesion: 0.10
Nodes (20): 📄 GET /budgets/status, 📄 GET /transactions/recurring, 🤝 Módulo de Deudas y Préstamos (Debts), 🏷️ Módulo de Etiquetas (Tags), 🤖 Módulo de IA (Sugerencia Avanzada), 🎯 Módulo de Metas de Ahorro (Goals), ⚙️ Módulo de Preferencias de Usuario (User Settings), 📉 Módulo de Presupuestos (Budgets) (+12 more)

### Community 81 - "001 — Savings goals API"
Cohesion: 0.10
Nodes (17): 001 — Savings goals API, Acceptance criteria, Changes, Edge cases, Estimation, Narrative, Open questions, Out of scope (+9 more)

### Community 82 - "savings_goal_router.js"
Cohesion: 0.13
Nodes (18): {
  createSavingsGoalSchema,
  updateSavingsGoalSchema,
  savingsGoalIdParamSchema,
  contributionIdParamSchema,
  listSavingsGoalsQuerySchema,
  createContributionSchema,
}, express, goalId, { protect }, router, savingsGoalController, { validator }, amount (+10 more)

### Community 83 - "express"
Cohesion: 0.12
Nodes (16): express, express, keywords, express, finance, jwt, postgres, buildApiRouter() (+8 more)

### Community 84 - "Crew (meta-role)"
Cohesion: 0.11
Nodes (18): Anti-patterns it refuses, Authority, Authority, Craft 1 — Catalog governance, Craft 2 — Kiro installation, Crew (meta-role), Deliverables, Justification and routing-cost test (+10 more)

### Community 85 - "Wallets Backend"
Cohesion: 0.11
Nodes (18): API de finanzas personales orientada a producción para aplicaciones Full-Stack modernas, 🏗️ Arquitectura y Tecnologías, Backend (este repositorio), ✨ Características Principales, Comandos habituales, 🤝 Contribución, 🐳 Despliegue (Deployment) y Docker, Ejecutar entorno local (+10 more)

### Community 86 - "UX Architect"
Cohesion: 0.12
Nodes (15): Authority, Boundary with data-experience-architect, Component lookup, Deliverable format, Design participant, not post-hoc auditor, Estimation discipline, How you respond in chat, Purpose (+7 more)

### Community 87 - "Where to write — decision criteria"
Cohesion: 0.13
Nodes (15): Completeness check (when closing a task), `docs/briefs/` — Executive decision requests, `docs/decisions/` — Architecture Decision Records, `docs/DEVIATIONS.md` — Accepted deviations from this standard, `docs/glossary/` — Domain terms, `docs/guides/` — Living behavior docs, `docs/proposals/` — Ownerless ideas, `docs/requirements/` — Technical work items (+7 more)

### Community 88 - "0002 — Exclude internal movements and balance adjustments from analytics"
Cohesion: 0.13
Nodes (13): 0002 — Exclude internal movements and balance adjustments from analytics, Consequences, Considered alternatives, Context, Decision, Migration notes, Open coordination points, 2026-07-22 — Internal transfers and balance adjustments no longer count as income/expense (+5 more)

### Community 89 - "Analytics Architect"
Cohesion: 0.14
Nodes (13): Analytics Architect, Anti-patterns it refuses, Authority, Deliverable format, Estimation discipline, Event spec, How you respond in chat, KPI spec (+5 more)

### Community 90 - "3) Auth"
Cohesion: 0.14
Nodes (14): 3) Auth, GET /api/auth/me, PATCH /api/auth/me, POST /api/auth/change-password, POST /api/auth/email-change/confirm, POST /api/auth/email-change/request, POST /api/auth/email-change/verify-old, POST /api/auth/forgot-password (+6 more)

### Community 91 - "agenda_service.js"
Cohesion: 0.22
Nodes (11): agendaService, buildDebtForecast(), buildRecurringForecast(), { calculateNextDate }, dayjs, getAgendaForecast(), { models }, normalizeDirectionFromDebtType() (+3 more)

### Community 92 - "analytics_group_filter.js"
Cohesion: 0.14
Nodes (11): { assertDateStr, parseSinglePositiveId, quantiles }, { models }, { Op, fn, col }, { resolveAnalyticsCategoryFilter, applyAnalyticsCategoryFilter }, { models }, { Op, fn, col }, { parseIdFilter, parseSinglePositiveId }, { resolveAnalyticsCategoryFilter, applyAnalyticsCategoryFilter } (+3 more)

### Community 93 - "2026-07-21 — Full session summary (wallets-frontend + wallets-backend)"
Cohesion: 0.15
Nodes (12): 1. God Component refactor (frontend), 2026-07-21 — Full session summary (wallets-frontend + wallets-backend), 2. Backend "God File" audit (read-only), 3. Notion integration — Platica sync mechanism, 4. Account/category/budget CRUD operations, 5. Notion page consolidation, 6. Exchange rate operations, 7. Budget "0% used" bug — found and fixed (+4 more)

### Community 94 - "Commercial Strategist"
Cohesion: 0.15
Nodes (12): Anti-patterns it refuses, Authority, Commercial Strategist, Deliverable format, Estimation discipline, How you respond in chat, Public web strategy (absorbed from web-strategist), Purpose (+4 more)

### Community 95 - "🔌 Documentación de la API (Endpoints)"
Cohesion: 0.15
Nodes (13): 13) Agenda, 15) Savings Goals, 1) Health, 2) Status, 9) Summary, 🔌 Documentación de la API (Endpoints), GET /api/agenda/forecast, GET /api/health (+5 more)

### Community 96 - "transaction_controller.js"
Cohesion: 0.15
Nodes (3): { BadRequestError, NotFoundError }, { buildTransfersExport, buildTransactionsListExport, buildTransactionsExportFromDb }, txService

### Community 97 - "tag_router.js"
Cohesion: 0.21
Nodes (11): { createTagSchema, updateTagSchema, tagIdParamSchema, assignTagsSchema }, express, { protect }, router, tagCtrl, { validator }, assignTagsSchema, createTagSchema (+3 more)

### Community 98 - "budgets/status.js"
Cohesion: 0.23
Nodes (12): currentUtcMonth(), toMonthRange(), toYearRange(), aggregateSpentByCategory(), { BadRequestError }, budgetedInUsd(), getBudgetStatus(), { getRateForDate, resolveDateUtc } (+4 more)

### Community 113 - "exchange_rate_provider.js"
Cohesion: 0.22
Nodes (11): axios, BCV_API_BASE_URL, BCV_API_TIMEOUT_MS, CACHE_TTL_MS, fetchRateFromProvider(), getCached(), getRateWithFallback(), rateCache (+3 more)

### Community 115 - "Delivery Coordinator"
Cohesion: 0.17
Nodes (11): Anti-patterns it refuses, Authority, Deliverable format, Delivery Coordinator, Estimation discipline, How you respond in chat, Operating principles, Purpose (+3 more)

### Community 116 - "Documentation Steward"
Cohesion: 0.17
Nodes (11): Authority, Deliverable format, Documentation Steward, Estimation discipline, How you respond in chat, Operating principles, Purpose, Role relationships (+3 more)

### Community 117 - "DX Architect (API — extended profile)"
Cohesion: 0.17
Nodes (11): Anti-patterns it refuses, Authority, Deliverable format, DX Architect (API — extended profile), Estimation discipline, How you respond in chat, Purpose, Role relationships (+3 more)

### Community 118 - "Functional Analyst"
Cohesion: 0.17
Nodes (11): Anti-patterns it refuses, Authority, Deliverable format, Estimation discipline, Functional Analyst, How you respond in chat, Purpose, Role relationships (+3 more)

### Community 119 - "Platform (OPS)"
Cohesion: 0.17
Nodes (11): Craft 1 — Performance & reliability, Craft 2 — Infrastructure & deployment, Craft 3 — Release lifecycle, Deliverable format, Estimation discipline, How you respond in chat, Platform (OPS), Purpose (+3 more)

### Community 120 - "Product Strategist"
Cohesion: 0.17
Nodes (11): Anti-patterns it refuses, Authority, Deliverable format, Estimation discipline, How you respond in chat, Product Strategist, Purpose, Role relationships (+3 more)

### Community 121 - "The circuit"
Cohesion: 0.18
Nodes (11): 0. Sponsor gate (when applicable), 1. Intent, 2. Analysis, 3. Implementation, 4. Validation, 5. Closure, Chaining policy — when to run the next role, when to stop, Delivery circuit — from intent to closure (+3 more)

### Community 122 - "El circuito"
Cohesion: 0.18
Nodes (11): 0. Compuerta del sponsor (cuando aplica), 1. Intención, 2. Análisis, 3. Implementación, 4. Validación, 5. Cierre, Circuito de entrega — de la intención al cierre, Economía de tokens — reglas para agentes (+3 more)

### Community 123 - "Data Experience Architect"
Cohesion: 0.18
Nodes (10): Authority, Boundary with ux-architect, Data Experience Architect, Deliverable format, Estimation discipline, How you respond in chat, Purpose, Role relationships (+2 more)

### Community 124 - "Frontend Architect"
Cohesion: 0.18
Nodes (10): Authority, Deliverable format, Estimation discipline, Frontend Architect, How you respond in chat, Purpose, Role relationships, Scope (+2 more)

### Community 125 - "QA Test Architect"
Cohesion: 0.18
Nodes (10): Authority, Deliverable format, Estimation discipline, How you respond in chat, Purpose, QA Test Architect, Role relationships, Scope (+2 more)

### Community 126 - "System Architect"
Cohesion: 0.18
Nodes (10): Authority, Deliverable format, Estimation discipline, Extension contracts (absorbed from module-extension-architect), How you respond in chat, Purpose, Role relationships, Scope (+2 more)

### Community 127 - "7) Transactions"
Cohesion: 0.18
Nodes (11): 7) Transactions, DELETE /api/transactions, GET /api/transactions, GET /api/transactions/export, GET /api/transactions/pending, GET /api/transactions/transfer/export, PATCH /api/transactions, PATCH /api/transactions/{id}/confirm (+3 more)

### Community 128 - "savings_goal.model.js"
Cohesion: 0.18
Nodes (7): { Model, DataTypes, Sequelize }, { SAVINGS_GOAL_TABLE }, SavingsContribution, SavingsContributionSchema, { Model, DataTypes, Sequelize }, SavingsGoalSchema, { USER_TABLE }

### Community 129 - "🧭 Módulos Funcionales"
Cohesion: 0.20
Nodes (10): 🧪 Errores Estándar, ✅ GET /health, ✅ GET /status, 💰 GET /summary/balance, 📉 GET /summary/expense, 📈 GET /summary/income, 📡 Módulo de Estado, 📊 Módulo de Resumen (+2 more)

### Community 130 - "Data Architect"
Cohesion: 0.20
Nodes (9): Authority, Data Architect, Deliverable format, Estimation discipline, How you respond in chat, Purpose, Role relationships, Scope (+1 more)

### Community 131 - "Researcher"
Cohesion: 0.20
Nodes (9): Authority, Estimation discipline, How you respond in chat, Purpose, Researcher, Response format, Role relationships, Scope (+1 more)

### Community 132 - "Security Compliance"
Cohesion: 0.20
Nodes (9): Authority, Deliverable format, Estimation discipline, How you respond in chat, Purpose, Role relationships, Scope, Security Compliance (+1 more)

### Community 133 - "recurring_transaction_controller.js"
Cohesion: 0.20
Nodes (3): { NotFoundError }, recurringTransactionService, recurringWorkerService

### Community 135 - "{ Sequelize }"
Cohesion: 0.22
Nodes (7): { Sequelize }, axios, BCV_API_BASE_URL, fetchPage(), run(), { sequelize, models }, { sequelize }

### Community 136 - "recurring_worker_service.js"
Cohesion: 0.31
Nodes (9): calculateNextDate(), cron, dayjs, { Op }, processDueTransactions(), processRecurringTransaction(), { sequelize, models }, startRecurringWorkerCron() (+1 more)

### Community 138 - "💸 Módulo de Transacciones"
Cohesion: 0.22
Nodes (9): 🗑️ DELETE /transactions?id=:id, 📄 GET /transactions, 📤 GET /transactions/export, 📤 GET /transactions/transfer/export, 💸 Módulo de Transacciones, ✏️ PATCH /transactions?id=:id, ➕ POST /transactions, 🔁 POST /transactions/transfer (+1 more)

### Community 139 - "📈 Módulo de Estadísticas"
Cohesion: 0.22
Nodes (9): 🔁 GET /stats/comparative-mom, 🔁 GET /stats/comparative-mom-income, 📦 GET /stats/expense-volatility, 🌤️ GET /stats/income-heatmap, 📦 GET /stats/income-volatility, 📆 GET /stats/monthly-forecast, 📊 GET /stats/net-cash-flow, 🔥 GET /stats/spending-heatmap (+1 more)

### Community 140 - "graphify reference: extra exports and benchmark"
Cohesion: 0.22
Nodes (8): graphify reference: extra exports and benchmark, Step 6b - Wiki (only if --wiki flag), Step 7 - Neo4j export (only if --neo4j or --neo4j-push flag), Step 7a - FalkorDB export (only if --falkordb or --falkordb-push flag), Step 7b - SVG export (only if --svg flag), Step 7c - GraphML export (only if --graphml flag), Step 7d - MCP server (only if --mcp flag), Step 8 - Token reduction benchmark (only if total_words > 5000)

### Community 141 - "2026-07-17 — Backend "God File" audit"
Cohesion: 0.22
Nodes (8): 2026-07-17 — Backend "God File" audit, Ceilings applied (from `standards/code-quality.md`), Next step (not taken here), Not flagged, Precedent already in this repo, Priority 1 — Services over 150 lines (business logic, highest value to split), Priority 2 — Controllers over 200 lines, Priority 3 — Swagger/OpenAPI doc files (mechanical, lower value)

### Community 142 - "External Services Handler"
Cohesion: 0.22
Nodes (8): Criterios de calidad, Cuando usar, Decisiones y ramas, Definition of Done, External Services Handler, Flujo obligatorio, Objetivo, Reglas obligatorias

### Community 143 - "Swagger Docs Enforcer"
Cohesion: 0.22
Nodes (8): Criterios de calidad, Cuándo usar, Decisiones y ramas, Definition of Done, Flujo obligatorio, Objetivo, Regla obligatoria, Swagger Docs Enforcer

### Community 144 - "crew session baseline"
Cohesion: 0.22
Nodes (8): Communication, crew session baseline, Document craft, Main-agent and specialist modes, Mandatory triggers, Operating mode, Own the coordination, Process sources

### Community 145 - "10) Stats"
Cohesion: 0.22
Nodes (9): 10) Stats, GET /api/stats/comparative-mom, GET /api/stats/comparative-mom-income, GET /api/stats/expense-volatility, GET /api/stats/income-heatmap, GET /api/stats/income-volatility, GET /api/stats/monthly-forecast, GET /api/stats/net-cash-flow (+1 more)

### Community 146 - "password.js"
Cohesion: 0.25
Nodes (7): { AppError }, authService, changePassword(), forgotPassword(), normalizeOriginCandidate(), resetPassword(), AppError

### Community 147 - "transaction_tag.model.js"
Cohesion: 0.22
Nodes (7): { Model, DataTypes, Sequelize }, TagSchema, { USER_TABLE }, { Model, DataTypes, Sequelize }, { TAG_TABLE }, { TRANSACTION_TABLE }, TransactionTagSchema

### Community 148 - "NNNN — {Decision title in imperative}"
Cohesion: 0.25
Nodes (7): Consequences, Considered alternatives, Context, Decision, Migration notes, NNNN — {Decision title in imperative}, Open coordination points

### Community 149 - "0001 — Adopt logical delete on domain tables via Sequelize paranoid"
Cohesion: 0.25
Nodes (7): 0001 — Adopt logical delete on domain tables via Sequelize paranoid, Consequences, Considered alternatives, Context, Decision, Migration notes, Open coordination points

### Community 150 - "Documentation Maintenance Rules"
Cohesion: 0.25
Nodes (8): ADR lifecycle, Core principles, Doc styling, Documentation Maintenance Rules, Drift detection (manual checklist), What does NOT belong in docs, When to update which doc, Work item lifecycle (stories and requirements)

### Community 151 - "crew automatic role routing (MANDATORY)"
Cohesion: 0.25
Nodes (7): Composition rules, crew automatic role routing (MANDATORY), Default behavior: automatic, Explicit overrides, Mandatory cross-cutting triggers, Ownership map and routing signals, Retired aliases

### Community 152 - "pay_now.js"
Cohesion: 0.29
Nodes (7): { BadRequestError, NotFoundError }, { calculateNextDate }, dayjs, payNowRecurringTransaction(), { sequelize, models }, { shapeRecurringTransaction }, transactionService

### Community 153 - "🧩 Módulo de Categorías"
Cohesion: 0.29
Nodes (7): 🗑️ DELETE /categories?id=:id, 📄 GET /categories, 🧩 Módulo de Categorías, ✏️ PATCH /categories?id=:id, ➕ POST /categories, 🚫 POST /categories/include-in-stats/disable, ✅ POST /categories/include-in-stats/enable

### Community 154 - "Briefs — Project manifestos"
Cohesion: 0.29
Nodes (7): Briefs — Project manifestos, Chaining, Convention, Frontmatter, Hard rules, How it reads, Lifecycle

### Community 155 - "2026-07-14 — Logical delete for domain tables + 90-day purge"
Cohesion: 0.29
Nodes (6): 2026-07-14 — Logical delete for domain tables + 90-day purge, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 156 - "2026-07-15 — Exchange rates: backend-owned BCV integration + Tasas screen"
Cohesion: 0.29
Nodes (6): 2026-07-15 — Exchange rates: backend-owned BCV integration + Tasas screen, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 157 - "2026-07-15 — Backfill historical USDT/Binance rate onto transactions"
Cohesion: 0.29
Nodes (6): 2026-07-15 — Backfill historical USDT/Binance rate onto transactions, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 158 - "2026-07-17 — Comparative MoM: arbitrary date-range comparisons, locale-neutral period boundaries"
Cohesion: 0.29
Nodes (6): 2026-07-17 — Comparative MoM: arbitrary date-range comparisons, locale-neutral period boundaries, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 159 - "2026-07-17 — Exchange rate worker: self-healing sync instead of single daily upsert"
Cohesion: 0.29
Nodes (6): 2026-07-17 — Exchange rate worker: self-healing sync instead of single daily upsert, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 160 - "2026-07-21 — Budget EUR rate_source now actually converts, instead of just labeling"
Cohesion: 0.29
Nodes (6): 2026-07-21 — Budget EUR rate_source now actually converts, instead of just labeling, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 161 - "2026-07-21 — Budget spend-tracking bug fix, per-budget rate source"
Cohesion: 0.29
Nodes (6): 2026-07-21 — Budget spend-tracking bug fix, per-budget rate source, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 162 - "2026-07-22 — Close the analytics-exclusion gap in the stats module"
Cohesion: 0.29
Nodes (6): 2026-07-22 — Close the analytics-exclusion gap in the stats module, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 163 - "2026-07-22 — Cross-currency transfer direction bug and analytics-include false-exclusion"
Cohesion: 0.29
Nodes (6): 2026-07-22 — Cross-currency transfer direction bug and analytics-include false-exclusion, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 164 - "2026-07-30 — Cross-repo parity rule recorded in AGENTS.md"
Cohesion: 0.29
Nodes (6): 2026-07-30 — Cross-repo parity rule recorded in AGENTS.md, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 165 - "2026-08-04 — Weekend/holiday gaps in rate history left unfilled"
Cohesion: 0.29
Nodes (6): 2026-08-04 — Weekend/holiday gaps in rate history left unfilled, Follow-ups, How, Promoted knowledge, What changed, Why

### Community 166 - "12) Debts"
Cohesion: 0.29
Nodes (7): 12) Debts, DELETE /api/debts/{id}, GET /api/debts, PATCH /api/debts/{id}, POST /api/debts, POST /api/debts/{id}/link-transactions, POST /api/debts/{id}/pay

### Community 167 - "8) Recurring Transactions"
Cohesion: 0.29
Nodes (7): 8) Recurring Transactions, DELETE /api/recurring-transactions/{id}, GET /api/recurring-transactions, PATCH /api/recurring-transactions/{id}, POST /api/recurring-transactions, POST /api/recurring-transactions/{id}/pay-now, POST /api/recurring-transactions/trigger

### Community 168 - "budget_controller.js"
Cohesion: 0.33
Nodes (3): budgetService, create(), status()

### Community 169 - "category_group.model.js"
Cohesion: 0.29
Nodes (4): CategoryGroup, CategoryGroupSchema, { Model, DataTypes, Sequelize }, { USER_TABLE }

### Community 170 - "otp_code.model.js"
Cohesion: 0.29
Nodes (4): { Model, DataTypes, Sequelize }, OtpCode, OtpCodeSchema, { USER_TABLE }

### Community 171 - "telegram_session.model.js"
Cohesion: 0.29
Nodes (4): { Model, DataTypes, Sequelize }, TelegramSession, TelegramSessionSchema, { USER_TABLE }

### Community 172 - "pay.js"
Cohesion: 0.33
Nodes (6): { BadRequestError, NotFoundError }, { calcPaidAmount, computeStatus }, { getUsdRateByDate, resolveDateUtc }, payDebt(), { sequelize, models }, getUsdRateByDate()

### Community 173 - "👮 Módulo de Autenticación"
Cohesion: 0.33
Nodes (6): 🔐 GET /auth/me, 👮 Módulo de Autenticación, 🧩 POST /auth/google-login, POST /auth/login, 🚪 POST /auth/logout, 🆕 POST /auth/register

### Community 174 - "graphify reference: query, path, explain"
Cohesion: 0.33
Nodes (5): For /graphify explain, For /graphify path, graphify reference: query, path, explain, Step 0 — Constrained query expansion (REQUIRED before traversal), Step 1 — Traversal

### Community 175 - "Architectural Decision Records (ADRs)"
Cohesion: 0.33
Nodes (6): Architectural Decision Records (ADRs), Convention, Index, Status values, When to write an ADR, Why ADRs

### Community 176 - "Writing — communication craft"
Cohesion: 0.33
Nodes (5): Boundary, Method, Refuse, Rules, Writing — communication craft

### Community 177 - "11) Budgets"
Cohesion: 0.33
Nodes (6): 11) Budgets, DELETE /api/budgets/{id}, GET /api/budgets, GET /api/budgets/status, PATCH /api/budgets/{id}, POST /api/budgets

### Community 178 - "6) Category Groups"
Cohesion: 0.33
Nodes (6): 6) Category Groups, DELETE /api/category-groups/{id}, GET /api/category-groups, PATCH /api/category-groups/{id}, PATCH /api/category-groups/{id}/assign-categories, POST /api/category-groups

### Community 179 - "backfill_transaction_usdt.js"
Cohesion: 0.47
Nodes (5): findRateOnOrBefore(), loadRatesWithUsdt(), { Op }, run(), { sequelize, models }

### Community 180 - "🔐 Autenticación y Seguridad"
Cohesion: 0.40
Nodes (4): 🔐 Autenticación y Seguridad, 📘 Documentación Técnica de la API - Wallets Backend, 🧩 Formato de Error Estándar, 🔑 Token

### Community 181 - "🏦 Módulo de Cuentas"
Cohesion: 0.40
Nodes (5): 🗑️ DELETE /accounts?id=:id, 📄 GET /accounts, 🏦 Módulo de Cuentas, ✏️ PATCH /accounts?id=:id, ➕ POST /accounts

### Community 182 - "🤖 Módulo de Telegram"
Cohesion: 0.40
Nodes (5): 🗑️ DELETE /telegram/session, ✅ GET /telegram/exists, 📄 GET /telegram/session, 🤖 Módulo de Telegram, 🔗 POST /telegram/link

### Community 183 - "Requirements — Technical work items"
Cohesion: 0.40
Nodes (5): Lifecycle, Requirement template, Requirements — Technical work items, Rules, Structure

### Community 184 - "Stories — Functional work items"
Cohesion: 0.40
Nodes (5): Lifecycle, Rules, Stories — Functional work items, Story template, Structure

### Community 185 - "14) Telegram"
Cohesion: 0.40
Nodes (5): 14) Telegram, DELETE /api/telegram/session, GET /api/telegram/exists, GET /api/telegram/session, POST /api/telegram/link

### Community 186 - "4) Accounts"
Cohesion: 0.40
Nodes (5): 4) Accounts, DELETE /api/accounts?id={id}, GET /api/accounts, PATCH /api/accounts?id={id}, POST /api/accounts

### Community 187 - "5) Categories"
Cohesion: 0.40
Nodes (5): 5) Categories, DELETE /api/categories?id={id}, GET /api/categories, PATCH /api/categories?id={id}, POST /api/categories

### Community 188 - "graphify reference: add a URL and watch a folder"
Cohesion: 0.50
Nodes (3): For /graphify add, For --watch, graphify reference: add a URL and watch a folder

### Community 189 - "graphify reference: commit hook and native CLAUDE.md integration"
Cohesion: 0.50
Nodes (3): For git commit hook, For native CLAUDE.md integration, graphify reference: commit hook and native CLAUDE.md integration

### Community 190 - "graphify reference: incremental update and cluster-only"
Cohesion: 0.50
Nodes (3): For --cluster-only, For --update (incremental re-extraction), graphify reference: incremental update and cluster-only

### Community 191 - "Documentation Index"
Cohesion: 0.50
Nodes (4): Documentation Index, Documentation trees, Layer-specific entry points, Routing table

### Community 192 - "Work — Historical log (evidence, never truth)"
Cohesion: 0.50
Nodes (4): Authority contract, Convention, Entry format, Work — Historical log (evidence, never truth)

### Community 195 - "Accepted deviations from the crew documentation standard"
Cohesion: 0.67
Nodes (3): Accepted deviations from the crew documentation standard, Convention, Registry

### Community 196 - "Proposals — Ownerless ideas"
Cohesion: 0.67
Nodes (3): Convention, Lifecycle, Proposals — Ownerless ideas

## Knowledge Gaps
- **1184 isolated node(s):** `{ readFileSync, readdirSync, writeFileSync, existsSync, statSync }`, `{ execSync }`, `{ join, relative, dirname, sep }`, `args`, `csv` (+1179 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `models` connect `sequelize.js` to `stats_service.js`, `transactions/summary.js`, `recurring/crud.js`, `transfer.js`, `build_exports.js`, `{ Sequelize }`, `budgets/crud.js`, `recurring_worker_service.js`, `tag_service.js`, `exchange_rate_service.js`, `auth_handler.js`, `link_transactions.js`, `password_reset.js`, `email_change.js`, `pay_now.js`, `category_service.js`, `debts/crud.js`, `category_group_service.js`, `account_service.js`, `services/auth/google.js`, `goals.js`, `credentials.js`, `auth_service.js`, `pay.js`, `backfill_transaction_usdt.js`, `soft_delete_purge_service.js`, `transaction_service.js`, `agenda_service.js`, `analytics_group_filter.js`, `budgets/status.js`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `express`, `package.json`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `setupModels()` connect `setupModels` to `savings_goal.model.js`, `category_group.model.js`, `otp_code.model.js`, `telegram_session.model.js`, `sequelize.js`, `models/index.js`, `debt.model.js`, `transaction.model.js`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `{ readFileSync, readdirSync, writeFileSync, existsSync, statSync }`, `{ execSync }`, `{ join, relative, dirname, sep }` to the rest of the system?**
  _1184 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `stats_service.js` be split into smaller, more focused modules?**
  _Cohesion score 0.08182349503214495 - nodes in this community are weakly interconnected._
- **Should `transactions/summary.js` be split into smaller, more focused modules?**
  _Cohesion score 0.11336032388663968 - nodes in this community are weakly interconnected._
- **Should `kiro-guard-code-quality.js` be split into smaller, more focused modules?**
  _Cohesion score 0.07329462989840348 - nodes in this community are weakly interconnected._