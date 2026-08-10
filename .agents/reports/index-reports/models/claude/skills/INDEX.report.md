# Skills — RYG Index — Report

> Companion report for [`INDEX.md`](../../../../../models/claude/skills/INDEX.md).

## Purpose / what it catalogs

The Red/Yellow/Green enforcement-status index for every model-invoked Claude skill under
`.agents/models/claude/skills/`. It groups all 19 skills (at last full verification, 2026-06-19)
into 🟢 LIVE (CI fails the build if ignored — e.g. `db-change`, `repo-placement`, `verify`,
`design-tokens`, `contracts`), 🟡 MANUAL (advisory/human-gated — e.g. `security-secrets`,
`release-runtime`, `hallmark`, the `sites-*` family, `testing`, `checklist-discipline`), and 🔴 GAP
(currently none open). It ends with an embedded, auto-generated "Skill health" block (structural
health only — frontmatter/freshness/reference integrity, not advice quality).

## Source of truth & refresh command

- **Refresh:** `bun run index:check:write`
- **Check:** `bun run index:check`
- **Kind:** hybrid. The 🟢/🟡/🔴 table and prose are **hand-maintained** (the file says "update the
  matching row... in the same change" when enforcement wiring changes — this is `update-guardrail-flag`
  territory). The `<!-- skills:health:auto:start/end -->` block at the bottom is genuinely
  **generated**, but by `bun run skills:check:write` per its own caption — a different command than
  this batch's given refresh/check, which target the master `.agents/INDEX.md` link-integrity entry.

## Coverage & known gaps

The auto health block currently reports all 19 skills 🟢 GREEN with 0 issues and a last-verified
date of 2026-06-19 (one skill, `sites-animation`, at 2026-06-23) — consistent internally between the
prose table and the generated block. Skill count (19) matches between the header prose and the
health-block caption. No obvious content gaps observed in this pass; the doc itself is honest about
its own staleness risk ("verified against the filesystem 2026-06-19" — over three weeks old as of
2026-07-11) and instructs re-running `skills:check:write` after any skill add/remove/CI-backing
change.

## How to use it

Use the 🟢/🟡/🔴 table to decide how much weight to give a skill's rules — 🟡 skills have *no*
safety net, so treat their advice as correctness-critical even though nothing fails a build if
ignored. Run `bun run skills:check:write` (not this batch's `index:check:write`) after adding,
removing, or re-wiring CI backing for a skill, then reconcile the manual table against the refreshed
health block and `SKILLS_STRATEGY.md`.
