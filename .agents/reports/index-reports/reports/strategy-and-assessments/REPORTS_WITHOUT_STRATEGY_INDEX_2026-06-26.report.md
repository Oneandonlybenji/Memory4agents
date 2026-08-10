# Reports Without a Strategy — Gap Index — Report

> Companion report for [`REPORTS_WITHOUT_STRATEGY_INDEX_2026-06-26.md`](../../../strategy-and-assessments/REPORTS_WITHOUT_STRATEGY_INDEX_2026-06-26.md).

## Purpose / what it catalogs
An index of descriptive reports under `.agents/reports/` (audits, inventories, reviews,
gap-analyses) that have **no** matching strategy/plan document yet, grouped by app/area (Chat,
CRM, Customer Success, Finance, Game, Project Management, Data/Security/Compliance, Frontend &
Design, Platform & DevOps, Strategy & Assessments). It also lists which reports **are** already
covered by an existing `*STRATEGY*`/`*PLAN*` doc, and a closing "excluded as already-prescriptive"
section for design specs/roadmaps that don't need a separate strategy. Bottom line stated in-doc:
~46 descriptive reports have no strategy yet.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated gap analysis (one-time pass, dated 2026-06-26); the refresh/check commands
  are the generic repo-wide link-integrity gate, not a regenerator of this file's judgments.

## Coverage & known gaps
The doc is explicit about its own limits (§ Caveats): matching is "topical" from filenames with
light content peeks, not a strict citation check, so "weak"/"partial" tags mark near-gaps that
deserve scrutiny. It is a point-in-time snapshot — any strategy/plan authored after 2026-06-26, or
any new report added since, won't be reflected and nothing re-runs this classification
automatically. Its own scope carve-outs (checklists, evidence, guides, runbooks, ADRs, schema
dumps, forward-looking specs) are stated up front so readers know what was deliberately excluded
rather than missed.

## How to use it
Use this before deciding to write a new strategy/plan doc for a topic — check whether the report
you're building on is already listed as "covered" here (and by what) to avoid duplicating a
same-topic strategy that already exists. Also useful as a backlog: the per-area tables double as a
prioritized list of descriptive work still waiting on a plan. Grep by area heading (e.g. `### App —
Chat`) rather than reading the whole 46-row list; check the "Excluded as already-prescriptive"
section before assuming something is a gap.
