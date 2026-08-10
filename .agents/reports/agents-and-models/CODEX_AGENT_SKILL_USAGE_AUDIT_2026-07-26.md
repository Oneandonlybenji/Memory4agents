# Codex Agent And Skill Usage Audit - 2026-07-26

> Checklists:
> [Codex agent tuning](../../Scrolls/checklists/CODEX_AGENT_TUNING_CHECKLIST_2026-07-24.md)
> and
> [skill tuning](../../Scrolls/checklists/SKILLS_TUNING_2026-07-24_CHECKLIST.md).
> Generated inventory:
> [agent/skill operating index](../../knowledge-base/Scrolls/indexes/agent-skill-operating-index-2026-06-27.md).

## Result

Codex now has 14 direct project custom-agent roles, four intentional aliases,
and one app-pod route. Together they cover all 19 responsibilities in the
current Claude roster without cloning overlapping verification, page, site,
Scrolls, or campaign contracts.

The six added direct roles are `runtime-prover`, `platform-ops`,
`security-auditor`, `test-author`, `design-system-steward`, and `docs-scribe`.
They correspond to recurring non-verifier demand in the active checklist
corpus. The durable operating index contains the current per-role counts.

## Token Cost

The former blanket worker read path was 68,192 bytes, approximately 17,000
tokens. The selective root rules plus shared bootstrap are 11,826 bytes,
approximately 2,957 tokens, an 82.7% reduction before role-specific work.

The 25 repo-owned Codex skill descriptions were reduced from 11,585 to 3,439
characters, a 70% reduction. The sync tool now enforces a 220-character
per-description limit and a 5,000-character curated-set limit. Skill bodies
remain progressively disclosed.

## Ownership

Repo sources live under `.agents/models/codex/` and
`.agents/models/claude/skills/`. Generated native agents live in the ignored
`.codex/agents/` runtime directory. The repo syncs only its curated 25-skill
set; user, system, and plugin skills are environment-owned and were not pruned
or rewritten.

## Remaining Proof

Source, schema, generator, sync, and local-file parity are deterministic.
Codex must be restarted after the generated `.codex/agents/*.toml` roster
changes before a fresh client can prove role discovery. That client-level
discovery smoke remains separate from source correctness.
