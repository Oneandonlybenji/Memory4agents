# `.agents/` Markdown Organization Strategy — 2026-07-22

> Status: implemented; maintenance follow-up active · Owner: platform / agent-workspace · Created: 2026-07-22 · Updated: 2026-07-24
> **Supersedes** `.agents/Scrolls/strategies/agents-docs-reorganization-strategy.md` (2026-06-08, local-only),
> whose core premise — "`knowledge-base/Scrolls` does not exist" — is no longer true.
> Evidence: [audit 2026-07-22](../../../reports/strategy-and-assessments/AGENTS_MARKDOWN_ORGANIZATION_AUDIT_2026-07-22.md) ·
> [file index](../indexes/agents-markdown-file-index-2026-07-22.md) ·
> Execution: [Phase 5 checklist](../../../Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_5.md).

## Goal

3,103 md files, 1,568 tracked. The tree is healthy where lanes are respected and messy where
transitions stalled. This strategy fixes the **lane model** (so every new doc has exactly one obvious
home), finishes the **three stalled transitions**, and keeps the **generated indexes truthful** —
without mass-renaming or churning healthy structure.

## The lane model (canonical homes)

| You are writing… | Put it in | Git |
| --- | --- | --- |
| Active execution checklist (multi-step work in flight) | `.agents/Scrolls/checklists/` | local |
| Durable topical index / inventory | `.agents/knowledge-base/Scrolls/indexes/` | tracked |
| Durable strategy / operating plan | `.agents/knowledge-base/Scrolls/strategies/` | tracked |
| Durable checklist-shaped doc (rollout gates, review lists) | `.agents/knowledge-base/Scrolls/checklists/` | tracked |
| Per-app working knowledge | `.agents/knowledge-base/Scrolls/apps/<App>scrolls/<shape>/` | tracked |
| Report / audit / assessment | `.agents/reports/<category>/` | local (`git add -f` only deliberately) |
| Skill / command / agent definition | `.agents/models/claude/` (Codex peer: `models/codex/`) | tracked |
| Retired doc | `.agents/Scrolls/archive/` | local |

Rules that make the model hold:

1. **One home per doc.** Never park a file "temporarily" in a second location — that is how
   `moved-docs/` happened. Moving a doc = move + fix inbound links + manifest row (reports lane) in
   the same change.
2. **Naming:** kebab-case with an ISO date suffix for dated artifacts
   (`<topic>-<type>-YYYY-MM-DD.md`). Existing SCREAMING_SNAKE files keep their names; no mass rename.
3. **Local vs tracked is a publishing decision, not an accident.** Draft in the local lanes
   (`Scrolls/`, `reports/`); promote to `knowledge-base/Scrolls/` when a doc should survive a clone.
4. **Sweeps must account for ignore rules.** `.agents/Scrolls/` and `**/reports/` are gitignored, so
   root-wide `rg` misses ~1,430 files. Audit-style sweeps use `find` or `rg --no-ignore`; targeted
   lane searches (`rg <term> .agents/Scrolls/checklists`) are safe as-is.

## Finish the three stalled transitions (the actual work)

> Execution status (2026-07-22, Phase 5): all three transitions **done** - landing
> zones drained and deleted (137 files routed/deduped), the space-dir rename
> finished, and the residual `.agents/apps/` lane retired. Details in the
> [Phase 5 checklist](../../../Scrolls/checklists/AGENTS_DOCS_REORG_PHASE_5.md).

1. **Drain `moved-docs/` (129 tracked) + `imported-docs/` (8 tracked).** Same per-file plan as the
   June audit (orphans → `reports/<category>/`; still-at-real-path → diff, keep real tree canonical),
   but this time *perform* the routing — Phase 4 recorded destinations
   (`reports/<category>/from-moved-docs/`) that were never created. Delete both dirs when empty.
2. **Finish the `design system/` → `design-system/` rename.** Move the remaining 8 files, drop the
   🔴 space-dir `INDEX.md` (0/18 links), regenerate `.agents/INDEX.md`.
3. **Retire the residual `.agents/apps/` lane (9 files).** Merge the 8 checklists into
   `knowledge-base/Scrolls/apps/{CRM,Finance}scrolls/checklists/` (or `.agents/Scrolls/checklists/`
   if still active work), then update the two CLAUDE.md references to the lane.

## Keep the maps truthful (recurring, cheap)

- `bun run memory:refresh` after structure/ownership changes; `bun run index:check:write` after any
  index-affecting move.
- Keep `.agents/README.md`, `.agents/reports/README.md`, and
  `.agents/Scrolls/indexes/SCROLLS_ORGANIZATION_INDEX.md` aligned with the live
  lane model and report categories.
- Re-run this audit ~monthly or after any bulk import (June→July grew +1,684 files); the audit +
  index pair takes one session and prevents strategy rot like the 2026-06-08 doc.

## Non-goals

- No mass renames, no dedup pass over local scratch (low stakes, regenerable — unchanged June call).
- No restructuring of `models/claude/skills/` (563 files, intentional), agent pods, or the healthy
  `knowledge-base/Scrolls/apps/` shape.
- No un-ignoring of `Scrolls/`/`reports/` — the two-lane (local draft / tracked knowledge) split is
  a feature; the fix is documentation + discipline, not tracking everything.
