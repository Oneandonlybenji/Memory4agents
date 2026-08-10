# RYG commands — `/red`, `/yellow`, `/green`

How to drive the checklist Red/Yellow/Green (RYG) backlog with the three swarm commands. They all read the **live index** `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` (regenerate with `bun run checklists:refresh`).

**Mental model**
- **`/red`** and **`/yellow`** are *scouts* — they only check off work that is **already done** in the codebase (verified), advancing checklists for free. Read-mostly + checkbox edits. Safe.
- **`/green`** is an *executor* — it does the **remaining work** to push checklists toward green. It writes real code, so it's verification-gated and never auto-commits/auto-archives.

One shared rule everywhere: a box flips **only on proof**. For red/yellow the proof is "found existing evidence"; for green it's "did the work, independently verified."

---

## `/red` — scout the never-touched roadmap

Red checklists have zero checked boxes, grouped into Roadmap Milestones 1–5 (easiest→hardest).

| Command | Does |
|---|---|
| `/red 1` … `/red 5` | Scout that one milestone |
| `/red all` | Sweep milestones 1–5 |
| `/red` | Menu — pick a milestone in the terminal (review step before any subagent runs) |

Each checklist: a read-only scout proposes already-done bullets *with evidence* → an adversarial verifier tries to refute → only survivors flip to `[x]`. Then a `--dry-run` of the generator previews reclassification; it asks before writing the index.

> Expect many checklists to legitimately check off **nothing** — milestone tasks are often ops gates or judgment audits, not code-verifiable facts. That's correct triage, not a miss.

---

## `/yellow` — scout the worked-on buckets

Yellow checklists have ≥1 done + ≥1 open, split into `Yellow 1 – active` (edited <7 days) and `Yellow 2 – stalled` (5 work categories).

| Command | Does |
|---|---|
| `/yellow 1` | Scout Yellow 1 – active (~15, best signal) |
| `/yellow 2` | Scout all of Yellow 2 – stalled (~85 — heavy, confirms first) |
| `/yellow all` | Both buckets |
| `/yellow product` `design` `platform` `security` `data` | One Yellow-2 category |
| `/yellow` | Menu — bucket, then a category multi-select |

Same scout→verify→flip engine as `/red`. **Size guard:** Yellow 2 has ~33 giant `runtime-source/` files (thousands of open lines) — the command steers you to a category instead of a blind 85-checklist sweep. Closing a yellow checklist's last open bullet makes it archivable to green (`--archive-complete`).

---

## `/green` — do the remaining work

This one **writes code**. Bare `/green` opens a menu: Easy wins · Catch up · Focus · Ad-hoc.

| Mode | Picks | How it runs |
|---|---|---|
| **Easy wins** | Yellow 1 actives with the fewest open bullets | Parallel, each in its own git **worktree** (no clobbering); hands back branches/diffs to review + merge |
| **Catch up** | A few easiest-per-category from Yellow 2 (stalled) | Parallel worktrees; reviving them bumps them back into Yellow 1 |
| **Focus** | Yellow 1 actives, one fully at a time | **In-tree, sequential** — changes land directly in your working tree |
| **Focus-fire** `/green focus-fire <target>` | A feature / hotfix / bug you name | Routes to `fix-bug` or the `cross-cutting-change` workflow |
| **New checklist** `/green new <name>` | A topic you name | Dedupe → `deep-research` → strategy → authors a new checklist → registers it (as red) |

**Every execute mode:** implement the concretely-doable bullets → an **independent verifier** confirms (runs the smallest relevant checks) → flips **only** verified boxes. No commit, no auto-green, no index hand-edits. You review the diffs and decide what to merge/commit.

### Running a bounded `/green` swarm
`focus` uses a maximum five-checklist batch, at most two writer slots, and a sequential independent QA role. Multiple conductors share one provider-neutral lock ledger, so Codex and Claude grab disjoint checklists.

```bash
# see who's working what
bash .agents/models/claude/green-lock.sh list
# clear locks from a crashed terminal
bash .agents/models/claude/green-lock.sh reap
```

Locks are atomic (`mkdir`) with a markdown ledger under `services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks/` (gitignored) and a TTL, so a dead terminal auto-frees after the timeout.

---

## A practical loop

1. **Harvest free progress first:** `/red all`, then `/yellow 1` — check off everything already done. Cheap, safe, shrinks the backlog before you spend effort.
2. **Bank quick completions:** `/green easy-wins` — finish the closest-to-done actives. Review the branches, merge what's good.
3. **Make real progress on the backlog:** `/green focus` (one terminal, or several for parallelism), or `/green catch-up` to revive stalled categories.
4. **Targeted work:** `/green focus-fire "<bug/feature>"` for something specific; `/green new "<topic>"` to spin up a researched checklist.
5. **Reflect:** each command previews the generator (`--dry-run`) and asks before writing the index. Archive anything that hit 100% with `--archive-complete`.

## Safety at a glance
- Boxes flip on proof only; green work is independently verified before flipping.
- Never auto-commits, never auto-archives, never hand-edits the generated index.
- Editing a checklist bumps its mtime → it surfaces into **Yellow 1 – active** (the generator buckets by mtime). That's expected, not a bug.
- Background: only line-start `- [ ]` bullets count toward classification — table-cell and inventory rows don't. See `ryg-checklist-generator-mechanics` in memory.

## Where the wiring lives
- Commands: `.agents/models/claude/commands/{red,yellow,green}.md`
- Workflows: `.agents/models/claude/workflows/{ryg-scout,green-execute}.js`
- Lock: `.agents/models/claude/green-lock.sh`
