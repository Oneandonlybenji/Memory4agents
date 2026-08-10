# Reports Index — Report

> Companion report for [`INDEX.md`](../../INDEX.md).

## Purpose / what it catalogs

The "browse-everything" index of the entire `.agents/reports/` lane: 312 files total (as of
generation, 2026-06-30) grouped into the 16 category folders from the reports README
(`agents-and-models`, `app-chat`, `app-crm`, ..., `strategy-and-assessments`), each with a per-file
link, human title, and date. Non-markdown files (CSV/JSON/PNG/HAR/log) are listed under collapsible
`<details>` blocks per category rather than inline. It explicitly distinguishes itself from
`REPORTS_MANIFEST.csv` (old→new path migration map) and the separately-generated RYG completion
view at `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` (via `bun run report:index`).

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated — the file states "Generated 2026-06-30" and its content (category counts,
  per-file title extraction, non-markdown collapses) is clearly script-produced, not hand-typed.
  Whether `index:check:write`/`index:check` (this batch's given commands) are literally that
  generator or only the master-`.agents/INDEX.md` link-integrity checker was not resolved in this
  pass — unlike other entries in this batch, this file's own generation note doesn't name a distinct
  script, so it's plausible these commands *are* its real generator. Treat the "Kind" line as
  provisional pending a check of `package.json`'s `index:check*` script bodies.

## Coverage & known gaps

The `.agents/reports/` tree is gitignored per root `CLAUDE.md` ("regenerable/local-only"), so this
index's 312-file count is a snapshot of whatever was on disk at generation time (2026-06-30, ~11
days before today) — it will drift as reports are added/moved without a regeneration. No content
gaps found in the categories read in this pass (agents-and-models, app-chat, app-crm,
app-customer-success, app-finance, app-game, app-product, app-project-management, checklists,
data-exports, data-security-compliance, evidence-and-runs, and the start of frontend-and-design);
the remainder of the file (platform-and-devops, scripts-and-tools, strategy-and-assessments) was
truncated by the read tool's page cap and not fully re-verified in this pass.

## How to use it

Use this to browse or link to a specific report by category rather than crawling the reports tree
directly — it's the flat human-readable map. After adding or moving report files, re-run its
generator and update `REPORTS_MANIFEST.csv` for any moved paths (per root `CLAUDE.md`'s reports-lane
rule), then reconcile against `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md` if RYG completion status
also changed.
