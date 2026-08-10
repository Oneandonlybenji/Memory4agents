---
status: active
source-report: tool/landing-page-design-system-inventory/reports/APP_PAGES_INDEX.report.md
source-basename: APP_PAGES_INDEX.report.md
category: index-reports
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/S_BY_SOURCE_DESIGN_SYSTEM_BASE_CHECKLISTS_APP_PAGES_INDEX_REPORT_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# S_BY_SOURCE_DESIGN_SYSTEM_BASE_CHECKLISTS_APP_PAGES_INDEX_REPORT — execution checklist

Source report: `APP_PAGES_INDEX.report.md` (`tool/landing-page-design-system-inventory/reports/APP_PAGES_INDEX.report.md`)
Covered companion report: `DESIGN_SYSTEM_USER_PAGES_INDEX_2026-07-25.report.md` (`.agents/reports/index-reports/tool/landing-page-design-system-inventory/reports/DESIGN_SYSTEM_USER_PAGES_INDEX_2026-07-25.report.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** App Page Checklists Index — Report — sections: Purpose / what it catalogs; Source of truth & refresh command; Coverage & known gaps; How to use it.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### 2026-07-30 — Tool Ownership Move

- [x] Create the landing-page design-system inventory tool capsule without touching `design_system/base`.
- [x] Move the generated app-page audit mirror out of `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/` and into the tool.
- [x] Update durable report/index/checklist references so readers resolve the new tool-owned path.
  - Evidence: moved the report wrapper to `tool/landing-page-design-system-inventory/reports/APP_PAGES_INDEX.report.md`, updated this checklist source metadata, and removed the stale app-page by-source section from `.agents/INDEX.md`.
- [x] Verify the old mirror path is gone, `design_system/base` is unchanged, and the moved Markdown is still readable.
  - Evidence: `test -d`/`test -e` checks returned missing for the old `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/`, old `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/`, old `.agents/knowledge-base/Scrolls/indexes/DESIGN_SYSTEM_USER_PAGES_INDEX_2026-07-25.md`, old companion report path, and old project-management public mirror. A focused old-location `rg` returned no matches; both `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.json` and `services/App-Shell/memory/indexes/CHECKLIST_RYG_INDEX.json` parse with `oldPathHits=0`; `find tool/landing-page-design-system-inventory/checklists/app-pages -type f -name '*.md'` lists 15 moved Markdown files.

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.report.md` and confirm which findings are still true in the current repo
  - 2026-07-25: Related source surfaces rechecked for the user-facing design-system page index. The existing by-source generated mirror remains useful as historical audit material, but it is stale relative to the current generator scan.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here)
  - 2026-07-25 decision: partially execute. Created a durable user-facing design-system page/tool index under `.agents/knowledge-base/Scrolls/indexes/`; left the broader report-retirement and generated mirror reconciliation rows open.

### Phase 2 — Source of truth & refresh command

- [ ] Assess & close: **Refresh:** `bun run --no-install --cwd design_system/base generate:app-page-checklists` (or `node design_system/base/scripts/generate-app-page-checklists.mjs`) — the file's own "Refresh" section names this generator, distinct from the batch-assigned `index:check:write`.
  - 2026-07-25: Stale command confirmed. `design_system/base/package.json` does not define `generate:app-page-checklists`, `design_system/base/scripts/generate-app-page-checklists.mjs` does not exist, and the live generator is `design_system/scripts/generate-app-page-checklists.mjs`. The live generator writes `design_system/checklists/app-pages`, while this Scrolls mirror is under `.agents/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/`.
- [ ] Assess & close: **Check:** `bun run index:check`
- [ ] Assess & close: **Kind:** generated (audit material, explicitly marked "not a direct manual checklist" in the file's own Execution Policy).

### Phase 3 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks
  - 2026-07-25: Scoped doc verification passed for `.agents/knowledge-base/Scrolls/indexes/DESIGN_SYSTEM_USER_PAGES_INDEX_2026-07-25.md`: sanity read, `git diff --check`, source inventory read-only scan, and `bun --no-install scripts/tools/tools-index.mjs --check` (no drift). `bun run index:check:write` was attempted twice; the bounded retry timed out after 5 minutes, so `.agents/INDEX.md` registration remains unproven.
- [x] Update `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.report.md` so it reflects the tool-owned mirror path (or mark it retired)
  - Evidence: report wrapper moved to `tool/landing-page-design-system-inventory/reports/APP_PAGES_INDEX.report.md`; the old `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/` directory was removed.
- [x] Run `bun run report:master-chief` and confirm this report is no longer ⚪
  - Evidence: elevated `bun run report:master-chief` completed and regenerated `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` plus `.agents/reports/index-reports/MASTER_CHIEF_REPORT.md`; the removed `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.report.md` no longer appears as a Report-Doc Index source row because the report wrapper is now tool-owned at `tool/landing-page-design-system-inventory/reports/APP_PAGES_INDEX.report.md`.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line 46: Re-read `.agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.report.md` and confirm which find... (missing path: .agents/reports/index-reports/Scrolls/checklists/by-source/design_system/base/checklists/app-pages/INDEX.report.md)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: design_system, tool/, design_system/, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
