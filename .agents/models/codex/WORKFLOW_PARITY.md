# Codex Workflow Parity

Use this file only when translating a Claude-specific role or workflow. Codex
now has native subagents; parity means equivalent responsibility and proof, not
one-for-one file duplication.

| Claude role | Codex route |
| --- | --- |
| Core builder/orchestrator/checklist roles | Same-named Codex custom agent |
| `runtime-prover`, `platform-ops`, `security-auditor`, `test-author`, `design-system-steward`, `docs-scribe` | Same-named Codex custom agent |
| `correctness-auditor` | `qa-verifier` |
| `page-reviewer`, `site-builder` | `frontend-builder` plus the matching UI/site skill |
| `scrolls-gardener` | `docs-scribe` |
| `campaign-composer` | CRM or Creative app pod |

For a translated workflow:

1. Query the relevant module-catalog and boundary entries.
2. Continue an existing checklist when one matches.
3. Keep one conductor, no more than two independent writers, and one verifier.
4. Use `med`, `high`, and `xhigh` as effort profiles, not model IDs.
5. Run scope-local type, lint, and test checks before wider repo guards.
6. Keep source, runtime, browser, database, provider, and public proof separate.

Validate harness drift with:

```bash
bun .agents/models/codex/audit-harness.mjs
bun run agents:sync:codex:check
```

## Skill Cost Rule

Codex progressively discloses skills: metadata is listed first and the body
loads only when selected. The current client budgets the initial list to 2% of
context, capped at 8,000 characters when context size is unknown, and may
shorten or omit descriptions to fit.

This repo owns only the 25 skills curated by
`.agents/models/codex/sync-claude-skills.mjs`; user, system, and plugin skills
remain environment-owned. Do not bulk-copy skills for parity. Keep each curated
description trigger-focused and under 220 characters, keep the total under
5,000, and validate both sync and budget with:

```bash
bun run skills:sync:codex:check
```
