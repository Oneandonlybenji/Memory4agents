# Finance Card Management Service Checklist

Created: 2026-06-06

This checklist tracks the work required to turn Finance card management from a mock-only sandbox surface into a production-ready, provider-neutral card program service. It is intentionally open: do not mark runtime proof complete until authenticated backend probes, row counts, provider sandbox evidence, and source metadata exist.

Research companion: [Card Management Systems Best Practices Research](../research/card-management-systems-best-practices-2026-06-06.md).

## Current Repo State

- [x] Baseline confirmed on 2026-06-06: `apps/finance-app/src/app/pages/sandbox-finance/CardManagementPage.tsx` previously used local `mockCards`, `mockTransactions`, local `useState`, and local add/edit/delete/freeze/unfreeze handlers.
- [x] Replaced the mock-only card page path with backend-backed calls to `fetchFinanceCards`, `issueFinanceCard`, `freezeFinanceCard`, `unfreezeFinanceCard`, `terminateFinanceCard`, and `updateFinanceCardSpendControls`.
- [x] Updated `apps/finance-app/src/app/finance_components/CardModal.tsx` so new cards are provider-assigned physical or virtual cards and do not require locally entered card numbers.
- [x] Confirmed durable Finance contracts currently cover snapshot reads, employee expenses, approvals, report exports, tax exports, runtime status, and snapshot ingestion.
- [x] Baseline confirmed no Finance card issuing, card authorization, card transaction, lifecycle event, or provider webhook route existed in `@wa-aas/finance-contracts` or the App Shell Finance controller before this checklist pass.
- [x] Record current browser proof that `/finance/card-management` remains a controlled preview/sandbox route before backend promotion: `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --project desktop-chrome --grep "keeps card management preview-gated"` redirects the route to `/finance/` without staged access.

## P0: Safe Service Foundation

### Provider Selection And Compliance

- [x] Select an issuing provider or document the provider-neutral adapter boundary for the first implementation.
- [x] Record provider sandbox credentials owner, rotation procedure, and environment variable names without storing secrets in the repo.
- [x] Define webhook signing verification, replay defense, idempotency keys, raw payload retention, and retry handling.
- [x] Write a PCI scope statement for Finance card management that prohibits PAN, CVV, PIN, and sensitive authentication data storage in WA-AAS.
- [x] Document whether the selected provider or WA-AAS owns KYC/KYB, cardholder terms, cardholder support, fulfillment, disputes, and chargeback operations.
- [x] Define real-time authorization SLA, timeout fallback, provider outage behavior, and a manual incident override path.

### Data Model

- [x] Add `finance_cards` with tenant/workspace scoping, provider card ID, cardholder ID, card type, network, masked display, last four, expiry month/year, status, replacement links, and metadata.
- [x] Add `finance_card_spend_controls` with cardholder, card, category, country, amount, interval, card-present/card-not-present, virtual-card, single-use, active window, and precedence fields.
- [x] Add `finance_card_authorizations` with provider authorization ID, card ID, merchant, amount, currency, requested amount, approved amount, status, decision, decline reason, provider outcome reason, and event timestamps.
- [x] Add `finance_card_transactions` with provider transaction ID, linked authorization, cleared amount, fees, refund/dispute/chargeback state, settlement timestamps, and reconciliation keys.
- [x] Add `finance_card_lifecycle_events` with immutable status, replacement, activation, suspension, termination, expiration, and cardholder-support events.
- [x] Add `finance_card_audit_events` with tenant/workspace scope, card/provider links, event type, actor type/email, reason, raw payload hash, metadata, and immutable timestamp.
- [x] Add `finance_card_webhook_events` with provider, event ID, event type, signature status, idempotency key, raw payload hash, processing status, normalized entity links, and retry/error state.
- [x] Add backend migration and schema-catalog entries for every new table. Follow-up repairs added `V119__add_finance_card_authorization_events.sql` and `V120__repair_finance_card_transaction_reconciliation_columns.sql` because the current launch Postgres history showed `V116` applied before `finance_card_authorization_events` and the expanded transaction reconciliation columns existed in that migration source.
- [x] Add provider-backed or sandbox seed rows for every new table.
- [x] Require row-count verification for each new table before any runtime item is marked complete: `bun run quality:finance-card-runtime` now fails by default unless every Finance card table row count is collected and meets the minimum.

### Security And Audit

- [x] Enforce no PAN/CVV/PIN storage in database schema, API contracts, frontend types, and targeted tests.
- [x] Prove no PAN/CVV/PIN leakage in logs, generated artifacts, runtime responses, and browser screenshots: expanded `bun scripts/quality/check-finance-card-runtime-proof.mjs --execute-card-commands --skip-provider-evidence --browser-artifact-dir test-results --docker-log-container wa-aas-backend-run-69a2e5633dca --json` scanned runtime responses, persisted card rows, generated Playwright artifacts, saved PNG screenshots, and backend Docker logs with no findings.
- [x] Limit frontend display to masked card data, last four, brand/network, status, cardholder, and provider-neutral metadata.
- [x] Store token references and provider IDs only; provider-specific payloads stay in backend metadata or raw webhook storage with access controls.
- [x] Add Finance card-admin RBAC for issue, freeze, unfreeze, terminate, replace, and control-update commands.
- [x] Require an immutable audit log for every issue, freeze, unfreeze, terminate, replacement, spend-control update, webhook ingestion, and authorization decision.
- [x] Add sensitive-field policy entries to `@wa-aas/finance-contracts` for cardholder identity, card metadata, authorization merchant data, webhook metadata, and export/report fields.

### Backend Contracts

- [x] Extend `@wa-aas/finance-contracts` with provider-neutral card-management routes, request/response schemas, compatibility rules, and sensitive-field policies.
- [x] Add session-authenticated read routes under `/backend/finance/cards` for card list, card detail, spend controls, lifecycle events, authorizations, and transactions.
- [x] Wire card list/detail service reads to `FinanceCardRepository` in integrated mode, with provider-neutral sandbox fallback only when Finance seeded fallback is enabled.
- [x] Return persisted integrated card detail history for authorizations, transactions, lifecycle events, and webhook events.
- [x] Add write routes for issue card, freeze card, unfreeze card, terminate card, replace card, update spend controls, and annotate lifecycle events.
- [x] Route integrated freeze/unfreeze/terminate status commands through persisted card status updates plus scoped lifecycle event inserts.
- [x] Route integrated spend-control updates through scoped `finance_card_spend_controls` replacement plus lifecycle evidence.
- [x] Add provider webhook ingestion routes under `/backend/finance/cards/webhooks/{provider}` or an equivalent versioned route.
- [x] Persist card webhook ingestion through `finance_card_webhook_events` in repository-backed mode, with replay checks by provider event ID and idempotency key.
- [x] Add real-time authorization routes or provider webhook handlers under `/backend/finance/card-authorizations`.
- [x] Emit platform events: `finance.card.issued`, `finance.card.status_changed`, `finance.card.spend_control_updated`, `finance.card.authorization_received`, `finance.card.authorization_decided`, and `finance.card.webhook_ingested`.
- [x] Keep provider-specific fields in backend metadata and out of public frontend contracts unless explicitly allowlisted.

## P1: Operational Behavior

### Spend Controls

- [x] Support spend controls by cardholder, card, merchant category, merchant country, amount, interval, card presence, virtual-card policy, and single-use policy.
- [x] Define precedence when cardholder, card, provider default, and emergency controls overlap.
- [x] Persist configured spend-control updates with cardholder/card scope, merchant category, merchant country, amount, interval, card presence, virtual-card, single-use, active, and priority fields.
- [x] Persist both configured controls and evaluated-control IDs for each integrated authorization decision.
- [x] Show declined-control reason in backend and frontend history without exposing sensitive provider payloads.

### Real-Time Authorization

- [x] Ingest provider authorization events idempotently and store the immutable raw-event hash plus normalized authorization row.
- [x] Evaluate card status, cardholder status, spend controls, funding posture, merchant rules, and manual risk overrides.
- [x] Return approve/decline decisions within provider SLA and persist timeout/fallback outcomes.
- [x] Store normalized decline reasons and provider outcome reasons.
- [x] Keep every received, evaluated, approved, declined, timed-out, reversed, expired, and captured authorization event in immutable history.

### Lifecycle Management

- [x] Implement activation, suspension/freeze, unfreeze, termination, and expiration state transitions as backend commands.
- [x] Implement lost/stolen replacement with original-card cancellation or termination, new provider card ID, replacement link, and audit event.
- [x] Implement expired/damaged replacement with provider-specific same-PAN/new-PAN behavior hidden behind neutral metadata.
- [x] Add expiring-card reminders, owner assignment, and runbook escalation.
- [x] Prevent frontend direct status edits; every status change must go through backend RBAC and audit.

### Reconciliation

- [x] Reconcile provider authorizations, cleared transactions, refunds, disputes, chargebacks, Finance transactions, employee expenses, and Finance reports.
- [x] Add reconciliation status, unmatched rows, duplicate detection, source metadata, and correction workflow.
- [x] Update Finance reports to expose card spend only after backend reconciliation and sensitive-column review.
- [x] Add employee-expense linkage for card transactions that require receipt collection or approval.

## P2: Production Hardening

### Provider Operations

- [x] Implement dispute and chargeback ingestion, status updates, evidence tracking, and report visibility.
- [x] Implement refund handling and link refunds back to original authorization and transaction records.
- [x] Implement negative-balance, funding, or reserve warning event handling where the selected provider supports it.
- [x] Implement provider report export hooks and durable download audit.
- [x] Add card-program support runbooks for lost card, stolen card, suspicious authorization, provider outage, webhook backlog, dispute, negative balance, and cardholder escalation.

### Monitoring And Alerting

- [x] Add metrics for webhook lag, webhook failures, authorization latency, timeout rate, decline rate, spend-control decline rate, reconciliation gaps, dispute volume, and stale provider syncs.
- [x] Add alerts with owners, severity, routing, escalation, and rollback guidance.
- [x] Add dashboard or support lookup for card state, recent events, webhook health, and reconciliation gaps.

### Promotion And Rollout

- [x] Keep `/finance/card-management` in sandbox or controlled preview until backend data, RBAC, audit, and no-PAN proof exist.
- [x] Add controlled preview route readiness notes to Finance route contracts before exposing it in standard navigation.
- [ ] Run staging with provider sandbox webhooks, seeded test cards, and realistic authorization events before production credentials are configured.
- [ ] Record deployment target, provider sandbox event IDs, row counts, authenticated probes, and source metadata before marking card management ready.
- [x] Add rollback plan for disabling card write commands while keeping read-only card history visible.

## Required Tests

- [x] Contract tests for every new Finance card route, payload versioning rule, sensitive-field policy entry, and platform event.
- [x] Backend repository tests for tenant/workspace scoping and row-level access.
- [x] Backend service tests for idempotent webhooks, status transitions, replacement flows, spend-control precedence, authorization decisions, and audit event creation.
- [x] Backend service tests proving integrated card list/detail reads and freeze lifecycle writes use the persisted card repository instead of local sandbox state.
- [x] Backend service and repository tests proving card webhook ingestion persists through the repository and replays by provider event ID or idempotency key.
- [x] Backend service and repository tests proving integrated spend-control updates persist through `finance_card_spend_controls` and append lifecycle evidence.
- [x] Backend service and repository tests proving integrated authorization decisions persist raw hashes, evaluated-control IDs, decline reasons, provider outcome reasons, and idempotent replay behavior.
- [x] Backend service tests proving authorization decisions evaluate cardholder status, funding status, card presence, merchant rules, manual risk overrides, and single-use control history.
- [x] Backend service tests proving interval spend controls include approved prior authorization history for monthly budget enforcement.
- [x] Backend service and contract tests proving provider authorization decision deadlines persist timeout fallback declines with provider outcome reasons and audit metadata.
- [x] Backend service, repository, contract, and seed tests proving `finance_card_authorization_events` stores immutable received/evaluated/final decision history, timeout fallback events, and all required event-type names without provider payload bodies.
- [x] Backend service and contract tests proving activate, freeze/suspend, unfreeze, expire, and terminate card lifecycle commands are route-contracted, persisted, and lifecycle/audit logged.
- [x] Backend service and contract tests proving expiring-card reminders include owner assignment and runbook escalation metadata.
- [x] Static seed coverage test proving provider-neutral sandbox rows exist for every Finance card program table without full card-number seed data.
- [x] Backend service and repository tests proving integrated card detail returns persisted authorization decline reasons, provider outcome reasons, transaction reconciliation status, lifecycle evidence, and webhook history.
- [x] Backend service and repository tests proving card admin commands, provider webhook ingestion, and authorization decisions append immutable card audit events without provider payload bodies.
- [x] Backend service, repository, contract, and seed tests proving card transaction reconciliation includes source metadata, duplicate/correction summary, refund/dispute/chargeback markers, employee-expense receipt linkage, and report exposure only after sensitive-column review.
- [x] Backend service, repository, and provider-fixture tests proving dispute, chargeback, refund, funding-warning, and report-export provider webhooks normalize to neutral metadata, persist signed webhook/audit evidence, and update matching card transaction status/linkage when applicable.
- [x] Backend service and contract tests proving card-program operations expose persisted metrics, alert routing/rollback guidance, and masked support lookup without PAN data.
- [x] Provider-adapter tests using sandbox fixtures for Stripe, Marqeta, Adyen, or the selected provider.
- [x] Frontend tests proving the card-management page no longer mutates local mock-only state when live mode is expected.
- [x] Playwright smoke for card list, card detail, freeze, unfreeze, spend-limit edit, declined authorization display, and no full card-number leakage.
- [x] Static scan or targeted assertion proving PAN/CVV/PIN strings are absent from contracts, schema, frontend state, and targeted source surfaces.
- [x] Runtime assertion proving PAN/CVV/PIN strings are absent from responses, logs, persisted rows, generated artifacts, and screenshots.

## Runtime Proof Gate

Do not check these rows until the feature is implemented and verified against a running backend.

Current gate state on 2026-06-06: local launch Postgres was repaired with `V119__add_finance_card_authorization_events.sql` and `V120__repair_finance_card_transaction_reconciliation_columns.sql`, then seeded with the token-only Finance card seed including approved and declined authorization rows. `bun scripts/quality/check-finance-card-runtime-proof.mjs --execute-card-commands --skip-provider-evidence --browser-artifact-dir test-results --docker-log-container wa-aas-backend-run-69a2e5633dca --json` passed against a one-off backend run with `FLYWAY_DATASOURCES_DEFAULT_ENABLED=false`, proving authenticated session/card/detail probes, command audit/lifecycle row changes, row counts, persisted-row no-PAN checks, runtime-response no-PAN checks, generated Playwright artifact scans, saved PNG screenshot scans, and backend Docker log scans. `WA_AAS_E2E_NO_WEBSERVER=1 FINANCE_LIVE_BACKEND_ORIGIN=http://127.0.0.1:8080 node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts --project desktop-chrome --grep "card-management"` also passed, proving the live card-management browser flow renders the card list, declined authorization, freeze/unfreeze, spend-limit edit, and no known full-card-number text in the page or saved screenshot. The normal backend/Flyway path is still blocked by duplicate migration version `113` across the combined Flyway locations, and provider sandbox IDs, staging target metadata, non-seeded mode, and approved secret-storage flags remain open.

Abandoned on 2026-06-06 at user request. Stop state: `apps/app-shell-next/platform-ops/scripts/quality/check-finance-card-runtime-proof.mjs` has been extended to syntax-check with an ingestion-token authorization-effect probe path, but that new spend-control authorization-effect path was not runtime-verified before stopping. No backend or Finance app server was left running. Resume from the unchecked rows below, starting with a clean backend run, the duplicate Flyway `113` repair, and then provider/staging evidence.

- [x] Authenticated `GET /backend/session/check` proof captured for the test user: `test@test.com` returned HTTP `200` with `globalRole=admin`, `planTier=enterprise`, `accessStatus=active`, organization/workspace IDs, and active memberships in the runtime proof gate.
- [ ] Authenticated `GET /backend/finance/cards` proof captured with source metadata and non-seeded mode.
- [x] Authenticated card detail probe captured with masked display only and no PAN/CVV/PIN: runtime detail returned `sourceSystem=finance-card-program-tables`, `maskedDisplay="**** **** **** 7304"`, `lastFour="7304"`, authorization events, transaction reconciliation, lifecycle events, webhook events, and audit events.
- [x] Authenticated freeze/unfreeze command proof captured with RBAC, audit event, and database row change: runtime gate executed freeze/unfreeze as `test@test.com`, both returned HTTP `200`, and lifecycle/audit row counts increased from `4` to `7`.
- [ ] Authenticated spend-control update proof captured with audit event and authorization effect.
- [ ] Provider sandbox webhook proof captured with event ID, signature verification, idempotency behavior, and normalized database rows.
- [ ] Provider sandbox authorization proof captured with received, decided, and final provider outcome events.
- [x] Row counts recorded for `finance_cards`, `finance_card_spend_controls`, `finance_card_authorizations`, `finance_card_authorization_events`, `finance_card_transactions`, `finance_card_lifecycle_events`, `finance_card_audit_events`, and `finance_card_webhook_events`: after expanded live runtime and browser command proof, local counts were `1`, `1`, `2`, `8`, `1`, `22`, `22`, and `1`, respectively.
- [x] Browser smoke captured for card list, detail, command flows, declined authorization display, and no full card-number leakage: `WA_AAS_E2E_NO_WEBSERVER=1 FINANCE_LIVE_BACKEND_ORIGIN=http://127.0.0.1:8080 node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts --project desktop-chrome --grep "card-management"` passed and saved `test-results/.../card-management-live.png`.
- [ ] Staging or production flags recorded with seeded fallback disabled and provider credentials configured through approved secret storage.

## Verification Commands To Add

- [x] `bun test src/index.test.ts` from `libraries/contracts/finance`.
- [x] `bun --cwd apps/finance-app/src/app test finance-api-contract.test.ts`.
- [x] `bun --cwd apps/finance-app/src/app test finance-card-management.test.ts`.
- [x] `bun --cwd apps/finance-app/src/app test route-visibility.test.ts`.
- [x] `bun run --cwd apps/finance-app/src/app check-types`.
- [x] Backend focused service test: `./gradlew :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --no-build-cache` from `services/chat/chat-gateway`.
- [x] Backend focused service test covering persisted card read/write wiring: `./gradlew :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --no-build-cache -Dkotlin.incremental=false --no-daemon` from `services/chat/chat-gateway`.
- [x] Security startup validation test: `./gradlew :app-shell:test --tests chat.gateway.security.SecurityRuntimeStartupValidatorTest --no-build-cache` from `services/chat/chat-gateway`.
- [x] Backend focused repository test for persisted card table scope, lifecycle inserts, and webhook idempotency keys: `./gradlew :app-shell:test --tests chat.gateway.finance.JdbcFinanceCardRepositoryTest --no-build-cache -Dkotlin.incremental=false --no-daemon` from `services/chat/chat-gateway`.
- [x] Backend focused persisted card service/repository test: `./gradlew :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.finance.JdbcFinanceCardRepositoryTest --no-build-cache -Dkotlin.incremental=false --no-daemon` from `services/chat/chat-gateway`.
- [x] Provider webhook fixture adapter test: `./gradlew :app-shell:test --tests chat.gateway.finance.FinanceCardProviderWebhookNormalizerTest --no-build-cache -Dkotlin.incremental=false --no-daemon` from `services/chat/chat-gateway`.
- [x] Backend focused controller runtime test for persisted card tables and HTTP route behavior.
- [x] Provider webhook fixture test command once provider adapter exists.
- [x] Playwright card-management smoke command once the route is backend-backed: `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --project desktop-chrome --grep "manages cards"` from the repo root.
- [x] Playwright route-gate smoke command proving card management stays preview-gated without staged access: `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts --project desktop-chrome --grep "keeps card management preview-gated"` from the repo root.
- [x] Playwright live-backend card-management smoke command: `WA_AAS_E2E_NO_WEBSERVER=1 FINANCE_LIVE_BACKEND_ORIGIN=http://127.0.0.1:8080 node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts --project desktop-chrome --grep "card-management"` from the repo root.
- [x] Finance card runtime proof gate added: `bun run quality:finance-card-runtime` requires authenticated probes, card table row counts, persisted-row no-PAN scans, provider sandbox IDs, staging target metadata, and artifact/log no-PAN scans before the remaining runtime rows can be checked. Local expanded proof passed with `bun scripts/quality/check-finance-card-runtime-proof.mjs --execute-card-commands --skip-provider-evidence --browser-artifact-dir test-results --docker-log-container wa-aas-backend-run-69a2e5633dca --json`.
