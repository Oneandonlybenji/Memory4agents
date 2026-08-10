# .agents Reorg — Inventory Snapshot (2026-06-08) — Report

> Companion report for [`reorg-inventory-2026-06-08.md`](../../../../Scrolls/indexes/reorg-inventory-2026-06-08.md).

## Purpose / what it catalogs

A point-in-time inventory produced by "Phase 1 (1D)" of a `.agents/` docs reorg effort, feeding a "Phase 2" plan. It counts `.agents/Scrolls/` files per category (checklists 176, strategies 34, "To Filter" 33, architecture 32, research 30, indexes 23, reports 22, archive 22, plus empty `projects`/`roadmaps`), proposes destination folders for each of the 33 uncategorized "To Filter" files (flagging likely duplicates of committed `knowledge-base/design system/` docs), confirms all 11 app-scroll directories already carry the standard 9-subdir layout, and leaves notes for Phase 2/3 (biggest win is trimming ~16,488 generated `checklist-tasks` files; `.agents/MEMORY.md` fixes must go in the generator, not by hand-edit).

## Source of truth & refresh command

- **Refresh:** No automated generator — hand-maintained; edit the file directly.
- **Check:** `bun run index:check` (per batch assignment; note this file is a historical snapshot, not a live-tracked index, so the check's relevance to this specific file's content is limited to link-integrity, not freshness).
- **Kind:** point-in-time snapshot report, explicitly dated 2026-06-08 and marked "Local/gitignored" in its own header — a one-off artifact for a specific reorg phase, not an ongoing generated index.

## Coverage & known gaps

By its own admission this is a snapshot: file counts and the "To Filter" destination proposals reflect the repo state on 2026-06-08. It is now well over a month old relative to "today" (2026-07-11) — the "To Filter" file list, category counts, and even the referenced `Legalscrolls/reports/`, `CRMscrolls/checklists/`, `Techscrolls/reports/` destinations may have already been executed or changed since this was written. It links forward to `../checklists/AGENTS_DOCS_REORG_PHASE_2.md`, which should be checked to see whether Phase 2 (and the proposed moves here) actually happened. No gaps beyond expected staleness were found in this pass.

## How to use it

Treat this as historical/planning evidence, not a live index — before acting on any proposed destination in section B, check whether the file still exists at its old "To Filter" path or was already moved (grep `.agents/Scrolls/` and `.agents/knowledge-base/Scrolls/` for the filename). Useful primarily to understand *why* the current Scrolls layout looks the way it does, and to find the linked Phase 2 checklist if that reorg work is still open.
