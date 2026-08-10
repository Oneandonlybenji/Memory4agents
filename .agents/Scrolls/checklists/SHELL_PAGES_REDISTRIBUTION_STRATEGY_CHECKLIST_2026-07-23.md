---
status: active
source-report: .agents/reports/frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md
source-basename: SHELL_PAGES_REDISTRIBUTION_STRATEGY.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/SHELL_PAGES_REDISTRIBUTION_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# SHELL_PAGES_REDISTRIBUTION_STRATEGY — execution checklist

Source report: `SHELL_PAGES_REDISTRIBUTION_STRATEGY.md` (`.agents/reports/frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** shell_pages Redistribution Strategy — sections: 1. The honest reframe; 2. Per-page disposition; 3. Migration mechanics (per page); 4. Sequencing (waves, lowest-risk first); 5. Risks & open questions; 6. Bottom line.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 2. Per-page disposition

- [ ] Assess & close: Auth — shell has these at `src/app/{login,sign-in,create-account,forgot-password,reset-password,confirm-email}`:
- [ ] Assess & close: Settings/account — shell owns these surfaces: SettingsPage, ProfilePage, AppearancePage,
- [ ] Assess & close: Dead redirects: CacheBustRedirect, ViewOptionsRedirect, ViewOptionsPage, ViewOptionsPageNew.

### Phase 3 — 3. Migration mechanics (per page)

- [ ] Assess & close: **Place the file** in the app's pages dir following its convention:
- [ ] Assess & close: **Normalize the export** to the app's shape. `routes.ts` lazy-imports named exports:
- [ ] Assess & close: **Register the route** in the app's `route-contract.ts` (canonical route + nav metadata
- [ ] Assess & close: **Port imports as-is.** Pages already import only shared libs — `@wa-aas/ui`,
- [ ] Assess & close: **Wire into the launchpad / subapp manifest** if the page is a top-level destination
- [ ] Assess & close: **Drop the original** from `shell_pages/` only after the target route renders.
- [ ] Assess & close: `apps/**` must not import `services/**` — these pages don't; safe.
- [ ] Assess & close: `apps/subapps/*/**` must not import other subapps — keep each page importing only shared

### Phase 4 — 4. Sequencing (waves, lowest-risk first)

- [ ] Assess & close: **Wave 0 — Archive (no app changes).** Confirm the ~16 shell-duplicate + dead-redirect
- [ ] Assess & close: **Wave 1 — sandbox.** Move the ~22 demos/kits into `apps/sandbox`. Self-contained,
- [ ] Assess & close: **Wave 2 — admin & tech.** Operator + devops consoles. Higher value, well-bounded.
- [ ] Assess & close: **Wave 3 — product.** The agents/AI/workflow surface (~19) — the most valuable and the
- [ ] Assess & close: **Wave 4 — finance / chat / dashboards.** The 3 stragglers + the dashboard template.

### Phase 5 — 5. Risks & open questions

- [ ] Assess & close: **Two AgentsPage variants** (`AgentsPage` + `AgentsPage2`) and `ViewOptionsPage(New)` —
- [ ] Assess & close: **`@wa-aas/workspace-ui/LegacyWorkspaceLayout`** dependency in several pages couples them
- [ ] Assess & close: **Backend coupling:** agents/workflow/integration pages likely expect APIs that may not
- [ ] Assess & close: **Deletion is irreversible from the working tree** (the new app is untracked) but every
- [ ] Assess & close: **Decide product-vs-tech** for MasterSchema / Objects / ContentSchemaExplorer with owners.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/SHELL_PAGES_REDISTRIBUTION_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
