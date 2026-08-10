---
description: Scout red RYG roadmap-milestone checklists for already-done tasks and check them off (adversarially verified)
argument-hint: "[1|2|3|4|5|all]  (empty = pick from a menu)"
allowed-tools: Workflow, AskUserQuestion, Bash, Read, Grep, Glob
---

Run the **red roadmap scout**: pick one (or all) "Red — Never Touched" roadmap milestone(s) from the live RYG index, find counted tasks that are **already genuinely complete**, and check them off — each one adversarially verified before the file is edited. This is the reusable form of the manual sweep; the orchestration lives in the shared `ryg-scout` workflow (also driven by `/yellow`).

`$ARGUMENTS` selects the milestone. Normalize it (strip a leading `red`/`red:`/`:`/`m`, lowercase, trim):
- `1`..`5` → that single **Roadmap Milestone N**.
- `all` → **all five milestones** (1–5), one combined sweep.
- empty/unrecognized → **menu mode** (below).

### 1. Resolve the target milestone(s)

Live index: `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` (the `.agents/moved-docs/...` copy is a stale mirror — never use it). If it is missing or stale, regenerate first with `bun run checklists:refresh`.

**Menu mode (empty/unrecognized arg) — this is the required review step before any subagent runs.** Show the per-milestone checklist counts, then use **AskUserQuestion** (header `Milestone`) with options `Milestone 1` … `Milestone 5` and `All (1–5)`, each description carrying its checklist count. Counts:

```bash
INDEX=.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md
for n in 1 2 3 4 5; do
  c=$(awk -v n="$n" '$0=="### Roadmap Milestone "n{f=1;next} f&&/^#{2,3} /{exit} f' "$INDEX" \
      | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md' | wc -l)
  echo "Milestone $n: $c checklists"
done
```

### 2. Extract the checklist list for the selection

For each chosen milestone N, pull the checklist paths from its section (label form only — one per row):

```bash
INDEX=.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md
awk -v n="$N" '$0=="### Roadmap Milestone "n{f=1;next} f&&/^#{2,3} /{exit} f' "$INDEX" \
  | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md'
```

Build a JSON array `checklists: [{ "key": "<basename-without-.md>", "path": "<path>" }]` (dedupe across milestones for `all`). Verify each path exists (`test -f`); drop and note any that don't (index drift happens).

### 3. Review before launch

Print the resolved list (milestone label + count + the checklist paths). In menu mode the AskUserQuestion selection already served as the gate; in explicit mode (`/red 3`) this printed list is the review — proceed without a second prompt unless the list is empty (then stop and report).

### 4. Launch the workflow

Invoke the **Workflow** tool:
- `name: "ryg-scout"`
- `args: { "checklists": [ … ], "bucketLabel": "Roadmap Milestone <N|all>", "root": "." }`

It runs, per checklist in parallel: a read-only **scout** (proposes done bullets with concrete evidence) → an adversarial **verify+apply** (refutes each, flips only survivors to `[x]`). It only counts **line-start `- [ ]`** bullets — table-cell `<br>- [ ]` and `| [ ] |` inventory rows never move classification. Expect many checklists to legitimately check off **nothing** (ops/deploy gates and a11y/judgment audits aren't code-verifiable); that is the correct triage, not a shortfall. See `[[ryg-checklist-generator-mechanics]]`.

### 5. Reflect + report

After the workflow returns, if any file was edited, preview the reclassification (don't blind-write):

```bash
bun run checklists:refresh:dry-run
```

Report: which checklists gained checkmarks (with evidence), which stayed red and why, and the dry-run delta. Note that edited checklists land in **Yellow 1 – active** (the generator buckets by mtime, so a just-edited file can't be "Yellow 2 – stalled"). Then ask the user before writing the real index (`bun run checklists:refresh`) — and never hand-edit the generated index to force a bucket.
