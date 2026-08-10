---
status: active
source-report: .agents/reports/frontend-and-design/component-index/by-area/tool-shell-apps.md
source-basename: tool-shell-apps.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/TOOL_SHELL_APPS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# TOOL_SHELL_APPS — execution checklist

Source report: `tool-shell-apps.md` (`.agents/reports/frontend-and-design/component-index/by-area/tool-shell-apps.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component index — `tool/shell-apps`.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md` — 73/131 done (56%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [N/A] Re-read `.agents/reports/frontend-and-design/component-index/by-area/tool-shell-apps.md` and confirm which findings are still true in the current repo — 2026-08-03: this report is a static component *catalog* (132 files, 97 entries: `Path`/`Kind`/`Purpose`/`Props`/`Uses` per component), not a findings report — every entry describes what a file does, it does not assert a defect or drift claim. Confirmed the surface it catalogs still exists: `tool/shell-apps/` is present on disk with `admin-dashboard/`, `public-frontend/`, `compose.yml`, `README.md`. There is nothing here that can go stale in the "still true / no longer true" sense the other reports in this bucket have.
- [N/A] Diff scope against the related checklists above; strike anything they already track — 2026-08-03: the related checklist `chat-app-shell-intent-and-tool-routing-checklist-2026-07-16.md` is owned by another in-progress lane (excluded from this pass's edit scope per the P1-06 brief); read-only check shows it currently at 107/193 done (`bun run checklists:count`, 2026-08-03 — actively moving, not stale idle work this file needs to duplicate).
- [N/A] Decide scope: execute / partially execute / retire the report (record the decision here) — 2026-08-03: **no execution applicable.** A component catalog has no backlog to burn down; its only useful action is periodic regeneration if `tool/shell-apps` changes shape, which is a documentation-refresh concern for the report's owner, not an App-Shell checklist-gardening action.

### Phase 2 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks — n/a this pass, no code executed against a descriptive catalog.
- [ ] Update `.agents/reports/frontend-and-design/component-index/by-area/tool-shell-apps.md` so it reflects reality (or mark it retired) — **deferred**: out of this checklist agent's file scope (`.agents/reports/**` prose report). The catalog still matches a live directory; no correction is owed, only optional refresh if `tool/shell-apps` changes.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — deferred with the row above; not run this pass (owner-run generator).
