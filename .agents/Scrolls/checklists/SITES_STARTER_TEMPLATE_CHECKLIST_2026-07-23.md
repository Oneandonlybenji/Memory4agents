---
status: active
source-report: .agents/reports/frontend-and-design/component-index/by-area/sites-starter-template.md
source-basename: sites-starter-template.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2
queued-from: .agents/Scrolls/checklists-queue/SITES_STARTER_TEMPLATE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# SITES_STARTER_TEMPLATE — execution checklist

Source report: `sites-starter-template.md` (`.agents/reports/frontend-and-design/component-index/by-area/sites-starter-template.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Component index — `sites/_starter-template`.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md` — 33/57 done (58%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/frontend-and-design/component-index/by-area/sites-starter-template.md` and confirm which findings are still true in the current repo
  - 2026-07-24: Current source includes the backported starter engines and pages that the component report/index undercounts or flattens, including `DynamicForm.astro`, `BookingScheduler.astro`, `QuizModule.astro`, `EstimateModule.astro`, `PublicRoutePage.astro`, `SiteHeader.astro`, `SiteFooter.astro`, generated page indexes, and the public engine scripts.
- [x] Diff scope against the related checklists above; strike anything they already track
  - 2026-07-24: `.agents/Scrolls/checklists/starter-template-backport-checklist-2026-07-21.md` is the actual execution history for the starter backport. Its remaining open rows are verifier follow-up residue, not an indication that the files are absent in current source.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-07-24: No starter source edit needed in this pass. The actionable update was Lead Caravan's per-niche CTA wiring to the already-present stack-specific template preview routes.

### Phase 2 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks
  - 2026-07-24: `bun run sites:starter:validate` passed (`22` registry entries, `22` package names, `76` relative imports checked).
- [ ] Update `.agents/reports/frontend-and-design/component-index/by-area/sites-starter-template.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: sites/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
