---
name: checklist-discipline
description: >-
  Use at the start of non-trivial multi-step or multi-file work to find or adopt
  the existing checklist lane and update rows as work completes.
when_to_use: At the start of any multi-step or multi-file task, before creating a plan or a new checklist.
allowed-tools: Read, Grep, Glob, Write, Edit
verified: 2026-07-26
---

# Track work against a checklist

For multi-step or multi-file work, the checklist is the **live record of done vs remaining** — not a
nicety. Skip it only for trivial one-step changes. Source of truth: root `CLAUDE.md` (§ How to solve
a task) and `.agents/models/claude/CLAUDE.md`.

## Where the lanes are

- `.agents/Scrolls/checklists/` — the primary lane.
- `.agents/knowledge-base/Scrolls/apps/*scrolls/checklists/` — per-app lanes.
- Report-shaped checklist artifacts only: `.agents/reports/checklists/` (don't put active execution
  checklists there).

## Search before you create (don't duplicate)

Before turning a request into a new checklist, look for open work that already covers it:

```bash
rg -ni "<feature|route|service|keywords>" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
rg -n "^- \[ \]" .agents/Scrolls/checklists .agents/knowledge-base/Scrolls/apps/*scrolls/checklists
```

If a matching open item exists, **continue/update it** instead of starting a parallel one.

## The discipline

1. **Adopt or create.** Reuse the matching checklist; create one only when none fits.
2. **Capture steps as `- [ ]`** at the granularity you'll actually verify.
3. **Burn down live** — flip each to `- [x]` the moment it's done, not in a batch at the end. As the
   main session (the conductor), you own this: the `repo-orchestrator` subagent emits the plan, you
   turn it into the checklist and tick items as specialists finish. See [[verify]] for what "done"
   on a step requires.
4. **Close honestly** — leave residual/blocked items as `- [ ]` with a one-line note, not silently
   dropped.

After structure/ownership changes land, run `bun run memory:refresh` so `.agents/MEMORY.md` stays
current alongside the checklist.
