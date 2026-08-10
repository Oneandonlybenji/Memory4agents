# Multi-agent strategy review (WA-AAS Claude Code)

_Reviewed: 2026-06-10. Scope: `.agents/models/claude/` subagents, slash commands, and orchestration wiring._

## Setup as found

- **7 subagents**: `repo-orchestrator` (planner, read-only), `research-navigator` (read-only search),
  4 builders (`backend-builder`, `frontend-builder`, `integration-engineer`, `schema-migrator`),
  `qa-verifier` (gate, no Edit/Write).
- **9 slash commands** (`create-*`, `fix-bug`, `refactor-module`): near-identical 5-step templates that
  built **inline** (`allowed-tools: Read, Edit, Write…`) and only delegated verification.
- Per-task `model:` pins added (fable/opus/sonnet/haiku) + `availableModels` in `.claude/settings.json`.
- **No** saved `Workflow` scripts. Codex/gemini/grok/on_prem trees carry no model config (prose only).

## Core findings

1. **Commands bypassed the agents.** Because `create-*` built inline in the main loop, the specialist
   pins (`backend-builder`=opus, `schema-migrator`=fable, …) rarely fired from the command path — the
   build ran on the session model. This made the model-pinning work mostly inert. **Highest-leverage fix.**
2. **Orchestration was undocumented and structurally misread-able.** Subagents are one level deep
   (can't spawn subagents), so `repo-orchestrator` is a *planner whose plan the main session executes* —
   but nothing said so. Newcomers would expect the orchestrator to fan out; it can't.
3. **Weak handoff contracts.** Only `qa-verifier` and `research-navigator` specified what to return;
   builders returned freeform prose, loosening the build→verify chain.
4. **No explicit definition-of-done** flowing plan → build → verify.
5. **Command duplication** (9× identical bodies) with no single home for the shared steps.

## Changes applied (Tier 1)

- **Rewrote all 9 commands as thin dispatchers** — each routes to its specialist (so pins fire), then the
  `qa-verifier` gate, with escalation to `repo-orchestrator` for non-trivial work. Routing:
  api/service→backend-builder, event/workflow→integration-engineer, table/domain→schema-migrator,
  subapp→frontend-builder, fix-bug/refactor→orchestrator-routed. Scoped via `allowed-tools: Agent(...)`.
- **Added return contracts** to all 4 builders (files changed · boundaries · contracts/generated ·
  verify-next · residual risk), tailored per lane.
- **Orchestrator now emits acceptance criteria** + marks parallel-vs-ordered steps, and states the
  one-level-deep conductor rule.
- **Wrote `.agents/models/claude/ORCHESTRATION.md`** — conductor model, standard pipeline, roster+pins,
  routing cheat-sheet, when to use subagent/inline/Workflow, verification feedback loop. Linked from the
  Claude-tree `CLAUDE.md`.

## Tier 2

- **Saved `Workflow` for cross-cutting changes — BUILT** (user confirmed multi-domain features are
  recurring). `.claude/workflows/cross-cutting-change.js`: plan (repo-orchestrator) → schema
  (schema-migrator) → backend ∥ frontend (disjoint `services/**` vs `apps/**` trees, parallel-safe) → qa
  (qa-verifier) → adversarial review. Each step runs on its pinned model via the Workflow runtime's
  `agentType`. Edits the working tree but does not commit; `/code-review` + `/security-review` run after.
- **No new reviewer subagent** — `/code-review` + `/security-review` already cover adversarial review in
  the main loop; the workflow's review step inspects the diff but those skills are the full pass.

## Watch (don't fix preemptively)

- `research-navigator`=haiku and `qa-verifier`=sonnet are the quality-riskiest pins (navigator does light
  synthesis; qa decides *which* checks to run and reads boundary/secret/test results — light judgment, so
  sonnet is a cost call, not a no-op). First A/B candidates if results disappoint: `--pin <agent> opus`.
- `repo-orchestrator` vs `research-navigator` overlap — both read-only sweeps. Keep the split "single
  location question" vs "multi-step plan"; the conductor shouldn't call both for one task.

## Verify the change

```bash
./.agents/models/claude/check-fable-pinning.sh      # pins + availableModels
# Manually: run a create-* command and confirm the named specialist subagent is dispatched on its pinned model.
```
