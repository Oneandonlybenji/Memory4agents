# Agent Work Index — who works on what — Report

> Companion report for [`AGENT_WORK_INDEX.md`](../../../agents-and-models/AGENT_WORK_INDEX.md).

## Purpose / what it catalogs

A one-page router across the four Codex-era execution-agent tiers (Opus, Fable, Codex GPT-5.5,
Codex Spark), each with its ownership lane, strengths, and a link to a detailed `PLAN_*.md`. It
documents the intended pipeline `OPUS → FABLE → CODEX → SPARK` (decide/design → structure/wire →
implement to spec → verify/close out), maps that tiering onto the Claude-harness subagents
(`repo-orchestrator`/`schema-migrator`/`integration-engineer`→fable,
`backend-builder`/`frontend-builder`→opus, `research-navigator`→haiku, `qa-verifier`→sonnet), and
ends with a "Dispatch order" section sequencing the four lanes.

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hand-authored router doc — "Generated 2026-06-10" reads as an authored date, not a
  script timestamp; there's no generator named for its content (the per-lane detail lives in the
  four linked `PLAN_*.md` files, presumably also hand-maintained). The given refresh/check commands
  maintain the master `.agents/INDEX.md` link-integrity entry for this file, not its lane content.

## Coverage & known gaps

The doc is over a month old (2026-06-10) relative to today (2026-07-11) and describes a
model-routing scheme (Opus/Fable/Codex/Spark tiers) that predates a lot of subsequent Claude-native
work visible elsewhere in this repo (skills, subagents, the `/red`/`/yellow`/`/green` RYG commands).
It does cross-reference the current Claude subagent pinning (`ORCHESTRATION.md`), so the mapping
line may still be accurate even if the four `PLAN_*.md` backlogs are stale — this pass did not open
those four linked files to check. Treat the lane-ownership table as more durable than any specific
backlog item it implies.

## How to use it

Use this to decide which model/agent tier a piece of work belongs to before delegating — the
"Dispatch order" section at the bottom gives the practical sequencing. Open the linked `PLAN_*.md`
for the actual backlog once you know the lane. If the agent roster or tiering has changed materially
since 2026-06-10, this doc and its four companions need a coordinated re-author, not a patch.
