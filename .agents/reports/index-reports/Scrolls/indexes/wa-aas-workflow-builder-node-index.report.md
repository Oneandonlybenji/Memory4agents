# WA-AAS Workflow Builder Node Index — Report

> Companion report for [`wa-aas-workflow-builder-node-index.md`](../../../../Scrolls/indexes/wa-aas-workflow-builder-node-index.md).

## Purpose / what it catalogs
Catalogs every workflow-builder node palette in the repo (2026-06-03 generation date): the CRM Growth Automation Builder's trigger/step/schema-backed nodes, the App Shell runtime JSON editor, the shared Sandbox/Tech workflow-node catalog, the Agentic Workflow Builder inline palette, the Creative Builder inline palette, and the App-Shell memory workflow YAMLs. For each it lists a canonical source file, which UI(s) render it, and per-node type/label/category tables (CRM section alone lists 25 trigger + 89 step nodes).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-curated deep-dive index — the listed refresh/check commands govern `.agents/INDEX.md` link-integrity, not the node-by-node content, which was compiled by direct source inspection on 2026-06-03 and has no generator script named in the file itself.

## Coverage & known gaps
Strong on breadth: six distinct builder surfaces are each traced to a canonical source file and its renderer(s), with explicit call-outs when two files are "byte-identical" (Creative Builder duplication between `creative-app` and `sandbox`) — useful drift signal already baked in. Gap: dated over five weeks before today (2026-07-11); given the repo-wide app renames seen elsewhere in this batch (`apps/tech`→`apps/tech-app`, `apps/sandbox` folded into shell), the `apps/tech` and `apps/sandbox` paths cited here for the shared workflow-node catalog and Agentic Workflow Builder are likely stale and worth re-verifying against current paths before relying on them.

## How to use it
Use when adding/auditing a workflow-builder node type, to find the one canonical source file to edit instead of hunting across CRM/Tech/Sandbox/Creative duplicates, or to check whether a proposed node type already exists under a different label/category. Read the "Source Map" table first to route to the right builder, then jump to that builder's node table — no need to read the whole file for a single lookup.
