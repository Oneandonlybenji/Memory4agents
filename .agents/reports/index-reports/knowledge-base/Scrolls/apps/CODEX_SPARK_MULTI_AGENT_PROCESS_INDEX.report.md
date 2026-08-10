# Codex Spark Multi-Agent Process Index (knowledge-base copy) — Report

> Companion report for [`CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md`](../../../../../knowledge-base/Scrolls/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md).

## Purpose / what it catalogs
Identical content to `.agents/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` (also indexed in this batch): the App Process Registry routing app work to owned Codex Spark runbooks, universal Spark-spawn rules, unmapped app directories, the standard spawn plan, and the closure-level evidence table. Confirmed byte-for-byte identical between the two files in this pass (same 59 lines, same table rows, same inline staleness callouts).

## Source of truth & refresh command
- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** generated-mirror (of `.agents/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md`) — one of the two copies is the canonical source and the other is a mirror; the file itself doesn't declare which. The `.agents/knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md` index (also in this batch) cites this `knowledge-base/Scrolls/apps/...` path specifically as "App process registry," suggesting this location is the one other docs link to/treat as canonical.

## Coverage & known gaps
Same coverage as the `.agents/apps/` copy: all 11 current app lanes, with the same inline staleness callouts about `apps/tech`→`apps/tech-app` and `apps/app-shell-next`→`apps/app-shell-app`. The real gap here is structural, not content: two files with identical content and no cross-reference or "source of truth" marker between them is itself a drift risk — if one gets edited (e.g. to fix a staleness callout) and the other doesn't, they will silently diverge with no generator to catch it.

## How to use it
Use exactly as the `.agents/apps/` copy is used (see that companion report) — but if editing either file to fix one of its inline staleness notes, check the sibling copy at `.agents/apps/CODEX_SPARK_MULTI_AGENT_PROCESS_INDEX.md` and update it too, since nothing else currently keeps them in sync. Flagging this pairing to the conductor as a candidate for consolidation (pick one canonical location, make the other a redirect stub) is reasonable follow-up, not something this report can fix.
