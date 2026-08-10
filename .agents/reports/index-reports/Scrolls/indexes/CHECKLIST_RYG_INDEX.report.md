# Checklist RYG Index — Report

> Companion report for [`.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md`](../../../../Scrolls/indexes/CHECKLIST_RYG_INDEX.md).

## Purpose / what it catalogs
The repo-wide Red/Yellow/Green checklist dashboard, generated 2026-07-11 by `services/project-management/checklist-refresh`. At the top it carries an "Everything In Progress" progress table summing per-app/tool/site `*.final.md` roll-ups (currently 4757/8580, 55% of tracked checkbox rows complete, broken down by 11 apps + Tools + Sites). Below that it classifies every active/archived checklist under `.agents/Scrolls/checklists/**` into Green (28, archived+complete), Yellow (168, some done + some open, split into "Yellow 1 - active" edited in the last 7 days vs "Yellow 2 - stalled"), and Red (41, zero completed rows, grouped into 5 roadmap-difficulty milestones). It also publishes per-checklist and per-category effort estimates (hours, tokens, Codex/Claude split, ease rating).

## Source of truth & refresh command
- **Refresh:** `bun run index:refresh -- --only checklist-ryg-index` (this batch entry's exact refresh command — narrower than the generic `checklists:refresh` mentioned inside the file itself)
- **Check:** `bun run index:refresh:check -- --only checklist-ryg-index`
- **Kind:** generated (explicitly stamped "Generated: 2026-07-11" and self-documents its own classification rules and verification gate before state transitions).

## Coverage & known gaps
This is one of the largest and most load-bearing indexes in `.agents/` (451 lines total, only partially read in this pass). The master `.agents/INDEX.md` rates the *underlying data file* `Scrolls/indexes/CHECKLIST_RYG_INDEX.json` as `⚪ data` and this Markdown mirror at 🟢 100% (200/201 links) with one named broken link: `../../../services/project-management/checklist-refresh`. That's the generator's own self-reference — the doc points at its generator's owning path and that link is currently dead, worth fixing since it's the file's provenance pointer. The file's own classification rules note that verification (`bun run checklists:refresh`) runs before any checklist can move state, and unknown checked rows get written back as follow-up tasks — so the numbers reflect a verified pass, not raw grep counts, as of its stamped generation date.

## How to use it
This is the entry point for "what's actively being worked on right now" across the whole repo — start at "Everything In Progress" for the macro view, then jump to "Yellow 1 - active" (recently touched, prioritized) before "Yellow 2 - stalled" or the Red roadmap milestones. Do not whole-read it; grep for a checklist filename or app name to find its row, or use the category subheadings (App & Product Completion, Design System & UI Quality, Platform/Runtime/Infra, Security/Auth/Compliance, Data/Automation/Integrations) to scope a search. The `/red` and `/yellow` skills/commands are built to scout this index adversarially before checking items off — prefer those over hand-editing this generated file.
