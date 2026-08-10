# Business Logic Review — customer-success-app (app surface)

Reviewer pass date: 2026-06-26. Scope: `apps/customer-success-app` REAL app surface
(`src/`, `customer-success_pages/`, `schema_customer-success/`). EXCLUDES `Active/`
(standalone /sites, separate agent).

## Scope & Coverage

**What this app is:** a **thin Next.js client SPA**. It is NOT a backend. There are
**no `route.ts` handlers, no `'use server'` server actions, and no direct DB access**
from runtime code. Every read and write delegates to the backend mount
`/backend/customer-success` through `fetchBackendData` (`@wa-aas/static-server`).
Persistence, tenancy enforcement, audit, and input validation are owned by the
App-Shell / Customer Success backend service (out of scope here). The app's own
README states this explicitly ("Account health reads are owned by the Customer
Success backend; execution remains delegated to CRM, Chat, Projects, Finance").

**Coverage — HIGH.** I read in full every logic-bearing file:
- API client: `src/app/api.ts` (276 LOC, 24 backend calls), `src/app/data.ts` (seed), `src/app/handoffs.ts`.
- Contract/runtime validation: `src/app/contract.ts` (326 LOC), `src/app/route-contract.ts`, `src/app/runtime-env.ts`.
- All 10 derivation models under `src/app/models/`: health-drivers, account-signals, onboarding-sla, portfolio-capacity, renewal-playbook, qbr-status, save-plan, account-filters, saved-views, csv-export, plus `success.ts` (routing/surfaces).
- Hooks: `useSuccessWorkspaceModel.ts`, `useSuccessAccountMutations.ts`.
- Observability: `observability/platform-events.ts`.
- DB shim: `src/lib/db/{index,schema,env}.ts`.
- Routing: `customer_succes_components/routes.tsx`, `[[...path]]/page.next.tsx`, `next/ClientRoot.tsx`.
- Schema: `schema_customer-success/postgres/3007_success_010_customer_success_core.sql`.
- Spot-checked the orphaned `customer-success_pages/*` set and repo-wide references.

Not deeply read: presentational dialog/panel components under `customer_succes_components/`
(EditQbrDialog, CreateAccountDialog, etc.) — these are forms that call the mutation
hooks; their logic is the hooks already covered. Co-located `*.test.ts` files exist for
nearly every model and were used as corroboration, not read line-by-line.

## Business Logic Map

**Domain:** B2B SaaS Customer Success lifecycle — accounts, stakeholders, activity,
onboarding milestones/templates, renewals + renewal-stage events, escalations + save
plans, QBRs + action items, client portal workspaces + publish events, feedback,
ownership transfers, audit log.

**Read flow:** `useSuccessWorkspaceModel` (React Query, key `["customer-success","overview"]`,
`staleTime 60s`, `retry 1`) → `fetchCustomerSuccessOverview` → GET
`CUSTOMER_SUCCESS_API_ENDPOINTS.overview` → `assertCustomerSuccessOverviewResponse`
(deep runtime validation) → `createSuccessWorkspaceModel(pathname, data)` derives
active surface/account, at-risk accounts, blocked milestones, renewal value-at-risk,
sorted escalation queue, and summary counts.

**Write flow (24 mutations):** `useSuccessAccountMutations` wraps each backend call in a
React Query `useMutation`; every `onSuccess` invalidates the overview query
(backend is single source of truth — no optimistic local writes), every `onError` emits
`reportSuccessMutationFailed`. Methods: account create/update PATCH, activity append,
owner transfer, milestone update, renewal update + stage-event append, stakeholder
update/delete, escalation create/update, feedback create, QBR create/update, QBR
action-item create/update, portal-workspace create/update, onboarding-template
create/apply.

**API routes consumed (backend, via path builders):** POST `/accounts`, PATCH
`/accounts/:id`, POST `/accounts/:id/activity`, POST `/accounts/:id/transfer-owner`,
PATCH `/onboarding-milestones/:id`, PATCH `/renewals/:id`, POST
`/renewals/:id/stage-events`, PATCH/DELETE `/stakeholders/:id`, POST `/escalations`,
PATCH `/escalations/:id`, POST `/feedback`, POST `/qbrs`, PATCH `/qbrs/:id`, POST
`/qbrs/:id/action-items`, PATCH `/qbr-action-items/:id`, POST `/portal-workspaces`,
PATCH `/portal-workspaces/:id`, POST `/onboarding-templates`, POST
`/onboarding-templates/:id/apply`.

**Frontend routes (react-router, base `/success`):** home, overview, portal, accounts,
accounts/:accountId, onboarding, renewals, escalations + 2 compat redirects
(`/success/client`, `/success/client-portal` → `/success/portal`). All declared
`authPolicy: "session-required"`, `dataPolicy: "backend"` in `route-contract.ts`.

**Pure derivation models (the real app-local business logic):**
- `health-drivers` — rule-based risk drivers (manual flag, open issues, renewal proximity, CSAT bands, stale activity >30d, missing sponsor, stale QBR). Explicitly NOT a weighted/trained score; `stale` flag marks data gaps.
- `account-signals` — expansion / advocacy / detractor classifiers; excludes zero/missing CSAT from positive lists.
- `onboarding-sla` — breach = `status !== done` AND `dueDate` in past; unparseable dueDate = data gap, not breach.
- `portfolio-capacity` — owner load with tier-weighted capacity, ARR-tier fallback, threshold breaches, uncovered-account detection.
- `renewal-playbook` — static ARR-band × status guidance tables (generic best-practice, not data-driven).
- `qbr-status` — staleness (overdue, null/unparseable touch, >90d).
- `save-plan` — overdue save-plan = open/in_progress escalation with past targetSaveDate.
- `account-filters` / `saved-views` — pure filter application + localStorage-backed named presets + role starter views.
- `csv-export` — RFC-4180 serializer + browser download.

**State:** React Query server cache only; no client store. `saved-views` persists to
`localStorage` key `wa-aas.success.saved-views`. Dev seed (`data.ts`) used as React
Query `placeholderData` when `NODE_ENV !== production`.

**Multi-tenancy/auth:** Structurally delegated. The client holds NO tenant id and has
NO DB access; tenant scoping rides the session/cookie consumed by `fetchBackendData`
at the backend. Schema (`success_*` tables) carries `organization_id`/`workspace_id`
FKs for tenant scoping; no RLS policies in the in-app schema file (enforcement, if any,
is backend-side). The overview validator checks `appId` and `backendMount` but does not
(and cannot) assert tenant identity in the payload.

**Integrations:** cross-app handoff deep-links (`handoffs.ts`) to CRM, Projects, Chat,
Finance; platform-event telemetry via `@wa-aas/app-shell/platform-events/runtime`.

## Findings (severity-tagged)

### F1 — LOW (verified, already documented): Orphaned `customer-success_pages/` directory (~3,000 LOC dead code)
`apps/customer-success-app/customer-success_pages/*` (15 files: AgentDirectory/Teams/
Schedules/Training/Quality/Availability/Performance, ClientDashboard,
ClientSuccessDashboard, Mentor, Benefits, Offboarding, Onboarding, AccountOnboarding,
ScoreCardsTab) are **not imported anywhere** in `src/` or repo-wide (confirmed by
`rg -rln`). All export a component named `ln`. They contain hardcoded mock arrays
(e.g. `ClientSuccessDashboardPage.tsx:5 const clientMetrics = [...]`) and belong to a
different (contact-center "agent") domain than the wired lifecycle app. The wired
router (`routes.tsx`) only mounts `src/app/pages/*`. The app README already flags this:
"💀 Orphaned (~168KB), not imported anywhere ... slated for deletion."
**Impact:** none at runtime (unreachable); maintenance/confusion + hardcoded-mock risk
if ever wired. Recommend deletion.

### F2 — LOW (verified): Dead, eagerly-connecting Drizzle DB shim
`src/lib/db/index.ts:32` does `export const db = ... ?? createDb()` — a **module-eval**
postgres client creation (`server-only`, `getDrizzleDatabaseUrl()`), but `schema.ts:7`
is empty (`export {}`) and `db` is imported **nowhere** in the app (`rg` over src found
no consumers). The file comment confirms it is "a Drizzle config shim for workspace
tooling only." **Impact:** dead code that, if ever imported, opens a real Postgres
connection against an empty schema — i.e. an `apps/**`→DB access path that contradicts
the app's own thin-client architecture. Recommend removing or gating behind tooling.

### F3 — LOW/MED (verified): Write-path responses are not runtime-validated (asymmetry with read path)
The read path is rigorously validated (`assertCustomerSuccessOverviewResponse`, every
field/array). All 24 mutations in `api.ts` instead trust the response via a bare generic
cast — e.g. `fetchBackendData<CustomerSuccessAccountMutationResponse>({...})`
(`api.ts:68`, and the same pattern through :276) with **no `assert*` runtime check**.
Mutation **inputs** are also `JSON.stringify(input)`'d with no client-side validation
(`api.ts:70` etc.). **Impact:** a malformed/empty mutation response is blindly accepted
and (after `invalidateWorkspace`) the UI re-reads the overview, so blast radius is small;
but error/shape bugs surface only at the next read, not at the mutation boundary. Input
validation depends entirely on the backend. Suspected-acceptable for a thin client, but
the asymmetry is worth noting.

### F4 — LOW/MED (verified): Seed/mock data shown in any non-production environment
`runtime-env.ts:2` — `shouldUseSuccessDevelopmentSeedData()` returns
`process.env.NODE_ENV !== "production"`. This makes `useSuccessWorkspaceModel` use the
fabricated `successSeedOverviewResponse` (TechCorp/DataSystems/Enterprise Tech Group)
as React Query `placeholderData` (`useSuccessWorkspaceModel.ts:121`). **Impact:** any
deployment where `NODE_ENV` is not exactly `"production"` (e.g. a misconfigured staging)
shows seeded mock accounts as placeholder until the real backend fetch resolves. The
`dataMode`/`usingDevelopmentSeed` flags surface this in UI, and the placeholder is
replaced on first successful fetch, so it is transient and labeled — but it is
deploy-hygiene-dependent.

### F5 — LOW (verified): `loadSavedViews` does not validate individual items
`saved-views.ts:81-93` checks `Array.isArray(parsed)` then casts `parsed as SavedView[]`
without per-item validation. A corrupted `localStorage` entry could yield items missing
`name`/`filter`. Downstream `applyAccountFilters` tolerates undefined dimensions, but a
view with no `name` breaks the upsert-by-name in `addSavedView`/`removeSavedView`.
**Impact:** localized to one user's saved-views UI; low blast radius.

### F6 — INFO (verified, by design): Escalation triage sorts ARR-first, severity-last
`useSuccessWorkspaceModel.ts:60-72` sorts the escalation queue by `arrAtRisk` desc, then
`targetSaveDate` asc (nulls last), then severity rank. So a high-ARR `medium` escalation
outranks a low-ARR `critical` one. This is documented in the sort comments and appears
intentional (revenue-weighted triage), not a bug — flagged for product awareness.
Note also `severityRank` (`:35`) enumerates `critical/high/medium` while seed/contract
values seen are `critical/medium`; unknowns default to rank 3 (defensive, not a defect).

### F7 — INFO (verified): No app-local input validation before mutation; relies on dialogs + backend
Create/Edit dialogs (`customer_succes_components/*Dialog.tsx`) collect free-text/date
fields with placeholder hints (e.g. `YYYY-MM-DD` text inputs in EditQbrDialog,
CreateQbrDialog, EditEscalationDialog) rather than constrained date pickers/schema
validation. Date correctness and required-field enforcement therefore rest on the
backend. Not verified as broken (dialogs not read line-by-line), flagged as a validation
surface to confirm.

## Gaps & Risks

- **Backend is the real logic.** The substantive CRUD, tenancy/RLS enforcement, audit
  writing, and input validation live in the Customer Success backend service, NOT here.
  This review cannot certify those; it certifies that the *client* correctly delegates,
  validates the read payload, and never writes to local seed state.
- **Two dead-code clusters** (F1 orphaned pages, F2 drizzle shim) inflate the surface and
  one (F2) hides an architecture-violating DB path if revived.
- **Validation asymmetry** (F3): strong on read, absent on write responses/inputs.
- **No RLS in the in-app schema file**; tenant isolation is column-FK + backend policy,
  unverifiable from this app.
- **Positive:** the 10 derivation models are genuinely high quality — pure, deterministic
  (injectable `now`), NaN/missing-data guarded, honest about being heuristics not scores,
  and each has a co-located test. No fabricated-as-real metrics, no TODO/FIXME debt, no
  hardcoded data presented as live in the *wired* surface (mock data is confined to the
  orphaned F1 set and the explicitly-labeled dev seed).

## Summary

`customer-success-app` is a well-built **thin client SPA**: all persistence and business
rules delegate to the `/backend/customer-success` service via `fetchBackendData`, with no
in-app route handlers, server actions, or live DB access. Its app-local logic — a suite
of 10 pure, tested, honestly-documented derivation models plus a React-Query read model
and 24 invalidate-on-success mutation hooks — is clean and correct, with rigorous runtime
validation on the read path and structurally-delegated multi-tenancy (the client holds no
tenant id and cannot leak cross-tenant data). The notable issues are housekeeping and
asymmetry rather than logic defects.

**Top 3 findings:**
1. **F3 (LOW/MED):** mutation response/input validation is absent (24 calls in `api.ts`
   trust a bare generic cast), in contrast to the fully-validated read path.
2. **F4 (LOW/MED):** `runtime-env.ts` shows fabricated seed accounts as placeholder data
   in *any* non-production `NODE_ENV`, risking mock data in a misconfigured staging.
3. **F1 + F2 (LOW):** ~3,000 LOC orphaned `customer-success_pages/` set (already
   README-flagged for deletion) and a dead, eagerly-connecting Drizzle DB shim
   (`src/lib/db/`) that would open a Postgres connection against an empty schema if ever
   imported.
