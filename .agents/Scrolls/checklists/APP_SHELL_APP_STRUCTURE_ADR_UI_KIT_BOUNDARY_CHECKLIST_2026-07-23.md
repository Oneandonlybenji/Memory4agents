---
status: active
source-report: .agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md
source-basename: APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY — execution checklist

Source report: `APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md` (`.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Retirement pass — 2026-07-27

The triage hypothesis holds for this file: the source doc is `APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md`,
an **ADR** (a decision record), not a findings report — its "Decision" section already used
post-rename `apps/app-shell-app/` paths (dated 2026-06-13, after the app-shell-next→app-shell-app
rename), and re-checking every clause against today's filesystem confirms all four decisions are
still in force. Marking the four Phase 2 rows `[RETIRED]` here carries a slightly broader sense than
in the other two files in this wave: not "premise gone," but "the checklist generator's framing of
this ADR as an execution backlog was itself the error — each decision was independently re-verified
true today, so there is nothing left to execute against it." Two markers used (`[RETIRED]`, `[N/A]`),
same convention proposed in `APP_SHELL_DRIFT_REPORT_CHECKLIST_2026-07-23.md`.

## Strategy

- **What the report covers:** ADR: App Shell UI Kit Boundary — sections: Status; Context; Decision; Guardrails.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [N/A] Re-read `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md` and confirm which findings are still true in the current repo — 2026-07-27: done, see Retirement pass note above.
- [N/A] Decide scope: execute / partially execute / retire the report (record the decision here) — 2026-07-27: **retire wholesale**. This is an ADR (decision record); all 4 decisions confirmed in force. Nothing to execute.

### Phase 2 — Decision

- [RETIRED] 2026-07-27: Keep `apps/app-shell-app/shell_components/` as the design-system authoring — confirmed: `apps/app-shell-app/shell_components/` exists and is populated (e.g. `AccessibilityGuide.tsx`, `AccountSwitcher.tsx`, `AvatarLibrary.tsx`, …). In force.
- [RETIRED] 2026-07-27: Consume reusable UI through `@wa-aas/ui-kit` and documented subpaths. — confirmed: `design_system/base/mirrored-components/package.json` publishes `"name": "@wa-aas/ui-kit"`, and it's consumed by `apps/app-shell-app`, `apps/chat-app`, `apps/creative-app`, `apps/crm-app`, `apps/customer-success-app` (and more) via `"@wa-aas/ui-kit": "workspace:*"` in each `src/app/package.json`. In force.
- [RETIRED] 2026-07-27: Keep `libraries/platform/ui` as a legacy compatibility shim, not a new import — confirmed: `libraries/platform/ui/` still exists (`README.md`, `COMPONENT_COVERAGE.md`, `component-coverage.json`, …). In force.
- [RETIRED] 2026-07-27: Keep sandbox-only UI in `apps/app-shell-app/src/sandbox/sandbox_components` — confirmed: `apps/app-shell-app/src/sandbox/sandbox_components` and `apps/app-shell-app/src/sandbox/src/sandbox_components` both exist. In force.

**Guardrails note (not a separate row, context only):** the ADR's own "Guardrails" section already says CI wiring is pending owner confirmation ("should be wired into CI after the workflow owner confirms…"). Re-checked 2026-07-27: still no matching workflow found (`rg -l "check:drift|check-app-component-boundaries" .github/workflows` → no hits) — consistent with the ADR's own honest self-description, not new drift.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks — n/a this pass (doc-only annotation, no product code touched).
- [ ] Update `.agents/reports/frontend-and-design/APP_SHELL_APP_STRUCTURE_ADR_UI_KIT_BOUNDARY.md` so it reflects reality (or mark it retired) — **deferred**: out of this checklist agent's file scope (`.agents/reports/**`). The ADR text itself needs no changes (all 4 decisions verified in force); an owner could add a one-line "reconfirmed 2026-07-27" note but that's optional, not corrective.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — deferred with the row above; not run this pass.
