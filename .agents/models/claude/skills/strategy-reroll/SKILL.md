---
name: strategy-reroll
description: >-
  Use for deterministic strategy/document searches, section selection, index
  refreshes, portfolio resequencing, and Master Strategist roll-ups.
when_to_use: >-
  Use for repo-wide strategy/document refreshes, portfolio re-sequencing,
  section-scoped searches across index/checklist/report docs, or requests to
  create and attach a new deterministic roll-up artifact.
allowed-tools: Bash(bun run *), Bash(node *), Read, Grep, Glob, Write, Edit
verified: 2026-07-25
---

# Strategy and document re-roll

Use the repo-owned command instead of hand-editing generated strategy indexes:

```bash
bun run strategy:reroll -- --help
```

The command is report-only unless `--write` is supplied. It discovers typed
Markdown under `.agents/**`, filters by `--type`, `--strategy`, and `--search`,
extracts sections selected by repeatable `--section` flags, ranks documents by
their current checkbox posture, and writes a separate artifact under the
matching Scrolls `rerolls/` lane. A write also adds a link inside the managed
attachment block in `.agents/Scrolls/indexes/MASTER_STRATEGIST.md`.

Useful patterns:

```bash
# Inspect the complete strategy population.
bun run strategy:reroll:list

# Inspect indexes, checklists, and reports together.
bun run docs:reroll:list -- --type index,checklist,report --search route

# Re-roll route/auth strategies from selected sections.
bun run strategy:reroll -- --write \
  --search routing,auth \
  --section Objective,Execution,Risks \
  --output .agents/knowledge-base/Scrolls/strategies/rerolls/route-auth-reroll.md

# Re-roll every strategy and attach the result to another control report.
bun run strategy:reroll -- --all --write \
  --section all \
  --main-report .agents/Scrolls/indexes/MASTER_STRATEGIST.md

# Re-roll index/checklist/report documents into one attached artifact.
bun run docs:reroll -- --type index,checklist,report --all --write \
  --section purpose,coverage,verification
```

Keep the evidence boundary explicit. The generated document is a deterministic
planning roll-up; it does not prove that a strategy was implemented. Use the
linked source strategy, checklist, test, runtime, browser, database, or public
proof lane for completion claims.

For index, checklist, and report maintenance, use the existing refresh lanes:

```bash
bun run index:refresh -- --only project-management-scrolls-indexes,app-tokenization-index,checklist-group-selections,index-companion-reports
bun run index:refresh:check -- --only project-management-scrolls-indexes,app-tokenization-index,checklist-group-selections,index-companion-reports
bun run checklists:refresh:all -- --dry-run
bun run index:reports:refresh:check
bun run index:refresh:coverage:check
```

When adding or changing a strategy control surface, regenerate the strategy
index with `bun run strategy:verify:write` and keep the Master Strategist
attachment block managed by the re-roll command.
