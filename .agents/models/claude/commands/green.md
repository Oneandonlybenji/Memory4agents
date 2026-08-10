---
description: Drive checklists toward green — execute real work (easy-wins/catch-up/focus), launch a targeted swarm (focus-fire), or spec a new checklist from research
argument-hint: "[easy-wins|catch-up|focus|focus-fire <target>|new <name>]  (empty = menu)"
allowed-tools: Workflow, AskUserQuestion, Bash, Read, Grep, Glob, Agent, Skill
---

`/green` gets checklists *to* green by doing the remaining work — unlike `/red` and `/yellow`, which only check off work already done. **Safety rails (always):** swarms implement → an independent verifier confirms → only then is a box flipped. Never auto-commit, never auto-archive to green (the generator's own verify pass earns green), never hand-edit the index. Batches are capped at five checklists and reuse at most two independent writer slots followed by one sequential QA role. Cross-terminal runs coordinate through `.agents/models/claude/green-lock.sh` (atomic `mkdir` lock + markdown ledger under `services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks/`, TTL-reaped) so Codex and Claude cannot work the same checklist.

Live index: `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` (never the `moved-docs` mirror). Before launching, set a lock owner id and an **absolute** lock root (must be absolute — worktree-parallel agents run in separate working dirs and a relative path would give each its own invisible lock):

```bash
OWNER="green-$(date +%s)-$$"
LOCK_ROOT_ABS="$(pwd)/services/App-Shell/repo-markdown-ingestor/reports/.swarm-locks"
```

Pass `owner:"$OWNER"` and `lockRoot:"$LOCK_ROOT_ABS"` in every `green-execute` launch below.

`$ARGUMENTS` picks the mode; empty → **menu**. Menu mode is the required review step: use **AskUserQuestion** (header `Green mode`), 4 options — `Easy wins`, `Catch up`, `Focus`, `Ad-hoc (focus-fire / new checklist)`. If they pick Ad-hoc, ask a second question: `Focus-fire (target a feature/bug)` vs `New checklist (from research)`. Always print the resolved candidate list and get a go-ahead before launching swarms.

---

### Easy wins — finish near-done active checklists (parallel)

Yellow 1 (active) checklists with the **fewest open counted bullets** and highest ease — *rank by absolute open count, not %* (a 96%-done checklist can hide one giant ops bullet). Take the smallest-open handful (don't hard-filter — the floor drifts; today the smallest is ~10):

```bash
INDEX=.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md
awk -F'|' '/^### Yellow 1 - active$/{f=1;next} f&&/^#{2,3} /{exit} f&&/^\| \[/{
  p=$2; if(match(p,/\.agents\/Scrolls\/checklists\/[^]]+\.md/)){path=substr(p,RSTART,RLENGTH)} else next;
  open=$5; gsub(/[^0-9]/,"",open); ease=$7; gsub(/[^0-9]/,"",ease); ease=substr(ease,1,1);
  print open"\t"ease"/5\t"path }' "$INDEX" | sort -n | head -8
```

Prefer the genuinely small ones (single-digit open); skip anything with dozens of open bullets (that's a focus/catch-up job, not an easy win). Show the list, confirm, build `checklists:[{key,path}]` (skip giant `runtime-source/` paths), then launch:
- **Workflow** `name:"green-execute"`, `args:{ checklists:[…], mode:"easy-wins", policy:"worktree-parallel", owner:OWNER, root:"." }`
- Worktree-parallel: each checklist's swarm runs in its own git worktree (no clobbering), self-verifies, flips its verified boxes on that branch. Report the per-checklist branches/diffs; the user reviews and merges.

### Catch up — revive stalled work, a few per category (parallel)

From **Yellow 2 (stalled)**, pick the top 2–3 easiest per category (highest ease, lowest open), spread across all 5 categories. For each `#### <Category>`:

```bash
awk -F'|' -v cat="#### Platform, Runtime & Infrastructure" '
  $0==cat{f=1;next} f&&/^#{2,4} /{exit} f&&/^\| \[/{
    p=$2; if(match(p,/\.agents\/Scrolls\/checklists\/[^]]+\.md/)){path=substr(p,RSTART,RLENGTH)} else next;
    open=$5; gsub(/[^0-9]/,"",open); ease=$7; gsub(/[^0-9]/,"",ease); ease=substr(ease,1,1);
    print ease"\t"open"\t"path }' "$INDEX" | sort -rn -k1,1 | sort -n -k2,2 | head -3
```

Run for each of the 5 categories (`App & Product Completion`, `Design System & UI Quality`, `Platform, Runtime & Infrastructure`, `Security, Auth & Compliance`, `Data, Automation & Integrations`), skipping giant `runtime-source/` files. Confirm the combined shortlist, then launch **green-execute** `mode:"catch-up", policy:"worktree-parallel"`. (Any real edit bumps mtime, so these auto-surface into Yellow 1 next refresh — that's a side effect; the goal is real incremental progress.)

### Focus — complete active checklists one at a time (sequential, lock-coordinated)

For deep, in-tree completion of Yellow 1 (active) checklists, one fully before the next. Multiple conductors may run `/green focus`; the shared provider-neutral lock guarantees they pick disjoint checklists. Resolve the Yellow 1 list (extraction as in Easy wins, but no open-count cap), let the user pick no more than five, then launch:
- **Workflow** `name:"green-execute"`, `args:{ checklists:[…], mode:"focus", policy:"inplace-sequential", owner:OWNER, root:"." }`
- In-tree + sequential = safe shared working tree. Each checklist: claim lock → implement doable bullets → **independent verify** → flip only verified → release lock. Changes land directly in the working tree for review. Run `bash .agents/models/claude/green-lock.sh list` anytime to see who holds what.

### Focus-fire — swarm a specific feature / hotfix / bug

Ask for the target if not given in `$ARGUMENTS`. Claim a lock on a slug of it (`bash .agents/models/claude/green-lock.sh claim "focus-fire/<slug>" "$OWNER"`) so terminals don't double-fire. Route by shape:
- **bug / hotfix** → the `fix-bug` slash command flow (reproduce → failing test → fix → verify).
- **feature spanning schema/backend/UI** → **Workflow** `name:"cross-cutting-change"`, `args:"<target brief>"`.
Release the lock when done. If the work maps to an existing checklist bullet, flip it (verified) per the safety rails.

### New checklist — spec one from a typed name

Ask for the name/topic. **First dedupe** (repo rule): `rg -ni "<keywords>" .agents/Scrolls/checklists .agents/apps/*scrolls/checklists` — if a close match exists, offer to continue it instead. Otherwise compose existing primitives:
1. **Research** — `deep-research` skill on the topic → save the report under `.agents/reports/<category>/`.
2. **Strategy** — `repo-orchestrator` subagent: locate owning modules/boundaries, turn the research into a sequenced strategy with acceptance criteria.
3. **Checklist** — author `.agents/Scrolls/checklists/<slug>-checklist.md` with line-start `- [ ]` items from the strategy (and split per-area files if large).
4. **Register** — `bun run checklists:refresh:dry-run`, show where it lands (red, all-open), then write for real on confirmation.

---

### Reflect + report (all execute modes)

After a swarm returns: report per checklist what was implemented + verified + flipped, what was deferred and why, checks run, and any worktree branches to merge. Preview reclassification with `bun run checklists:refresh:dry-run` and call out any checklist that **reachedComplete** (offer `bun run checklists:refresh --archive-complete` to move it to green). Confirm before writing the real index. Confirm `bash .agents/models/claude/green-lock.sh list` shows no leaked locks (reap with `green-lock.sh reap` if a terminal crashed). See `[[ryg-checklist-generator-mechanics]]`.
