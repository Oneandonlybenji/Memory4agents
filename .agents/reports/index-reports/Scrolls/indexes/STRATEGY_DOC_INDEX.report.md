# Strategy Doc Index — Report

> Companion report for [`STRATEGY_DOC_INDEX.md`](../../../../Scrolls/indexes/STRATEGY_DOC_INDEX.md).

## Purpose / what it catalogs
A generated roll-up of every strategy/plan doc under `.agents/` (160 as of the last run), each attached to its execution checklist(s) if any, rated on two independent axes: a machine-derived "Checklist-completion GYR" (🟢/🟡/🔴/⚪ from checkbox counts) and an agent/human-judged "Implementation GYR" (▫️ = unrated, stored separately in `strategy-impl-ratings.json`) that asks whether the strategy is actually built in code, not just checklist-complete. Linkage between strategy and checklist is resolved forward, reverse, and by naming convention, with unlinked strategies surfaced explicitly rather than hidden.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write` (per this batch's assignment; the doc's own header additionally names `bun run strategy:verify -- --write` as its dedicated generator)
- **Check:** `bun run index:check` (doc header also names `bun run strategy:verify -- --horizon week|month|quarter|year` for drift tracking)
- **Kind:** Generated (auto-built table) with a hand-maintained companion ratings file (`strategy-impl-ratings.json`) for the implementation-GYR column.

## Coverage & known gaps
Generated 2026-07-10 (one day before today), so freshness is good. Self-reported summary: 🟢7 / 🟡75 / 🔴9 / ⚪69 on checklist-completion; 🟢28 / 🟡29 / 🔴8 / ▫️95(unrated) on implementation; 94/160 strategies linked to a checklist, 66 unlinked. The doc is explicit and honest about its own biggest gap: 95 of 160 strategies have no implementation-GYR judgment yet (▫️), and it flags disagreement between the two axes as "the signal worth chasing" rather than hiding it — e.g. several rows show 🟢 checklist-completion but 🔴/▫️ implementation, meaning "checklist done" is not proof of "shipped." No stale-looking counts observed; note that this batch's assigned refresh/check commands (`index:check*`) are the generic index tool, not the doc's own more precise `strategy:verify` — running the generic command alone won't regenerate this table's content.

## How to use it
Use as the entry point to find whether a given strategy doc has a live checklist and whether that work is actually verified-built, not just checked off. Grep the table by strategy name or lane rather than reading the whole ~480-line file. When the two GYR columns disagree (e.g. 🟢 checklist / 🔴 or ▫️ implementation), treat that as a lead to investigate, not a data error. Its sibling for `.agents/reports/**` is `REPORT_DOC_INDEX.md`.
