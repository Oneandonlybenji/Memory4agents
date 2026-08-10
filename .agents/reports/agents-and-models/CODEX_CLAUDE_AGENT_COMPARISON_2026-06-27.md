# Codex / Claude Agent Comparison - 2026-06-27

> Historical snapshot. The manual-only Codex conclusions and seven-role counts
> are superseded by
> [CODEX_AGENT_SKILL_USAGE_AUDIT_2026-07-26.md](./CODEX_AGENT_SKILL_USAGE_AUDIT_2026-07-26.md)
> and the generated
> [agent/skill operating index](../../knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md).
> Retain this file only as dated decision history.
>
> Scope: live comparison of `.agents/models/codex/` and `.agents/models/claude/`.
> Checklist: [CODEX_CLAUDE_AGENT_COMPARISON_CHECKLIST_2026-06-27.md](../../Scrolls/checklists/CODEX_CLAUDE_AGENT_COMPARISON_CHECKLIST_2026-06-27.md)

## Executive Summary

Claude has a native multi-agent stack. Codex now has a repo-local role-contract stack.

The Claude side is still richer operationally: seven named harness subagents, model pins, tool scopes, slash commands, saved Workflow scripts, and a 103-skill repo-local catalog surfaced through `.claude` symlinks. The Codex side now has seven specialist role contracts under `.agents/models/codex/agents/`, twelve topic instruction files, one workflow parity map, one multi-agent launch command, one `checklist:codex` coordinator command, six task specs, and one path-drift checker.

They are aligned in broad process: locate scope, confirm ownership, check existing checklists, plan with acceptance criteria, implement in the right layer, verify narrowly, and report residual risk. They are not equivalent in enforcement: Claude delegates to native subagents with tool permissions and model pins; Codex uses the main Codex session as the conductor and launches specialist Codex sessions or terminals from role prompts.

## Inventory

| Surface | Codex | Claude |
| --- | ---: | ---: |
| Named subagents / role contracts | 7 role contracts | 7 native harness subagents |
| Topic instruction stubs | 12 | 4 remaining stubs |
| Task specs | 6 | 6 |
| Slash commands | 2 | 15 |
| Saved workflow scripts | 0 | 3 |
| Repo-local skills | 0 under `.agents/models/codex` | 103 under `.agents/models/claude/skills` |
| User-level skills outside repo | 77 under `~/.codex/skills` | not counted here |
| Drift checker | `instruction-path-drift.mjs` | consumed by Codex checker |

## Codex Surface

Codex now has named repo-local role contracts in this tree. Its "agent" behavior is represented by a conductor model, specialist prompts, topic instructions, and coordinator scripts:

- `ORCHESTRATION.md` defines the Codex conductor model: the main Codex session routes work, specialist Codex sessions return handoffs, and `qa-verifier` gates final proof (`.agents/models/codex/ORCHESTRATION.md:1`).
- `agents/manifest.json` registers seven Codex roles: `repo-orchestrator`, `research-navigator`, `schema-migrator`, `integration-engineer`, `backend-builder`, `frontend-builder`, and `qa-verifier` (`.agents/models/codex/agents/manifest.json:1`).
- `commands/multi-agent:codex.md` is the launch/router command for choosing or spawning a Codex specialist (`.agents/models/codex/commands/multi-agent:codex.md:1`).
- `WORKFLOW_PARITY.md` maps Claude-native subagents to Codex role-contract equivalents (`.agents/models/codex/WORKFLOW_PARITY.md:1`).
- `repo.instructions.md` gives the baseline: read nearest docs, confirm ownership, search checklist lanes, track multi-step work in a checklist, and run the smallest relevant checks (`.agents/models/codex/repo.instructions.md:7`).
- Topic stubs cover `architecture`, `backend`, `database`, `deployment`, `eventing`, `frontend`, `observability`, `repo`, `security`, `testing`, `ui`, and `workflows`.
- `commands/checklist:codex.md` launches the reset-aware checklist coordinator.
- The coordinator can spawn Codex worker terminals and feeds workers a prompt that constrains them to assigned checklist tasks, narrow verification, truthful evidence, and stop-before-sensitive-change rules (`services/App-Shell/repo-markdown-ingestor/scripts/checklist-codex.js:1278`).

## Claude Surface

Claude has the stronger native harness integration:

- `.claude/agents`, `.claude/commands`, `.claude/skills`, and `.claude/workflows` are symlinked to `.agents/models/claude/*`.
- `CLAUDE.md` says Claude skills are model-invoked knowledge, agents are harness subagents, commands are thin dispatchers, and workflows are saved multi-agent scripts (`.agents/models/claude/CLAUDE.md:29`).
- `ORCHESTRATION.md` defines the conductor rule: subagents are one level deep, so the main session dispatches and stitches results (`.agents/models/claude/ORCHESTRATION.md:5`).
- Current roster: `repo-orchestrator`, `research-navigator`, `schema-migrator`, `integration-engineer`, `backend-builder`, `frontend-builder`, and `qa-verifier` (`.agents/models/claude/ORCHESTRATION.md:13`).
- Claude commands encode routing to those subagents instead of rebuilding task logic inline (`.agents/models/claude/ORCHESTRATION.md:57`).

## Role Mapping

| Function | Codex equivalent | Claude equivalent | Parity |
| --- | --- | --- | --- |
| Scope discovery | `research-navigator`, `repo-orchestrator` | `research-navigator`, `repo-orchestrator` | Strong process parity; Claude has native harness isolation. |
| Planning | `repo-orchestrator` role prompt and schema | `repo-orchestrator` emits plan + acceptance criteria | Strong process parity; Claude has native dispatch. |
| Backend build | `backend-builder` plus `backend.instructions.md` | `backend-builder` | Strong process parity; Claude has explicit tool scope. |
| Frontend/UI build | `frontend-builder` plus frontend/UI instructions | `frontend-builder` plus design/component skills | Strong process parity; Claude has richer repo-local skills. |
| Schema/data model | `schema-migrator` plus database instructions | `schema-migrator` plus `db-change`/`contracts` skills | Strong process parity; Claude has richer skill support. |
| Cross-boundary wiring | `integration-engineer` plus eventing/workflows/observability/security/deployment instructions | `integration-engineer` | Strong process parity; Claude has native subagent enforcement. |
| Verification | `qa-verifier` plus testing instructions and parity map | `qa-verifier` plus `verify` skill | Strong process parity; both verifier roles are read/run-only by convention. |
| Checklist swarm | `checklist:codex` coordinator | `checklist:claude` plus `/red`, `/yellow`, `/green` workflows | Both have reset-aware coordinators; Claude has broader RYG command ergonomics. |

## Task Mirror Parity

The six task specs are mostly mirrored:

- Identical: `001-bootstrap-shell`, `002-create-identity-service`, `003-create-app-registry`, `006-create-observability-layer`.
- Different: `004-create-crm-subapp` and `005-wire-auth-flow`.

Specific drift:

1. Both Codex and Claude task 004 still say the real CRM workspace is `apps/crm-tool`, but this checkout has `apps/crm-app` and no `apps/crm-tool` path. Codex task 004 names `apps/crm-tool` as dependency; Claude does too (`.agents/models/codex/tasks/004-create-crm-subapp.md:5`, `.agents/models/claude/tasks/004-create-crm-subapp.md:5`).
2. Claude task 004 additionally depends on `apps/subapps/crm/manifest.ts`, but that path is missing in this checkout (`.agents/models/claude/tasks/004-create-crm-subapp.md:10`).
3. Task 005 differs by dependency. Codex points at the Kotlin gateway security directory, which exists; Claude points at `services/App-Shell/platform/app-registry/permissions.yml`, which also exists (`.agents/models/codex/tasks/005-wire-auth-flow.md:11`, `.agents/models/claude/tasks/005-wire-auth-flow.md:11`).

## Drift Check Result

`bun .agents/models/codex/instruction-path-drift.mjs` currently fails with three findings:

- `.agents/models/claude/skills/repo-placement/SKILL.md:23`: `packages/`
- `.agents/models/claude/skills/repo-placement/SKILL.md:25`: `domains/`
- `.agents/models/claude/SKILLS_STRATEGY.md:120`: `packages/`

This is mostly a Claude-side skill/catalog issue, not a Codex topic-stub issue. One finding is intentional prose saying shared code is under `libraries/`, not legacy `packages/`; the checker still flags the backticked legacy path. The `domains/` finding is more interesting because `repo.manifest.json` and `launch/boundaries.yml` still describe a `domains` layer, but the top-level `domains/` directory is absent in this checkout.

## Practical Comparison

Claude is better for:

- Multi-area planning where a conductor benefits from a separate orchestrator.
- Work that needs specialized, permission-scoped builders.
- Verification handoff, because `qa-verifier` is read/run-only and cannot silently fix its own failures.
- RYG checklist workflows, because `/red`, `/yellow`, and `/green` encode scout/execution modes and locks.
- Repo-specific skill auto-loading. Claude has a tracked `.agents/models/claude/skills` catalog and health index.

Codex is better for:

- Direct, single-session execution where the same agent reads, edits, verifies, and reports.
- Explicit role-contract handoff without requiring Claude-native harness support.
- Keeping the instruction surface small and portable across Codex sessions.
- Reset-aware Codex checklist worker spawning through `checklist:codex`.
- Using personal/user-level Codex skills outside the repo, including the new WA-AAS custom skills under `~/.codex/skills`.

## Gaps And Recommendations

1. Treat Codex's `*.instructions.md` files as active, not stale. The docs-reorg checklist already cancelled deleting them because Codex relies on them as its active instruction set.
2. Fix task 004 mirror drift on both sides: replace `apps/crm-tool` with `apps/crm-app`, then decide whether `apps/subapps/crm/manifest.ts` should exist or whether Claude's dependency should be removed.
3. Decide whether task 005 should name both the app-registry permissions file and Kotlin gateway security path. Both exist and represent different parts of auth flow.
4. Tune or narrow `instruction-path-drift.mjs` so intentional "not `packages/`" prose does not fail the check, or rewrite those references without backticks.
5. Next Codex parity step: wire a launcher script that reads `.agents/models/codex/agents/manifest.json`, starts the requested Codex role, and stores the returned handoff artifact.
6. Keep the Claude skill catalog and Codex user skills separate in docs. Claude skills are repo-local and tracked; Codex skills live under `~/.codex/skills` and are environment-level.

## Bottom Line

The two stacks are directionally aligned but architecturally different. Claude is a multi-agent harness with native delegation, commands, workflows, and repo-local skills. Codex is now a conductor-plus-specialist role-contract system with parity instructions and a reset-aware checklist worker coordinator. The comparison is healthy by design, but the task mirrors and drift checker need a small cleanup pass before they can be treated as clean-current.
