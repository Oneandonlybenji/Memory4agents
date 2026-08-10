---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md
source-basename: app-shell-color-token-cleanup-checklist.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_COLOR_TOKEN_CLEANUP_CHECKLIST_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_COLOR_TOKEN_CLEANUP_CHECKLIST — execution checklist

Source report: `app-shell-color-token-cleanup-checklist.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Shell Color Token Cleanup Checklist — sections: Current Baseline; Checklist; Acceptance Criteria; Verification.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] Decide sandbox ownership before bulk edits.
- [ ] Clean `semantic-theme.css`.
- [ ] Replace direct Tailwind color utilities in app-shell production surfaces.
- [ ] Replace theme fallback literals.
- [ ] Replace arbitrary color utilities.
- [ ] Refresh app-shell counts.
- [ ] App-shell production color debt is zero or documented separately from sandbox/generated debt.
- [ ] `semantic-theme.css` has zero raw color literals and zero direct `--palette-*` feature usage.
- [ ] App-shell top debt files no longer dominate the repo-wide top color debt table.
- [ ] No new direct Tailwind palette utilities are introduced in app-shell production code.

### Phase 3 — Current Baseline

- [ ] Assess & close: App-shell color debt: 16,410 color findings across 593 files.
- [ ] Assess & close: Main kinds:
- [ ] Assess & close: `tailwind_color_utility`: 11,968
- [ ] Assess & close: `color_literal`: 3,869
- [ ] Assess & close: `theme_fallback_literal`: 416
- [ ] Assess & close: `palette_token_usage`: 115
- [ ] Assess & close: `arbitrary_color_utility`: 42
- [ ] Assess & close: Highest-priority file outside sandbox/demo bulk: `apps/app-shell-app/platform/app-shell/src/style/semantic-theme.css`.

### Phase 4 — Checklist

- [ ] Assess & close: Classify `apps/app-shell-app/sandbox-apps/**` as production, generated demo, or sandbox debt.
- [ ] Assess & close: If sandbox debt is not production-blocking, route it into a separate audit bucket.
- [ ] Assess & close: If sandbox debt is production-blocking, create a batched migration plan by sandbox app family.
- [ ] Assess & close: Replace raw color literals with semantic tokens.
- [ ] Assess & close: Replace direct `--palette-*` usage with `--surface-*`, `--text-*`, `--icon-*`, `--status-*`, or `--brand-*`.
- [ ] Assess & close: Keep palette references only in palette/token-source files.
- [ ] Assess & close: Rerun the audit and confirm this file drops from the top debt list.
- [ ] Assess & close: Prefer semantic utility classes where available.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-shell-color-token-cleanup-checklist.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
