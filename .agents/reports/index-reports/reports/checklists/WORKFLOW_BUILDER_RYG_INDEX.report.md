# Workflow Builder — R/Y/G Index (all apps) — Report

> Companion report for [`WORKFLOW_BUILDER_RYG_INDEX.md`](../../../checklists/WORKFLOW_BUILDER_RYG_INDEX.md).

## Purpose / what it catalogs
A red/yellow/green shippability audit of every workflow-builder surface across the repo's apps (7
rows: app-shell-app, project-management, crm-tool ×2, sandbox, creative-app, and dead shell_pages
scaffolds), rated by whether each has real UI *and* real backend persistence, routed and reachable.
Backed by code-level evidence (actual fetch calls) rather than comments. Serves anyone deciding
which workflow builder to build on, extend, or route real users to.

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated audit snapshot (dated "Audit date: 2026-06-10") with an explicit rating
  legend (🟢/🟡/🔴) and per-row "what's in place / what needs improvement" narrative. The batch's
  refresh/check commands are the generic index-integrity tooling, not a generator for this
  content — this doc requires a human/agent re-audit to refresh, not a script.

## Coverage & known gaps
Covers all 7 known workflow-builder surfaces plus cross-cutting observations (fragmentation across
≥4 node models, no shared workflow-builder library despite one existing, dead/WIP code call-outs).
Notably this doc is now older (2026-06-10) than the companion `BUILDERS_WORKFLOWS_NODES_INDEX.md`
(2026-07-10) in the same batch, which supersedes it with a broader 30-system inventory — this RYG
index may be the narrower predecessor and could be stale relative to that later, more complete pass
(e.g. it doesn't cover project-management's task-workflow builder detail or several app-shell
sandbox builders the newer index lists as A15–A23). Flag this drift for a maintainer decision
(merge/retire) rather than assuming either doc alone is current.

## How to use it
Reach for this when the specific question is "is workflow builder X production-ready," since its
🟢/🟡/🔴 legend and per-surface improvement notes are more actionable than the broader master index.
For a fuller inventory across builders/wizards/doc-assemblers generally (not just workflow
builders), cross-check `BUILDERS_WORKFLOWS_NODES_INDEX.md` — read both if precision matters, since
they may have diverged since 2026-06-10.
