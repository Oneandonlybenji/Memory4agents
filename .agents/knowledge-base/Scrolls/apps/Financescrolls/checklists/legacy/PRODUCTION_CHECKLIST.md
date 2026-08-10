# Finance Production Checklist

This checklist tracks the remaining work to promote `apps/finance-app`, the finance backend surface, and finance-owned service packages to production.

## Status

- Current module status: `transitional`
- Initial GA surface: dashboard, bank accounts, cash flow, ledger/log, vendors, runtime status, and snapshot ingestion
- Backend API owner: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/finance`
- Finance app owner: `apps/finance-app`
- Finance package owner: `packages/libraries/contracts/finance`
- Operator script owner: `services/finance-app/personal-db/scripts/finance`

## Wrap-Up: Remaining Production Work

- [ ] Run staging desktop/mobile QA and a deployed staging smoke test with real platform prerequisites loaded.
- [ ] Finish finance UI visibility gating so shell permissions, backend enforcement, and route visibility use the same finance role model.
- [ ] Replace the operator-only ingestion CLI with a scheduled upstream ingestion job, plus retry/dead-letter diagnostics.
- [ ] Decide the production fate of `token-manager`, `bill-boy`, and `front-man`; either promote them through governance/CI or keep them documented as local utilities.
- [ ] Persist billing/token/receivables workflows through backend-owned repositories before promoting those finance surfaces.
- [ ] Wire production alerting and dashboards for ingestion, snapshots, API failures, and route-load failures.
- [ ] Complete the ops runbook and signoff criteria, including token rotation, rollback rehearsal, and module-catalog promotion requirements.
- [ ] Unblock backend Gradle/KSP verification and run the finance service and migration tests.
- [ ] Run remaining service smoke scripts and finance e2e tests.

## App Surface

- [x] Create this production checklist in the finance app docs.
- [x] Hide non-ready finance routes from the primary app navigation and command palette.
- [x] Add route-readiness regression coverage for production navigation surfaces.
- [x] Keep direct URLs for preview routes available only for staged rollout, QA, or admin-controlled access.
- [x] Decide whether `/finance/log` is part of the true GA MVP or should move to preview.
  - Decision: keep `/finance/log` in the initial GA MVP because it is read-only, backend-backed through the same overview/accounts data dependencies as the GA dashboard and bank-account routes, session-required, and fallback-disabled.
- [x] Remove or gate sandbox-migrated surfaces from production navigation: income, expenses, invoices, card management, board pages, finance tools, and memory.
- [x] Add route-level UI states for integrated, stale, unavailable, unauthorized, and no-snapshot responses.
- [ ] Run the desktop/mobile QA matrix from `QA_CHECKLIST.md` against staging.

## API And Contracts

- [x] Lock the production API contract to `GET /overview`, `GET /accounts`, `GET /cash-flow`, `GET /vendors`, `GET /status`, and `PUT /snapshot`.
- [x] Keep `employees`, `approvals`, `reports`, and report-export endpoints marked preview until audited workflows are production-owned.
- [x] Replace string-based frontend/backend drift checks with a typed shared schema or generated client contract.
- [x] Add explicit compatibility/versioning rules for finance payload evolution.
- [x] Add contract tests for sensitive fields exposed by vendors, exports, employees, and approvals before those routes can leave preview.

## Backend And Security

- [x] Restrict production snapshot writes to machine-token ingestion only.
- [x] Finalize one finance permission model for `viewer`, `ingestion`, `approver`, and `admin`.
- [ ] Align shell app permissions, backend enforcement, and UI visibility for finance roles.
  - Partial: shell owner/admin defaults and backend enforcement now use `FinanceAccessPolicy`; finance UI visibility still needs session-permission gating.
- [x] Keep seeded fallback disabled in production.
- [x] Keep finance testing banners disabled in production.
- [x] Require a managed `FINANCE_INGESTION_TOKEN` of at least 32 characters for integrated deployments.
- [x] Add rate-limit and audit review for repeated failed ingestion-token attempts.

## Ingestion And Data

- [ ] Build the real scheduled upstream ingestion job; the current ingestion script is an operator CLI.
- [x] Validate snapshots before replacement and return a clear validation report.
- [x] Add lineage metadata for source system, source export id, ingestion run id, and snapshot timestamp.
  - Implemented through the snapshot API model, validation, persistence migration, runtime status readback, workflow/outbox identity, platform event metadata, operator CLI flags/env, raw-export adapter, runbook, and schema-pack artifacts.
- [ ] Add retry visibility, dead-letter visibility, and operator diagnostics around Temporal/outbox ingestion.
- [ ] Run finance schema-pack smoke checks against staging with platform prerequisites loaded.
- [ ] Define rollback criteria for bad snapshots and rehearse re-ingesting the last known-good export.

## Service Packages

- [ ] Decide whether `token-manager`, `bill-boy`, and `front-man` remain local utilities, become service-run tools, or become deployed services.
- [ ] Add chosen finance services to module catalog, workspace/package governance, and CI checks.
- [ ] Persist token spend, billing ledger, invoices, receivables, and credit recommendations through backend-owned repositories before production use.
- [ ] Add payment provider, accounting sync, and collection adapters only behind audited backend workflows.
- [ ] Document service boundaries so finance app code never imports service implementation code directly.

## Packages

- [x] Keep `@wa-aas/finance-contracts` as the canonical finance route and API contract package.
- [x] Replace generic `@wa-aas/content-finance` placeholders with real normalized finance model fields.
- [x] Keep package exports source-linked until the repo adopts built package artifacts for production.
- [x] Add package-level test coverage for any new finance schema compatibility helpers.

## Observability And Operations

- [ ] Route `finance.ingestion.*`, `finance.snapshot.*`, and `finance.route.load_failed` into production alerting.
- [ ] Add dashboards for snapshot freshness, ingestion latency, finance API failure rate, and frontend route failures.
- [ ] Add a deployed staging smoke test covering auth, route load, runtime status, and one known snapshot-backed value.
  Monthly closeout 2026-06-05: no deployed Finance staging host or credentials were available in this workspace. This remains an external staging blocker; local checks are not deployed-staging proof.
- [ ] Document token rotation, stale snapshot triage, unavailable snapshot triage, and rollback in the runbook.
- [ ] Add production signoff criteria before changing `module-catalog.yml` from `transitional`.

## Verification

- [x] `bun test apps/finance-app/src/app/route-visibility.test.ts apps/finance-app/src/app/finance-ga-route-smoke.test.ts apps/finance-app/src/app/route-contract.test.ts`
- [x] `bun test apps/finance-app/src/app`
- [x] `bun run --cwd apps/finance-app check-types`
- [x] `bun test packages/libraries/contracts/finance/src/index.test.ts packages/libraries/content/finance/src/index.test.ts`
- [x] `bun test services/finance-app/personal-db/scripts/finance/ingest-snapshot.test.ts services/finance-app/personal-db/scripts/finance/snapshot-adapter.test.ts`
- [x] `bun test packages/libraries/contracts/finance/src/index.test.ts apps/finance-app/src/app/finance-api-contract.test.ts apps/finance-app/src/features/finance/api.test.ts apps/finance-app/src/app/logic/runtime-status.test.ts apps/finance-app/src/app/logic/query-state.test.ts apps/finance-app/src/app/observability/platform-events.test.ts`
- [x] `bun run --cwd packages/libraries/contracts/finance check-types`
- [x] `bun run --cwd apps/finance-app schema:postgres`
- [x] `git diff --check`
- [ ] `node services/finance-app/token-manager/scripts/smoke-test.js`
- [ ] `node services/finance-app/bill-boy/scripts/smoke-test.js`
- [ ] `node services/finance-app/front-man/scripts/smoke-test.js`
- [ ] `./gradlew test --tests chat.gateway.finance.FinanceServiceTest` from `services/chat-app/chat-gateway`
  - Blocked on 2026-05-25: `:app-shell:kspKotlin` missing-output setup was fixed, but Gradle still exits before tests because the daemon receives a stop command or cannot clean generated build output. This also blocks `./gradlew --no-daemon :app-shell:test --tests chat.gateway.http.ratelimit.ApiRateLimitFilterTest`; `./gradlew --no-daemon :app-shell:clean :app-shell:test --tests chat.gateway.finance.FinanceServiceTest` fails deleting `services/App-Shell/app-shell/build`.
  - Still blocked on 2026-05-26: running from `services/chat-app/chat-gateway`, `./gradlew --no-daemon :app-shell:test --tests chat.gateway.finance.FinanceServiceTest --tests chat.gateway.migration.AppShellMigrationResourceTest` reached `:app-shell:compileKotlin` but failed before tests because Gradle could not access `build/classes/kotlin/main/chat/gateway/auth/login/UserRepository$insertUser$1.class`.
- [ ] `bun run test:e2e:finance`
