# Knowledge Base Order Index — Report

> Companion report for [`ORDER_INDEX.md`](../../../../Scrolls/indexes/ORDER_INDEX.md).

## Purpose / what it catalogs
A raw, completeness-ranked inventory of every file consolidated into the knowledge base, generated during a documentation consolidation pass. Each row gives a rank, a completeness score (word count based), category (app/analysis/report/shared/service/package/doc/agent/tool), filename, relative path, line count, heading count, and word count — 64 rows total, from the largest (`sandbox-context-overview.md`, 8079 words) down to near-stub files (`sandbox-attributions.md`, 23 words). The file itself says it is "not the best first entry point for day-to-day retrieval" and defers to `README.md` for curated navigation.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — produced during a one-time consolidation pass (word/line/heading counts per file), but the assigned refresh/check commands are the generic `.agents` link-integrity pass, not a re-run of whatever script computed these counts. No generator script name is referenced in the file itself.

## Coverage & known gaps
Covers 64 files across app/analysis/report/shared/service/package/doc/agent categories at consolidation time. Because it is a snapshot from a past consolidation, it will silently drift as knowledge-base files are added, removed, or edited — the ranking/word-counts are not re-derived automatically by any command in this batch. This pass did not re-count words for any listed file, so no specific staleness is confirmed, only the structural risk that a hand-off, one-time-generated ranking carries.

## How to use it
Use `README.md` first for curated navigation, as the file itself instructs. Reach for this index only for broad audits or bulk review — e.g. to find the largest/most complete docs in a category, or to sanity-check that a file you expect to exist is (or isn't) in the consolidated set. Grep by category column or filename rather than reading top-to-bottom for a specific lookup.
