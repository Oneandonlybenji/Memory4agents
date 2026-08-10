# Master Index of `.agents/` Indexes — Report

> Companion report for [`.agents/INDEX.md`](../../INDEX.md).

## Purpose / what it catalogs
`.agents/INDEX.md` is the top-level jump table to every file under `.agents/` whose name contains "index" (99 as of the last run), including the gitignored `reports/` lane and historical `moved-docs/`/`archive/` lanes. For each one it reports a **link-integrity rating** — 🟢 ≥95% of internal relative links resolve, 🟡 ≥70%, 🔴 <70%, ⚪ for `.json`/`.csv` data payloads (existence-only check). It explicitly does not — and says it does not — measure completeness, only dead links.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated (the `<!-- index:auto:catalog:start/end -->` block in the file is machine-written; the header prose above it is hand-maintained).

## Coverage & known gaps
As of the last generation: 99 index files, 🟢 83 · 🟡 3 · 🔴 6 · ⚪ 7. The 🔴 entries are real, named drift, not guesses — e.g. `knowledge-base/design system/INDEX.md` and `knowledge-base/design-system/INDEX.md` both show 0/18 links resolving (`../../tokens`, `../../themes`, `../../utilities`, +15 more broken), and `knowledge-base/Scrolls/apps/Shellscrolls/checklists/legacy/memory/checklist-index.md` is 0/45. Several `moved-docs/` and `Scrolls/archive/` entries are flagged in their own Notes column as historical/archived, so a 🔴 there is expected and lower-priority. The file is honest about its own limits (rating ≠ freshness), so no gaps beyond what it already discloses were found in this pass.

## How to use it
Reach for this file first when hunting for "is there an index for X" or when triaging link rot across `.agents/`. Grep the Catalog table by directory heading rather than reading the whole ~340-line file top to bottom. Treat 🔴/🟡 rows as a prioritized cleanup queue — fix the broken relative links in the target file (or regenerate the source if it's a generated index) and rerun `bun run index:check:write` to confirm the rating flips green.
