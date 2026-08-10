# CRM (`apps/crm-tool`) — Production Readiness Audit & Plan

_Generated 2026-06-08. Audit method: 4 parallel read-only sub-audits (feature tiers, backend services, build/test/quality, security/ops-claims) + manual reconciliation. One sub-audit ("backend absent") was a **false negative** corrected with primary evidence — see §1._

## TL;DR

The CRM is a **genuinely full-stack, backend-wired app** — not a mock prototype. The frontend is mature (layered error boundaries + telemetry, real session auth, kill switches, ~68 test files). The backend is **real and Postgres-backed** in `services/chat/chat-gateway` (overview reads, workspace writes, documents + e-signing, automations, enrichment), plus forms + review-queue in `services/App-Shell/app-shell`.

**The gaps blocking production are not "build the backend" — they are: (1) the CI quality gates are broken/blind, (2) 257 hidden type errors, (3) a large dead-code layer that obscures the real product surface, and (4) operational-doc drift.** None are architectural; all are tractable.

---

## 1. Architecture — the data plane (corrected linchpin)

Client read/write path: every CRM request goes through `fetchBackendData` (`apps/app-shell-next/platform/static-server/src/backend-query.ts`) — a relative-path `fetch` that **always hits the network** (no mock branch). Base path `CRM_API_BASE_PATH = "/backend/crm"` (contract: `apps/app-shell-next/contracts/crm/src/api-contract.ts`).

**The backend that serves `/backend/crm` is real**, in `services/chat/chat-gateway` (NOT `app-shell` — that's where the first audit looked and wrongly concluded "absent"):

| Surface | Controller | Coverage |
|---|---|---|
| Overview read (`GET /backend/crm`) | `AirtableCrmFrontendController.getCrmModel` | Session-authorized; delegates to `CrmFrontendReadService` → `PostgresCrmFrontendRepository` (**Postgres-persisted**), with feature flags + current-user assembly |
| Research read | `AirtableCrmFrontendController` `/research` | implemented |
| Automations | `AirtableCrmFrontendController` `/automations/*` | Full CRUD + versions/restore + runs + dry-run + execute + status |
| Enrichment | same | contact / property / company enrichment runs |
| Workspace writes | `CrmWorkspaceWriteController` (`/backend/crm`) | tags, lists, segments, suppression, accounts, payment-links, calendars — full CRUD |
| Documents + e-sign | `CrmDocumentsController` (`/backend/crm/documents`) | list, compare, get, create draft, send, events; public signing session + challenge + verify + events |
| Docker inventory | `CrmDockerInventoryController` | implemented |
| Forms | `CrmFormsController` (app-shell) | real JDBC CRUD |
| Review queue | `CrmReviewQueueController` (app-shell) | real, but backed by service-run artifacts, not CRM entity tables |

Auth is real: session cookie + CSRF double-submit via `fetchBackendApi` (`credentials:"include"`, `X-CSRF-Token`). Persistence is owned by the **gateway**, so the app-local drizzle schema (`apps/crm-tool/src/lib/db/schema.ts`, intentionally empty + unused) is **correct architecture**, not a gap.

`services/crm/*` (data-pipeline, sales-pipeline, external-api-handler, review-queue) are **batch CLI enrichment/planner jobs** run as service-runs — not the API. That's by design.

### Feature tiers (frontend)
- **Live + backend-wired** (the real product): crm-core (contacts/companies/deals/tags/lists/segments/activity), documents + signing, ops/integrations, people, growth, offers, sales-records, research, twilio, webhooks, admin/manager dashboards.
- **Dead mock prototypes** (every route `createRedirectRoute`s away to a live surface; zero external importers): **decks, lead-magnets, content/scripts, legal**, plus mock-only pages `admin/ai-review`, `admin/brand-themes`, `research/user-research-detail`, and the `sandbox-crm` stub. These are **not gaps to wire up — they are dead code to delete** (or deliberately promote).
- **Legacy `crm_pages/` (63 files): fully dead** — 0 of 63 imported/routed; superseded by `src/features/*/pages`. Safe to delete.

---

## 2. What's already production-grade (don't redo)

- **Backend**: real Postgres-backed CRM API with session auth, feature flags, rate-limit policy, CSRF.
- **Error handling**: `CrmAppErrorBoundary` (telemetry + recovery actions) at App + ClientRoot; `RouteErrorBoundary` per route; `CrmLoadErrorState`; `CrmLiveDataUnavailableRoute` gating layer that disables routes lacking live data. 157 loading-state usages.
- **Telemetry**: 4/5 platform-event families verified emitting (`crm.workspace.bootstrapped`, `mode.changed`, `operational.alert`, degraded/auth/mutation). `reportFrontendError` wired.
- **Kill switches**: all 3 verified wired and effective (`NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION` / `_PUBLIC_SIGNING` / `_INTEGRATIONS` → `CrmOperationalControlUnavailableRoute`).
- **Auth safety**: dev auto-login (`test@test.com`/`test`) triple-gated — non-prod + flag + localhost-only. Cannot reach a real hostname.
- **Secrets**: `bun run security:secrets` exits clean; env examples are all `replace-me` placeholders.
- **Tests**: ~68 substantive test files (~7.3k LOC) — governance/behavior tests (route-manifest parity, "no `/mock-` imports in routes", smoke coverage), not trivial.
- **Hygiene**: 0 tracked build-artifact dirs (the `*.next-build-node_modules-*` noise is gitignored 0-byte dirs); genuinely 0 TODO/FIXME.

---

## 3. Production gaps — prioritized

### P0 — CI quality gates are broken/blind (fix first; everything else hides behind these)
1. **`check-types` is non-functional → 257 hidden type errors.** `apps/crm-tool/src/app/tsconfig.json` `extends` `../../../../tsconfig.frontend.base.json`, which resolves to a repo-root path that **doesn't exist** (real file is `launch/tsconfig.frontend.base.json`; no root symlink). tsc dies on `TS5083` before checking anything. Also `ignoreDeprecations: "5.0"` vs installed **TS 6.0.3** → `TS5101` masks output. Shared defect across creative/customer-success/finance/legal/product/tech apps. **Fix the extends path (or add the root symlink) + bump `ignoreDeprecations` to `"6.0"`.** Then triage the 257 errors (see P1.4).
2. **Missing workspace symlinks.** Root `node_modules` lacks `sonner` / `react-hook-form` / `solid-js` (present in `.bun` store + lockfile, not linked). Breaks `crm-route-manifest` test and ~16 of the type errors. **Run a clean `bun install`.**
3. **Test gates silently under-run.** `test:readiness` names 17 suites but runs from `src/app`, so 5 suites at `src/features/...` never execute (bad relative paths). And `test:production`'s type gate is a no-op due to #1. **Fix paths; make the gate fail loud on missing suites.**

### P1 — correctness / prod confidence
4. **257 type errors** once typecheck runs — 92% (237) from `features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`: Solid.js components checked against React's JSX runtime because `solid-js` types don't resolve (one config/pragma cascade, not 233 bugs). The automations builder is a **live, backend-implemented** surface, so this matters. Fix solid-js JSX config/isolation, then clear residual real errors.
5. **Niches ships empty.** `features/offers/utils/niche-document-registry.ts` `require.context`s `libraries/artifacts/Niches`, which **doesn't exist** — webpack warns (not errors), so it slips CI. Restore the artifacts dir or remove the feature.
6. **Dead-code removal** (aligns with current `cleanup/app-shell-structure` branch): delete `crm_pages/` (63 files), the redirect-only mock features (decks, lead-magnets, content/scripts, legal), `sandbox-crm`, and dead reconnect telemetry. This dead layer is large enough that it produced a false-negative in our own backend audit. Decision needed: **delete vs. promote** each.
7. **Operational-doc drift** (`OPERATIONAL_READINESS.md`): `crm.workspace.reconnect.requested/completed` are exported + unit-tested but **never emitted** (dead). Dashboards/alerts section is **aspirational prose** — no dashboard-as-code / alert rules anywhere in repo; the "test" only asserts the markdown contains the metric strings. Either implement (wire reconnect events; add dashboard/alert config) or mark "not yet implemented" so on-call isn't misled.

### P2 — polish
8. **Tooltip a11y**: `crm:tooltip-audit` fails — 14 files import `Tooltip` from `recharts` directly instead of the required `CrmRechartsTooltip` wrapper (decks/growth/lead-magnets/offers). (Some overlap with dead-code removal.)
9. **40 biome lint warnings** (8 `noExplicitAny`, 10 CSS specificity, …) — 0 errors.
10. **No client-side zod validation** on outbound CRM mutations (backend validates; client just `JSON.stringify`s, with one `JSON.parse(...) as DocumentSenderPacket` cast). Add zod gates for earlier failure + `failure_kind=validation` telemetry.
11. **Build slow / lock-contended** (read-only Next cache; ~82s, SIGTERM'd at 300s cap once). Known repo issue — flipping crm-tool's Next cache to writable is proven elsewhere (2m27s→10s). Risks CI timeouts.
12. **Deploy hygiene**: confirm the prod backend has no `test@test.com`/`test` account (client gating is sound; backend must not accept the seed).

---

## 4. Suggested execution order (phased)

**Phase 0 — Make the gates real (1–2 days).** P0.1–P0.3. Outcome: `check-types`, `lint`, `test:readiness`, `test:production`, build all run truthfully and fail loud. _This must come first — until the gates work, no other fix is verifiable._

**Phase 1 — Clear what the gates now surface (3–5 days).** P1.4 (type errors / Solid.js), P1.5 (Niches), P2.8/9 (tooltip + lint) since they overlap. Outcome: green typecheck + lint + tooltip audit.

**Phase 2 — Cut dead weight (2–3 days, fits current cleanup branch).** P1.6. Decide delete-vs-promote per mock feature; remove `crm_pages/`, sandbox, dead telemetry. Outcome: the routed surface == the real product; smaller, auditable app.

**Phase 3 — Operational honesty (1–2 days).** P1.7. Wire reconnect events or drop them; add real dashboard/alert-as-code or reclassify the doc. P2.12 deploy-hygiene check. Outcome: `OPERATIONAL_READINESS.md` is a contract, not aspiration.

**Phase 4 — Hardening polish (ongoing).** P2.10 (zod mutation validation), P2.11 (build cache). 

**Backend track (parallel, owned by chat-gateway / app-shell):** the API exists, but production-readiness of the gateway itself (Postgres migrations/backups, Airtable-sync degradation under the `crm_airtable.unavailable` path, rate-limit tuning, the review-queue→CRM-entity write path which currently maps to endpoint strings) should get its own readiness pass — out of scope for `apps/crm-tool` but on the critical path to "production CRM."

---

## 5. Corrections to prior beliefs (so the next reader doesn't repeat them)
- ❌ "CRM backend is largely absent / requests 404 to mocks." → ✅ Real Postgres-backed API in `services/chat/chat-gateway`; the first audit searched only `services/App-Shell/app-shell`.
- ❌ "Mock prototypes (decks/lead-magnets/content) are the biggest gap." → ✅ They're dead/redirect-routed code; the gap is the opposite (delete, don't build).
- ❌ "`OPERATIONAL_READINESS.md` proves readiness." → ✅ Kill switches + most telemetry are real, but reconnect events and dashboards/alerts are not.
