---
status: active
source-report: .agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md
source-basename: app-shell-components.md
category: frontend-and-design
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_COMPONENTS_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_COMPONENTS — execution checklist

Source report: `app-shell-components.md` (`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Shell Component Checklist — sections: Summary; Notes; Coverage Tasks; Source Roots; Component Inventory.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md` — 189/373 done (51%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-components/app-shell-components.md` — 169/173 done (98%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Shellscrolls/checklists/app-shell-components.md` — 169/173 done (98%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Retirement pass — 2026-08-03 (P1-06 lane)

**Wholesale retire — duplicate re-generation of already-tracked work.** The source report
(`.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md`,
a frozen 2026-07-24 snapshot) has identical "Summary"/"Notes"/"Coverage Tasks" content to
`.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md` — the same 4
Coverage Tasks word-for-word ("Confirm each checked source file...", "Mark components that should
migrate...", "Add or link Storybook/API/a11y coverage...", "Verify keyboard, responsive,
forced-colors, and reduced-motion..."). This checklist's own frontmatter names that file (and its
Shellscrolls/by-source siblings) as related. The DS-checklists copy already has these 4 rows closed
with dated evidence (2026-06-30 audits) and, as of this same pass (2026-08-03), is fully closed at
370/370 (see that file's "P1-06 note" for the false-positive-verifier fix applied there). There is
nothing left in this file that isn't already answered, more thoroughly, in that successor.

**Successor:** `.agents/Scrolls/checklists/DS-checklists/app-components/app-shell-components.md`
(370/370 done as of 2026-08-03).

## Checklist

### Phase 1 — Triage & scope

- [N/A] Re-read `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md` and confirm which findings are still true in the current repo — 2026-08-03: duplicate of already-tracked content, see Retirement pass note above.
- [RETIRED] Diff scope against the related checklists above; strike anything they already track — 2026-08-03: fully superseded by `DS-checklists/app-components/app-shell-components.md` (370/370 done).
- [N/A] Decide scope: execute / partially execute / retire the report (record the decision here) — 2026-08-03: **retire wholesale**, duplicate of a fully-closed successor.

### Phase 2 — Carry-over open items from the report

- [RETIRED] Confirm each checked source file still belongs in this app-owned component surface. — 2026-08-03: same row already closed with a dated 2026-06-30 audit in `DS-checklists/app-components/app-shell-components.md`.
- [RETIRED] Mark components that should migrate to `@wa-aas/ui` or another shared package. — 2026-08-03: same row already closed (promotion-candidate list) in the successor file.
- [RETIRED] Add or link Storybook/API/a11y coverage for reusable components. — 2026-08-03: same row already closed (linked to `libraries/platform/ui/COMPONENT_COVERAGE.md` + `FullLibrary.tsx`) in the successor file.
- [RETIRED] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive UI. — 2026-08-03: same row already closed (cites `baseline.css` + `motion.tsx`) in the successor file.

### Phase 3 — Summary

- [N/A] Assess & close: App: App Shell — descriptive metadata, not a finding.
- [N/A] Assess & close: Component files: 171 — descriptive metadata (stale count vs. the successor's 183 — component count naturally drifts; not a defect to fix here).
- [N/A] Assess & close: UI primitive files: 0 — descriptive metadata.
- [N/A] Assess & close: Source roots: 2 — descriptive metadata.

### Phase 4 — Notes

- [N/A] Assess & close: The public shared UI package also has enforced coverage in libraries/platform/ui/COMPONENT_COVERAGE.md. — descriptive, not a finding.
- [N/A] Assess & close: The app-shell component-library screen now exposes a live checklist in apps/app-shell-app/shell_components/FullLibrary.tsx. — descriptive, not a finding.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks — n/a, doc-only retirement.
- [ ] Update `.agents/reports/frontend-and-design/from-moved-docs/design_system/checklists/app-components/app-shell-components.md` so it reflects reality (or mark it retired) — **deferred**: out of this checklist agent's file scope (`.agents/reports/**` prose report). Flagging for an owner: this source report is itself a stale `from-moved-docs` duplicate of live design-system content and is a good candidate for retirement at the report level too.
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪ — deferred with the row above.
