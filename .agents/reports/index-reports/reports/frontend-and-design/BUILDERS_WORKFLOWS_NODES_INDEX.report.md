# Builders · Workflows · Nodes — Master Index — Report

> Companion report for [`BUILDERS_WORKFLOWS_NODES_INDEX.md`](../../../frontend-and-design/BUILDERS_WORKFLOWS_NODES_INDEX.md).

## Purpose / what it catalogs
A repo-wide inventory of every builder/workflow/node-based system: 30 product-facing systems (A1–A30)
across 8 apps in Part A, plus a Part B of dev/infra orchestration builders (Claude subagents,
workflow scripts, scaffolding commands, the finance workflow-runtime stub). Each row carries kind
(canvas/rules/wizard/doc/runtime-contract), backend-wiring status, and a real/partial/mock/prototype/
stub classification. A closing Rollup section names the cross-cutting findings (fragmented node
models, an unused shared contract, a non-existent "workflow runtime"). Companion to a deeper report:
`BUILDERS_WORKFLOWS_NODES_INVENTORY_2026-07-10.md`.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated audit, generated via "a 6-agent fan-out" per the doc's own header, dated
  2026-07-10 — the newest and most detailed doc in this batch. The batch's refresh/check commands are
  generic index-integrity tooling; refreshing the actual content requires another such audit pass,
  not a script.

## Coverage & known gaps
Broadest and most current builder inventory in the batch — supersedes the older (2026-06-10)
`WORKFLOW_BUILDER_RYG_INDEX.md` in scope (30 systems vs. 7) though that RYG doc adds a 🟢/🟡/🔴
shippability lens this one doesn't carry per-row. The two docs likely disagree in places by now
(e.g. this doc's A13 "Workflow Builder (Next runtime)" status is "partial (backend-gated)" vs the
RYG doc's unqualified 🟢 for the same surface) — that's a genuine content drift between two active
indexes in this same reports tree, not something this report can resolve; flag for whoever owns
both. No other gaps observed in this pass.

## How to use it
Reach for this as the primary builder/workflow inventory going forward given its recency and depth;
treat `WORKFLOW_BUILDER_RYG_INDEX.md` as a narrower, older shippability lens that may be out of sync
with it (see Coverage above). Read Part A's table for product surfaces and the Rollup section for
the cross-cutting takeaways rather than re-deriving them.
