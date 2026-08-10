# Finance App Finish Checklist

Generated from the finance data gap audit on 2026-06-04 and refreshed from the Finance finish review. This checklist tracks the work needed for the Finance app to be fully working as intended with live data, production runtime posture, and promotion decisions recorded.

Current checkout refresh 2026-06-11: the app remains transitional. Root `build --dry-run` currently fails before plan output on the `game` and `sandbox` filters, so no fresh finance build/runtime proof was gathered in this pass. Keep the remaining 11 open rows focused on real snapshot ingestion, status/row-count proof, live backend browser smoke, export/download proof, route promotion or gating, and scheduled source evidence.

## Evidence Summary

- Finance GA frontend routes are backend-backed for overview, accounts, cash flow, ledger, and vendors.
- Finance preview write surfaces exist for expense submissions, approvals, report exports, and export downloads.
- Snapshot ingestion writes the reporting/account/transaction/cash-flow/vendor tables and runtime status reports integrated, seeded, stale, or unavailable mode.
- Production startup guardrails require enabled ingestion, disabled seeded fallback, disabled testing banner, and a 32-character ingestion token when finance integrations are enabled.
- Local Docker proof on 2026-06-04 used organization `9f670186-97c6-4a5e-bebd-699afb1ae046` and workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.
- Local dev still has `FINANCE_SEEDED_FALLBACK_ENABLED=true` and `FINANCE_TESTING_BANNER_ENABLED=true`; that is acceptable only for local proof and does not satisfy production/staging posture.

## Completed In This Pass

- [x] Captured the finance data gaps as a repo checklist.
- [x] Refreshed local Bun workspace links well enough to run the finance app package-scoped tests from `apps/finance-app/src/app`.
- [x] Verified Finance package contract/runtime surface with `bun --cwd apps/finance-app/src/app test route-contract.test.ts finance-api-contract.test.ts route-visibility.test.ts finance-write-surfaces.test.ts logic/runtime-status.test.ts observability/platform-events.test.ts operatingMode.test.ts` on 2026-06-04: 49 pass, 0 fail.
- [x] Updated App Domain finance API inventory to include implemented read, workflow write, report export, status, and snapshot ingestion routes.
- [x] Added backend test coverage so App Domain finance route inventory drift is caught.
- [x] Fixed Finance Scrolls runbook path/config drift for `libraries/contracts/finance`, `services/finance/personal-db/scripts/finance`, and `finance.integrations.*`.
- [x] Linked this checklist from `apps/finance-app/scrolls/README.md`.
- [x] Added Finance reduced-motion and forced-colors CSS handling in `apps/finance-app/src/style/app.css`.
- [x] Fixed the bank account detail slide-over so Escape closes the dialog on desktop and mobile.
- [x] Added recurring live-backend browser proof: `scripts/e2e/finance-live-backend-smoke.spec.ts` and `scripts/testing/playwright.finance-live.config.ts`.
- [x] Added `test:e2e:finance:live` to the root package scripts.
- [x] Moved the standard Finance Playwright smoke to the built-server path so `test:e2e:finance` is no longer blocked by the dev-server readiness timeout.
- [!] Backend Gradle route-inventory test execution was previously attempted through `services/chat/chat-gateway/gradlew`; Gradle failed before assertions while deleting/generated Kotlin build outputs under `services/App-Shell/app-shell/build`.

## Finish Gate 1: Production Runtime Posture

- [ ] Configure production/staging finance flags to the real-data posture:
  - `FINANCE_INTEGRATIONS_ENABLED=true`
  - `FINANCE_INGESTION_WRITE_ENABLED=true`
  - `FINANCE_SEEDED_FALLBACK_ENABLED=false`
  - `FINANCE_TESTING_BANNER_ENABLED=false`
  - `FINANCE_INGESTION_TOKEN` set to at least 32 characters
- [x] Confirm code-level production guardrails exist: `SecurityRuntimeStartupValidator` rejects unsafe enabled Finance integrations and the prod/default config uses `seeded-fallback-enabled=false` and `testing-banner-enabled=false`.
- [x] Confirm seeded/offline fallback remains controlled by runtime status and Finance operating-mode tests.
- [ ] Record the exact production or staging deployment target where the finance flags were verified.

## Finish Gate 2: Live Snapshot Ingestion

- [x] Submitted a local live snapshot through `PUT /backend/finance/snapshot` using `X-Finance-Ingest-Token`.
- [x] Confirmed ingestion response returned `status=completed`, `executionMode=direct`, `snapshotId=32630d25-3285-407f-bc0a-2528bbc1f232`, and accepted counts.
- [x] Verified `GET /backend/finance/status` returned `activeMode=integrated`, `snapshotAvailable=true`, and `snapshotStale=false`.
- [x] Captured lineage: `sourceSystem=local_raw_sample`, `sourceExportId=finance-finish-local-20260604`, `ingestionRunId=finance-finish-local-20260604`, `snapshotTimestamp=2026-06-04T11:45:00.000Z`, `asOfDate=2026-06-04`.
- [ ] Wire a real upstream schedule from `services/finance/personal-db/scripts/finance` or another source adapter into the snapshot ingestion route.
- [x] Documented current source adapter owner/path, retry behavior, and alert expectations in `apps/finance-app/scrolls/runbooks/INGESTION_RUNBOOK.md`.

## Finish Gate 3: Live Database Proof

- [x] Verified local live row counts after ingestion and workflow writes:
  - `finance_reporting_snapshots`: 1
  - `finance_alerts`: 3
  - `finance_bank_accounts`: 4
  - `finance_transactions`: 3
  - `finance_cash_flow_periods`: 7
  - `finance_vendors`: 3
  - `finance_employee_expenses`: 1
  - `finance_expense_approval_events`: 2
  - `finance_report_exports`: 1
- [x] Verified the current snapshot has linked rows across accounts, transactions, cash-flow periods, vendors, and alerts.
- [x] Verified row counts are scoped to organization `9f670186-97c6-4a5e-bebd-699afb1ae046` and workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.
- [x] Saved row-count results in this checklist.

## Finish Gate 4: Live Browser Smoke

- [x] Ran authenticated live-backend browser smoke for `/finance/`, `/finance/accounts`, `/finance/cashflow`, `/finance/log`, and `/finance/vendors` against the local Docker backend.
- [x] Verified each GA route renders backend data without `lab=true` or `seed=true` query parameters.
- [ ] Verify each GA route shows the correct empty/loading/error state when live data is unavailable or stale.
- [ ] Verify Finance runtime banners are hidden for healthy integrated mode and visible for stale/unavailable mode in browser.
- [x] Verified report export creation and download against live rows: export `RPT-20260604-96CDCF`, rowCount 3, downloaded CSV, database `download_count=1`.
- [x] Added live-backend Playwright smoke path because the existing mocked `scripts/e2e/finance-smoke.spec.ts` is not enough for recurring live proof.

## Finish Gate 5: Preview Route Promotion

- [x] Decided current posture: **superseded 2026-06-18 — user approved promoting `/finance/approvals` and `/finance/reports` to GA** (see `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md` P2 for the gate audit).
- [x] `/finance/approvals` promoted: role enforcement, approval audit retention, reviewer visibility (redaction added), and sensitive employee field handling all verified in the 2026-06-18 P2 gate audit.
- [x] `/finance/reports` promoted: download authorization, export retention policy (90-day auto-purge implemented), sensitive-column coverage, and `download_count` audit behavior all verified in the 2026-06-18 P2 gate audit.
- [x] Confirmed production navigation exclusion is covered by Finance route-visibility tests. **2026-07-01: API route contracts aligned with the web promotion — `employees`/`reports` reads and the four expense/report-export writes are now `productionState: "ga"` in the shared finance API contract, closing the web-GA vs API-preview mismatch from the 2026-06-25 surfaces review.**

## Finish Gate 6: Durable Write Ownership

- [x] Defined current durable write ownership: expense submission/review and report export/download are durable; broader Finance write surfaces remain preview/lab until product ownership is finalized.
- [x] Verified durable preview workflows locally:
  - Expense `EXP-20260604-C1417D` created, reviewed with action `approve`, and stored reviewer metadata.
  - Report export `RPT-20260604-96CDCF` created and downloaded with `download_count=1`.
- [x] Kept routes that stay lab-only hidden or preview-gated with explicit route-readiness notes.
- [x] Kept `/finance/invoice-customizer` explicitly lab-only until it has a Finance-owned backend contract.

## Finish Gate 7: Design And Accessibility Acceptance

- [x] Completed browser smoke coverage for representative desktop and mobile Finance screens on the rebuilt app.
- [x] Verified reduced-motion handling is present in Finance CSS and the app builds after the change.
- [x] Verified forced-colors handling is present in Finance CSS and the app builds after the change.
- [x] Ran and recorded affected Finance frontend build/typecheck after token/accessibility changes.

## Finish Gate 8: Documentation Cleanup

- [x] Corrected the Scrolls runbook drift for old `finance.runtime.*`, `packages/...`, and `services/finance-app/...` paths.
- [x] Linked this checklist from the Finance Scrolls index.
- [x] Updated this checklist with completed evidence instead of leaving proof chat-only.

## Remaining External Work

- [ ] Verify the production or staging deployment actually uses the real-data Finance flags listed in Gate 1.
- [ ] Install a real upstream scheduler for Finance snapshot ingestion and record its operational owner.
- [ ] Run stale/unavailable browser scenarios against a controlled backend state or fixture.
- [x] Re-run the backend Gradle route-inventory test after the generated-output cleanup blocker is resolved. **2026-07-02: `bun run --cwd services/chat/chat-gateway test:contract` (`:app-shell:test --tests chat.gateway.appdomains.AppDomainApiServiceTest`) — BUILD SUCCESSFUL in 28m 49s, run with the promoted GA approvals/reports API contracts in the tree. The old KSP/build-output cleanup failure is avoided by the `GRADLE_BUILD_ROOT_DIR` ext4 relocation in `services/App-Shell/app-shell/scripts/test.mjs`; do not run it concurrently with the compose backend's in-container Gradle build (they share `.gradle-local` and the cache reads race).**

## Verification Commands

- [x] `bun --cwd apps/finance-app/src/app test ../../features/finance/api.test.ts`
- [x] `bun --cwd apps/finance-app/src/app test route-contract.test.ts finance-api-contract.test.ts route-visibility.test.ts finance-write-surfaces.test.ts logic/runtime-status.test.ts observability/platform-events.test.ts operatingMode.test.ts` - 49 pass, 0 fail.
- [x] `bun run --cwd apps/finance-app/src/app check-types`
- [x] `bun run --cwd apps/finance-app/src/app build`
- [x] `node_modules/.bin/playwright test -c scripts/testing/playwright.finance.config.ts` - 13 passed, 1 skipped.
- [x] `node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts` - 10 passed.
- [x] Authenticated backend probes:
  - `POST /backend/auth/login` with `test@test.com`
  - `GET /backend/session/check`
  - `GET /backend/finance/status`
  - `GET /backend/finance/overview`
  - `GET /backend/finance/accounts`
  - `GET /backend/finance/cash-flow`
  - `GET /backend/finance/vendors`
- [x] Live workflow probes:
  - `POST /backend/finance/reports/exports`
  - `GET /backend/finance/reports/exports/RPT-20260604-96CDCF/download`
  - `POST /backend/finance/employees/expenses`
  - `PUT /backend/finance/approvals/EXP-20260604-C1417D`
- [x] `bun run --cwd services/chat/chat-gateway test:contract` (AppDomainApiServiceTest) — BUILD SUCCESSFUL 2026-07-02; the earlier KSP/Kotlin build-output cleanup failure is resolved by the ext4 build-root relocation in the focused runner.
