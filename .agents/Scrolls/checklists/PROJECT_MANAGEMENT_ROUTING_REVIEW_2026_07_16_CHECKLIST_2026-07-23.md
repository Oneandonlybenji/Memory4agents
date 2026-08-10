---
status: active
source-report: .agents/reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md
source-basename: PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md
category: app-project-management
lane: PMscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# PROJECT_MANAGEMENT_ROUTING_REVIEW_2026_07_16 — execution checklist

Source report: `PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md` (`.agents/reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Project Management Routing Review — sections: Related artifacts; Executive summary; Routing architecture; Route inventory; Findings; What is sound; Verification evidence; Proof boundaries.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_ROUTING_HARDENING_CHECKLIST_2026-07-16.md` — 19/38 done (50%), name-overlap score 3
  - `.agents/Scrolls/archive/checklists/by-source/design_system/base/checklists/runtime-source/apps/project-management.md` — 1/610 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md` — 200/217 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` — 175/190 done (92%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md` — 45/78 done (58%), name-overlap score 2
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive summary

- [ ] Assess & close: Five declared top-level compatibility routes are unreachable because App Shell does not claim or redirect them.
- [ ] Assess & close: Hidden and internal route states do not consistently control sidebar, command-palette, or direct-route exposure.
- [ ] Assess & close: Unknown `/projects/*` URLs silently redirect to the dashboard instead of producing a diagnosable not-found state.
- [ ] Assess & close: Module, manifest, README, and route-readiness metadata describe different levels of production maturity.

### Phase 3 — Routing architecture

- [ ] Assess & close: session check
- [ ] Assess & close: entitlement check
- [ ] Assess & close: subapp lookup
- [ ] Assess & close: Shell registration: `apps/app-shell-app/platform/app-shell/src/manifest/subapps.json`
- [ ] Assess & close: Shell access and forwarding: `apps/app-shell-app/src/app/proxy.ts`
- [ ] Assess & close: Next catch-all: `apps/project-management-app/src/app/[[...path]]/page.next.tsx`
- [ ] Assess & close: In-app router: `apps/project-management-app/src/app/routes.ts`
- [ ] Assess & close: Canonical route contract: `libraries/contracts/projects/src/routes.ts`

### Phase 4 — Findings

- [ ] Assess & close: `/workload/meetings`
- [ ] Assess & close: `/workload/agents`
- [ ] Assess & close: `/task-log`
- [ ] Assess & close: `/library`
- [ ] Assess & close: `/object-library`
- [ ] Assess & close: `/projects/operations/deals`
- [ ] Assess & close: `/projects/operations/conversations`
- [ ] Assess & close: `/projects/operations/agents`

### Phase 5 — What is sound

- [ ] Assess & close: Project Management is consistently registered at `/projects` on port `3003`.
- [ ] Assess & close: App Shell applies session and entitlement checks to the canonical workspace route.
- [ ] Assess & close: `/backend/*` handling is ordered before the app catch-all.
- [ ] Assess & close: The app is configured for remote backend access rather than silently falling back to mock data.
- [ ] Assess & close: Docker targets the backend service at `http://backend:8080`.
- [ ] Assess & close: Canonical route paths and the current implementation are in parity: 40 contract paths with no implementation-only paths.

### Phase 6 — Verification evidence

- [ ] Assess & close: Shell route guard passed with the repository's known baseline of seven violations.
- [ ] Assess & close: Shell manifest guard passed.
- [ ] Assess & close: App Shell on port `3000` was running.
- [ ] Assess & close: Project Management on port `3003` was running.
- [ ] Assess & close: Backend on port `8080` was healthy.
- [ ] Assess & close: Unauthenticated `http://127.0.0.1:3000/projects` returned a `307` to `/login?returnTo=%2Fprojects&proxyAlert=no_session`, confirming shell authentication ownership.
- [ ] Assess & close: The root alias and hidden-route results recorded above reproduced locally.

### Phase 7 — Recommended outcome

- [ ] Assess & close: Restore shell ownership of declared top-level aliases.
- [ ] Assess & close: Define and enforce route-state semantics across discovery and direct access.
- [ ] Assess & close: Replace wildcard dashboard fallback with a not-found surface and telemetry.
- [ ] Assess & close: Reconcile module, manifest, contract, and README status responsibilities.
- [ ] Assess & close: Add focused guards and complete authenticated/runtime proof.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-project-management/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
