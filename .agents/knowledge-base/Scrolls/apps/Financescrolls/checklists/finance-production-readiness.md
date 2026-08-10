# Finance App Production Readiness Checklist

Derived 2026-06-08 from the production-readiness index:
`.agents/reports/app-finance/FINANCE_PRODUCTION_READINESS_INDEX.md`.
Tracks the remaining work to take `apps/finance-app` from `transitional` to production.
The authoritative gate evidence lives in `apps/finance-app/FINANCE_DATA_READINESS_CHECKLIST.md`;
this checklist sequences the **open** items into ownable, verifiable tasks.

Owner: finance-team · Status: transitional · Target: GA

Current checkout refresh 2026-06-11: Finance remains transitional and registry-disabled. This readiness checklist has 30 open / 7 done rows; the app-local data checklist has 11 open / 48 done rows. Production blockers remain staging/prod secret provisioning, startup validation, real scheduled ingestion, `/backend/finance/status`, table row counts, authenticated browser smoke, export/download proof, and route promotion decisions.

## P0 — Production Blockers (operational)

### Runtime posture
- [x] Contract-enforce the real-data posture in code: base `application.yml` already ships
      `integrations.enabled=true`, `ingestion-enabled=true` (env `FINANCE_INGESTION_WRITE_ENABLED`),
      `seeded-fallback-enabled=false`, `testing-banner-enabled=false`. `FINANCE_INGESTION_TOKEN` is now
      a **production-required** secret in `launch/env/registry.mjs` (`productionRequiredFinanceKeys`),
      reflected in `launch/env/deployment-secret-manifest.json` (`requiredIn: [staging, production]`).
- [ ] Provision a named staging target and set the real-data finance flags (token ≥ 32 chars from the
      secrets manager). *(operational — flags now default-safe in code; only the token must be supplied)*
- [ ] Confirm `SecurityRuntimeStartupValidator` passes startup on that target with the flags above.
- [ ] Record the exact staging deployment target + date where flags were verified.
- [ ] Repeat the flag set + verification on the production target; record target + date.

### Live ingestion schedule
- [x] Wire the adapter into a scheduled runner feeding `PUT /backend/finance/snapshot`:
      `services/finance/db/personal-db/scripts/finance/scheduled-ingestion.ts` (root `finance:ingest:scheduled`)
      + `.github/workflows/finance-snapshot-ingest.yml`.
- [x] Define retry/alert behavior matching the runbook: exponential backoff + structured
      `finance.ingestion.*` signals; fail-closed (no sample default, no sample→remote, token required).
      Unit-tested in `scheduled-ingestion.test.ts` (24 pass). Documented in the runbook's
      "Scheduled Ingestion" section (`.agents/apps/Financescrolls/runbooks/INGESTION_RUNBOOK.md`).
- [ ] Choose the **production** upstream source export (no automated upstream exists yet; only a local
      Airtable→Postgres export). *(operational — workflow stays `workflow_dispatch`-only / cron commented
      out until this + an owner are assigned; see runbook handoff TODOs)*
- [ ] Assign + record the operational owner for the scheduler.
- [ ] Verify `GET /backend/finance/status` reports `activeMode=integrated`, `snapshotAvailable=true`,
      `snapshotStale=false` after a scheduled run on staging.

## P1 — Pre-GA Verification

### Failure-state UX
- [x] Unit-test the runtime-banner visibility logic (`buildFinanceRuntimeBanner`) across modes:
      hidden in healthy integrated; visible for stale / seeded / unavailable / offline ("Saved Data");
      source-system precedence + snapshot-label edges. `apps/finance-app/src/app/logic/runtime-status.test.ts`
      (13 pass).
- [ ] Verify each GA route shows correct empty state when no live data *(browser, operational)*.
- [ ] Verify correct loading state on slow/cold backend *(browser, operational)*.
- [ ] Verify correct error state when the backend is unavailable *(browser, operational)*.
- [ ] Verify the banner in stale/unavailable modes against a controlled backend *(browser, operational)*.

### Backend route-inventory test
- [x] Resolve the Gradle build blocker: the WSL2 9p bind-mount delete-race is avoided by the build
      wrapper's `GRADLE_BUILD_ROOT_DIR` relocation onto native ext4. Added a focused runner
      `services/App-Shell/app-shell/scripts/test.mjs` (+ `chat-gateway` `test`/`test:contract`,
      root `test:backend:contract`).
- [x] Ran `:app-shell:test --tests chat.gateway.appdomains.AppDomainApiServiceTest` green locally —
      `BUILD SUCCESSFUL in 2m 56s` (2026-06-09).
- [x] Wired into CI: "Backend contract tests" step in `.github/workflows/ci.yml` (Main job, after the
      release build) so contract drift is caught. *(CI runs on ext4, so the 9p race does not occur there.)*

## P2 — Promotion Decisions (decision-gated, deferred)

**2026-06-18 — user approved promoting BOTH routes; static gate audit run before flipping the
flag. Result: 6/8 gates PRESENT, 1 PARTIAL (reviewer visibility), 1 MISSING (export retention).
Both gaps then CLOSED in code, and the flag was FLIPPED: `/finance/approvals` + `/finance/reports`
moved into the GA-ready set in `libraries/contracts/finance/src/routes.ts` (symlinked from
`apps/app-shell-app/contracts/finance/src/routes.ts`). Finance GA surface is now 7 routes.
Reviewer-identity gating: `actorEmail` redacted to `null` unless caller is approver/submitter/admin
(`FinanceService.redactApprovalReviewerIdentity`; `FinanceModels.FinanceApprovalEvent.actorEmail`
now `String?`; frontend `api.ts` + `approvals.tsx` aligned with a "Reviewer hidden" fallback).
Export retention: 90-day auto-purge from `requested_at` — `REPORT_EXPORT_RETENTION_DAYS = 90L`,
`purgeExpiredReportExports()` DELETE on list, expired rows excluded from list + rejected on download
(no migration — computed from existing column). Backend finance tests green (`:app-shell:test
--tests chat.gateway.finance.*` BUILD SUCCESSFUL); finance frontend check-types/tests(64)/build green.**

**2026-07-01 — API contract alignment (closes the surfaces-review finding #1,
`.agents/reports/app-finance/FINANCE_APP_SURFACES_REVIEW_2026-06-25.md`): the 2026-06-18 flip promoted
only the web routes; the API route contracts still classified `employees`, `reports`, `createExpense`,
`reviewExpense`, `createReportExport`, `downloadReportExport` as preview. Promoted all six to
`productionState: "ga"` in `apps/app-shell-app/contracts/finance/src/api-contract.ts` (the file
`libraries/contracts/finance` symlinks to), so `FINANCE_PRODUCTION_API_ROUTE_CONTRACTS` is now 12 routes
(7 GA reads + 4 GA writes + snapshot ingestion). The card webhook/authorization routes stay in the
preview set until the card program is promoted. Sensitive-field policies for `employees`, `approvals`,
`reportExports` moved `preview-only` → new `ga-guarded` release policy whose requirement strings pin the
implemented guards (approver RBAC, audit events, reviewer redaction, 90-day export purge, no-PII columns).
Proof: contracts `index.test.ts` 7 pass; finance app suite (route-contract, finance-api-contract,
route-visibility, finance-write-surfaces, finance-card-management, runtime-status, platform-events,
operatingMode) 54 pass / 0 fail; `check-types` green.**

### `/finance/approvals` — gates 3/4 strong, reviewer-visibility PARTIAL
- [x] Decide whether to promote to GA navigation — **user: promote.**
- [x] Verify role enforcement — **PRESENT.** Frontend `useShellWriteActionGuard()`
      (`apps/finance-app/src/app/pages/approvals.tsx:76-78`); backend `requireFinanceApprovalAccess()`
      → `FinanceAccessPolicy.canApprove()` requires `finance:approve`/admin
      (`FinanceService.kt:2247-2261`, `FinanceAccessPolicy.kt:31-32`).
- [x] Verify approval audit retention — **PRESENT.** Every `reviewExpense()` inserts into
      `finance_expense_approval_events` (`FinanceWriteRepository.kt:249-260`; schema
      `3004_finance_020_finance_workflows.sql:52-80`). (Time-based purge policy not defined — indefinite.)
- [x] Verify reviewer visibility — **GATED (2026-06-18).** Row-level gating added: `actorEmail` is
      redacted to `null` unless the caller can approve / is the expense submitter / is admin
      (`FinanceService.redactApprovalReviewerIdentity`); frontend shows "Reviewer hidden".
- [x] Verify sensitive employee-field handling — **PRESENT.** No SSN/comp/PII in the approval surface;
      only employeeName/email/department/merchant/amount (`api.ts:319-336`, `approvals.tsx:357`).

### `/finance/reports` — retention policy MISSING (GA blocker)
- [x] Decide whether to promote to GA navigation — **user: promote.**
- [x] Verify download authorization — **PRESENT.** `downloadReportExport()` runs `requireFinanceAccess`
      (`finance:view`) + org/workspace ownership check (`FinanceController.kt:103-112`,
      `FinanceService.kt:1183-1188`).
- [x] Verify export retention policy — **IMPLEMENTED (2026-06-18): 90-day auto-purge.** Computed from
      the existing `requested_at` (no migration). `REPORT_EXPORT_RETENTION_DAYS = 90L`;
      `purgeExpiredReportExports()` DELETEs expired rows on the list path; expired rows are excluded from
      list (`FinanceReadRepository.findReportExports`) and rejected on download (`downloadReportExport`).
- [x] Verify sensitive-column coverage — **PRESENT.** All 5 report templates exclude SSN/comp/PII
      (`FinanceService.kt:3049-3340`).
- [x] Verify `download_count` audit behavior — **PRESENT.** `download_count`/`last_downloaded_at`
      incremented on every download (`markReportExportDownloaded()`, `FinanceWriteRepository.kt:334-366`,
      `FinanceService.kt:1192-1197`; schema line 98).

### `/finance/invoice-customizer`
- [ ] Keep lab-only until a Finance-owned backend contract exists (no action until then).

## P3 — Code Cleanup (low risk)

- [x] Delete orphaned `apps/finance-app/finance_pages/` (10 tracked `.tsx`, zero importers).
      Done 2026-06-18 via `git rm -rf`; also removed the now-dead `"finance_pages"` entry from
      `apps/app-shell-app/platform-ops/scripts/quality/check-app-service-boundaries.mjs` (`APP_SOURCE_DIR_NAMES`).
- [x] Delete orphaned root `apps/finance-app/finance_components/` (empty, untracked, zero importers).
      Removed 2026-06-18. The **live** `apps/finance-app/src/app/finance_components/` is unaffected.
- [x] Confirm build + tests still pass after deletion (see Verification Commands below — 2026-06-18).
- [x] Tightening pass on the `any` / `as any` usages in `apps/finance-app/src` (2026-06-18):
      converted the 11 shadcn `Select` `onValueChange={(value: any) => …}` callbacks to `(value: string)`
      across the finance modals + InvoiceCustomizerPage; `check-types` green. Remaining `any`s are kept
      intentionally: 6 recharts `<Tooltip formatter={(value: any) …}>` (recharts types `value` as
      `string | number | array`), the dynamic-field `updateField/updateLineItem` setters
      (`field: string` keyed against `Record<string,string>` errors — generic conversion would cascade),
      and a few `value as any` union narrows at `Select` call sites.

## Verification Commands

- [x] `bun run --cwd apps/finance-app/src/app check-types` — **pass** (tsc --noEmit, exit 0; 2026-06-18).
- [x] `bun run --cwd apps/finance-app/src/app build` — **pass** (exit 0; pre-existing `motion.tsx`
      "Critical dependency" webpack warning only, unrelated to this change; 2026-06-18).
- [x] `bun --cwd apps/finance-app/src/app test …` — **pass** (63 pass / 0 fail, 485 assertions,
      13 files; 2026-06-18).
- [ ] `node_modules/.bin/playwright test -c scripts/testing/playwright.finance-live.config.ts`
      — **blocked on P0**: needs a live integrated backend at `FINANCE_LIVE_BACKEND_ORIGIN`
      (`http://127.0.0.1:8080`) reporting `activeMode=integrated`. Run once the staging target +
      scheduled ingestion (P0) are live.
