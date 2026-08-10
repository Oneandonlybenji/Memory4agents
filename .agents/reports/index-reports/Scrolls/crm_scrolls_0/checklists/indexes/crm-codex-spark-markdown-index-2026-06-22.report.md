# CRM Codex Spark Checklist Index (2026-06-22) — Report

> Companion report for [`.agents/Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.md`](../../../../../../Scrolls/crm_scrolls_0/checklists/indexes/crm-codex-spark-markdown-index-2026-06-22.md).

## Purpose / what it catalogs
A tiny, dated status snapshot for the CRM "Codex Spark" checklist lane: a single Green/Red/Yellow count table (Green 0, Red 0, Yellow 1) generated 2026-06-22. It is a health rollup, not a listing of individual checklists — no filenames or links appear in the file itself.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated-mirror — a companion JSON (`crm-codex-spark-health-index-2026-06-22.json`) sits alongside it in the same directory per the master `.agents/INDEX.md` catalog, suggesting this Markdown is a rendered view of that JSON's counts rather than an independently hand-written file.

## Coverage & known gaps
The master index rates this file 🟢 100% (0 structural links, so nothing to break). Given the "2026-06-22" date in the filename and today being 2026-07-11, this snapshot is roughly three weeks stale relative to the live CRM checklist state tracked elsewhere (e.g. `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` shows CRM at 300/675 done as of 2026-07-11). No obvious internal gaps in the file's own three-row table — it's just a point-in-time counter that hasn't been regenerated since.

## How to use it
Only useful as a historical marker for what the CRM Codex Spark lane looked like on 2026-06-22 — do not treat its counts as current. For live CRM checklist status, use `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` instead. If this dated snapshot is still needed going forward, regenerate a fresh dated copy rather than editing this one in place (it's named by date, implying each run produces a new file).
