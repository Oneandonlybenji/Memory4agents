---
status: active
source-report: .agents/reports/app-crm/CRM_PRODUCTION_READINESS_PLAN.md
source-basename: CRM_PRODUCTION_READINESS_PLAN.md
category: app-crm
lane: CRMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CRM_PRODUCTION_READINESS_PLAN_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CRM_PRODUCTION_READINESS_PLAN — execution checklist

Source report: `CRM_PRODUCTION_READINESS_PLAN.md` (`.agents/reports/app-crm/CRM_PRODUCTION_READINESS_PLAN.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** CRM (`apps/crm-tool`) — Production Readiness Audit & Plan — sections: TL;DR; 1. Architecture — the data plane (corrected linchpin); 2. What's already production-grade (don't redo); 3. Production gaps — prioritized; 4. Suggested execution order (phased); 5. Corrections to prior beliefs (so the next reader doesn't repeat them).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 111/128 done (87%), name-overlap score 2
  - `.agents/Scrolls/checklists/internal-sip-trunking-p2-production-carrier-readiness-checklist.md` — 39/87 done (45%), name-overlap score 2
  - `.agents/Scrolls/checklists/PRODUCTION_READINESS_CHECKLIST.md` — 58/67 done (87%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/CRM_SALES_READINESS_CHECKLIST.md` — 34/58 done (59%), name-overlap score 2
  - `.agents/Scrolls/checklists/WEB_APPS_PRODUCTION_READINESS_CHECKLIST_2026-06-26.md` — 1/42 done (2%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-crm/CRM_PRODUCTION_READINESS_PLAN.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1. Architecture — the data plane (corrected linchpin)

- **Live + backend-wired** (the real product): crm-core (contacts/companies/deals/tags/lists/segments/activity), documents + signing, ops/integrations, people, growth, offers, sales-records, research, twilio, webhooks, admin/manager dashboards.
- **Dead mock prototypes** (every route `createRedirectRoute`s away to a live surface; zero external importers): **decks, lead-magnets, content/scripts, legal**, plus mock-only pages `admin/ai-review`, `admin/brand-themes`, `research/user-research-detail`, and the `sandbox-crm` stub. These are **not gaps to wire up — they are dead code to delete** (or deliberately promote).
- **Legacy `crm_pages/` (63 files): fully dead** — 0 of 63 imported/routed; superseded by `src/features/*/pages`. Safe to delete.

### Phase 3 — 2. What's already production-grade (don't redo)

- **Backend**: real Postgres-backed CRM API with session auth, feature flags, rate-limit policy, CSRF.
- **Error handling**: `CrmAppErrorBoundary` (telemetry + recovery actions) at App + ClientRoot; `RouteErrorBoundary` per route; `CrmLoadErrorState`; `CrmLiveDataUnavailableRoute` gating layer that disables routes lacking live data. 157 loading-state usages.
- **Telemetry**: 4/5 platform-event families verified emitting (`crm.workspace.bootstrapped`, `mode.changed`, `operational.alert`, degraded/auth/mutation). `reportFrontendError` wired.
- **Kill switches**: all 3 verified wired and effective (`NEXT_PUBLIC_CRM_DISABLE_DOCUMENT_CREATION` / `_PUBLIC_SIGNING` / `_INTEGRATIONS` → `CrmOperationalControlUnavailableRoute`).
- **Auth safety**: dev auto-login (`test@test.com`/`test`) triple-gated — non-prod + flag + localhost-only. Cannot reach a real hostname.
- **Secrets**: `bun run security:secrets` exits clean; env examples are all `replace-me` placeholders.
- **Tests**: ~68 substantive test files (~7.3k LOC) — governance/behavior tests (route-manifest parity, "no `/mock-` imports in routes", smoke coverage), not trivial.
- **Hygiene**: 0 tracked build-artifact dirs (the `*.next-build-node_modules-*` noise is gitignored 0-byte dirs); genuinely 0 TODO/FIXME.

### Phase 4 — 3. Production gaps — prioritized

- [ ] Assess & close: **`check-types` is non-functional → 257 hidden type errors.** `apps/crm-tool/src/app/tsconfig.json` `extends` `../../../../tsconfig.frontend.base.json`, which resolves to a repo-root path that **doesn't exist** (real file is `launch/tsconfig.frontend.base.json`; no root symlink). tsc dies on `TS5083` before checking anything. Also `ignoreDeprecations: "5.0"` vs installed **TS 6.0.3** → `TS5101` masks output. Shared defect across creative/customer-success/finance/legal/product/tech apps. **Fix the extends path (or add the root symlink) + bump `ignoreDeprecations` to `"6.0"`.** Then triage the 257 errors (see P1.4).
- [ ] Assess & close: **Missing workspace symlinks.** Root `node_modules` lacks `sonner` / `react-hook-form` / `solid-js` (present in `.bun` store + lockfile, not linked). Breaks `crm-route-manifest` test and ~16 of the type errors. **Run a clean `bun install`.**
- [ ] Assess & close: **Test gates silently under-run.** `test:readiness` names 17 suites but runs from `src/app`, so 5 suites at `src/features/...` never execute (bad relative paths). And `test:production`'s type gate is a no-op due to #1. **Fix paths; make the gate fail loud on missing suites.**
- [ ] Assess & close: **257 type errors** once typecheck runs — 92% (237) from `features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx`: Solid.js components checked against React's JSX runtime because `solid-js` types don't resolve (one config/pragma cascade, not 233 bugs). The automations builder is a **live, backend-implemented** surface, so this matters. Fix solid-js JSX config/isolation, then clear residual real errors.
- [ ] Assess & close: **Niches ships empty.** `features/offers/utils/niche-document-registry.ts` `require.context`s `libraries/artifacts/Niches`, which **doesn't exist** — webpack warns (not errors), so it slips CI. Restore the artifacts dir or remove the feature.
- [ ] Assess & close: **Dead-code removal** (aligns with current `cleanup/app-shell-structure` branch): delete `crm_pages/` (63 files), the redirect-only mock features (decks, lead-magnets, content/scripts, legal), `sandbox-crm`, and dead reconnect telemetry. This dead layer is large enough that it produced a false-negative in our own backend audit. Decision needed: **delete vs. promote** each.
- [ ] Assess & close: **Operational-doc drift** (`OPERATIONAL_READINESS.md`): `crm.workspace.reconnect.requested/completed` are exported + unit-tested but **never emitted** (dead). Dashboards/alerts section is **aspirational prose** — no dashboard-as-code / alert rules anywhere in repo; the "test" only asserts the markdown contains the metric strings. Either implement (wire reconnect events; add dashboard/alert config) or mark "not yet implemented" so on-call isn't misled.
- [ ] Assess & close: **Tooltip a11y**: `crm:tooltip-audit` fails — 14 files import `Tooltip` from `recharts` directly instead of the required `CrmRechartsTooltip` wrapper (decks/growth/lead-magnets/offers). (Some overlap with dead-code removal.)

### Phase 5 — 5. Corrections to prior beliefs (so the next reader doesn't repeat them)

- ❌ "CRM backend is largely absent / requests 404 to mocks." → ✅ Real Postgres-backed API in `services/chat/chat-gateway`; the first audit searched only `services/App-Shell/app-shell`.
- ❌ "Mock prototypes (decks/lead-magnets/content) are the biggest gap." → ✅ They're dead/redirect-routed code; the gap is the opposite (delete, don't build).
- ❌ "`OPERATIONAL_READINESS.md` proves readiness." → ✅ Kill switches + most telemetry are real, but reconnect events and dashboards/alerts are not.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-crm/CRM_PRODUCTION_READINESS_PLAN.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
