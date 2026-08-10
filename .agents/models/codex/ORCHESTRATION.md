# Codex Multi-Agent Orchestration

Codex supports native subagents and project custom agents. The repo-owned role
contracts live in `agents/`; `bun run agents:sync:codex` materializes concise
native definitions under the ignored runtime directory `.codex/agents/`.
Terminal launches remain a compatibility fallback.

## Cost Rule

Use the main session for one-role work. Spawn a specialist only when independent
parallel work, read-only isolation, noisy verification, or a distinct security
or runtime proof lane materially helps. Each subagent has its own context and
uses additional tokens.

Topology is one conductor, at most two independent writers, and one verifier.
Specialists never spawn specialists.

## Roster

| Agent | Use When | Writes |
| --- | --- | --- |
| `repo-orchestrator` | Cross-area scope, ownership, plan, acceptance criteria | Planning artifacts |
| `checklist-manager` | Checklist/Git lane start, resume, finish, publish handoff | Checklist and authorized Git actions |
| `research-navigator` | Read-only path, owner, and prior-art lookup | No |
| `schema-migrator` | Schema, migration, contract, generated-model work | Yes |
| `integration-engineer` | Events, APIs, workflows, webhooks, registries | Yes |
| `backend-builder` | Backend/service/API/job implementation | Yes |
| `frontend-builder` | App route, component, UI, accessibility work | Yes |
| `design-system-steward` | Shared tokens, components, and cross-app UI policy | Yes |
| `platform-ops` | Build/dev/start, Docker, CI/CD, release, observability | Yes |
| `test-author` | Focused regression tests without product fixes | Tests only |
| `docs-scribe` | Reports, indexes, ADRs, Scrolls, and backlinks | Docs only |
| `runtime-prover` | Browser/API/DB/provider/public proof | Evidence only |
| `security-auditor` | Auth, tenant, secret, RLS, and threat review | No |
| `qa-verifier` | Final acceptance and residual-risk gate | No |

Aliases avoid duplicate agents: `correctness-auditor` routes to `qa-verifier`,
`page-reviewer` and `site-builder` route to `frontend-builder`, and
`scrolls-gardener` routes to `docs-scribe`. Campaign composition stays in the
CRM or Creative app pod.

## Dispatch

1. Use `research-navigator` only when ownership is unclear.
2. Use `repo-orchestrator` only for genuinely cross-area planning.
3. Launch independent specialists; never give two writers the same files or worktree.
4. Route final proof to `qa-verifier`, `runtime-prover`, or both when the acceptance criteria require runtime evidence.
5. Return failures to the owning specialist.

Native definitions:

```bash
bun run agents:sync:codex
bun run agents:sync:codex:check
```

Terminal fallback:

```bash
codex --cd "$PWD" "$(cat .agents/models/codex/agents/CODEX_AGENT_BOOTSTRAP.md; cat .agents/models/codex/agents/<role>/prompt.md)"
```

Checklist batches use the existing claim, usage, and Git-lane coordinator:

```bash
bun run --cwd launch checklists:codex -- --cohort yellow1-2026-07-22 --lane bounded --profile high
```

Keep batches at five checklists or fewer. Use the validated
`checklist/<owner>/<slug>` worktree and never assign one checklist to two
providers.

Every specialist returns the common handoff fields from
`services/App-Shell/memory/common-agent-output.schema.json`, role-specific
evidence, and status `in_progress`, `complete`, `blocked`, or `needs_input`.
