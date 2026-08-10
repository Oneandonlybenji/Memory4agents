# Report-Doc Index (GYR + checklist completion) — Report

> Companion report for [`.agents/Scrolls/indexes/REPORT_DOC_INDEX.md`](../../../../Scrolls/indexes/REPORT_DOC_INDEX.md).

## Purpose / what it catalogs
A generated cross-reference between every report under `.agents/reports/**` (319 total) and the checklist(s) it links to, rated 🟢 complete / 🟡 in progress / 🔴 not started / ⚪ no filename-level checklist link found. It leads with a summary table (15 green, 56 yellow, 13 red, 235 no-link; overall linked-checklist completion "5674/33511 rows done, 17%"), then a dedicated "⚪ No filename-level checklist link found" table (235 rows) with a "likely topical lane" hint per report, then a full "All reports" table with rating, category, checklist count, done/open/total rows, %, and the specific attached checklist(s) with their own roll-ups.

## Source of truth & refresh command
- **Refresh:** `bun run index:refresh -- --only report-doc-index`
- **Check:** `bun run index:refresh:check -- --only report-doc-index`
- **Kind:** generated — the file's own header states "_Generated 2026-06-30T22:51:23.669Z by scripts/quality/strategy-report-index.mjs — regenerate with `bun run report:index`._" Note this repo-internal regenerate hint (`bun run report:index`) differs from the batch-assigned refresh command (`bun run index:refresh -- --only report-doc-index`); both target the same generator family but confirm which is current before relying on either name blindly.

## Coverage & known gaps
Covers all 319 reports found under `.agents/reports/**` at generation time (2026-06-30), with an explicit caveat printed in the file itself: ⚪ "is a signal to check, not a proven gap" — many app reports are tracked topically in a scroll lane (e.g. `.agents/apps/Chatscrolls/checklists/`) without naming a checklist file, so the 235 ⚪ rows require manual triage rather than being treated as untracked work. Being dated 2026-06-30, any reports added/moved/retired since then are not reflected until the generator is re-run.

## How to use it
Reach for this when triaging which reports have stale/unlinked checklists, or when computing overall checklist-completion posture across the repo. Use the Summary table for a quick health check, grep the "⚪ No filename-level checklist link found" table by category to find candidates for topical-lane verification, and use the "All reports" table's "Likely topical lane" / "Attached checklist(s)" columns to jump straight to the relevant `.agents/apps/*scrolls/checklists/` or `.agents/Scrolls/checklists/` file rather than reading linearly.
