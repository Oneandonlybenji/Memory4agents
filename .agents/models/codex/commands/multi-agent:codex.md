---
description: Route work through the native Codex specialist roster only when delegation is useful
argument-hint: "[role|plan] [task brief]"
allowed-tools: Read, Grep, Glob, Bash(bun run agents:sync:codex*), Bash(bun run --cwd launch checklists:codex*)
---

Use the Codex multi-agent contract stack in `.agents/models/codex/agents/`.

Read first:

1. `.agents/models/codex/ORCHESTRATION.md`
2. `.agents/models/codex/agents/README.md`
3. `.agents/models/codex/agents/manifest.json`

If `$ARGUMENTS` is empty or starts with `plan`, use `repo-orchestrator`.
For a narrow one-role task, keep the work in the main session.

Role map:

- `research-navigator`: read-only location, ownership, prior-art, and drift lookup.
- `repo-orchestrator`: plan, acceptance criteria, routing, and checklist/report placement.
- `schema-migrator`: schema, model, contract, generated-output seams.
- `integration-engineer`: events, workflows, webhooks, registry, auth, observability wiring.
- `backend-builder`: backend runtime/service/API implementation.
- `frontend-builder`: app route, component, UI, styling, accessibility implementation.
- `design-system-steward`: shared tokens, components, and cross-app UI policy.
- `platform-ops`: build/dev/start, Docker, CI/CD, release, and observability.
- `test-author`: regression tests without product implementation.
- `docs-scribe`: reports, indexes, ADRs, Scrolls, and backlinks.
- `runtime-prover`: browser/API/DB/provider/public proof.
- `security-auditor`: auth, tenant, secret, RLS, and threat review.
- `qa-verifier`: final verification gate.

Sync native project agents:

```bash
bun run agents:sync:codex
```

Use the terminal pattern only as a fallback:

```bash
codex --cd "$PWD" "$(cat .agents/models/codex/agents/CODEX_AGENT_BOOTSTRAP.md; printf '\n\n'; cat .agents/models/codex/agents/<role>/prompt.md)"
```

For checklist batch work, prefer the reset-aware coordinator:

```bash
bun run --cwd launch checklists:codex -- $ARGUMENTS
```

Report the selected role, the prompt path, any spawned terminal status, and the handoff/verification result.
