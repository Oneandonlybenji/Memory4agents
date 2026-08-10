---
description: Scout yellow (worked-on) RYG checklists for already-done tasks and check them off (adversarially verified)
argument-hint: "[1|2|all|product|design|platform|security|data]  (empty = pick from a menu)"
allowed-tools: Workflow, AskUserQuestion, Bash, Read, Grep, Glob
---

Run the **yellow scout**: pick a "Yellow — Worked On" bucket from the live RYG index, find counted tasks that are **already genuinely complete** but still open, and check them off — each adversarially verified before the file is edited. Same engine as `/red` (the shared `ryg-scout` workflow); the difference is the selection. Closing the last open counted bullet on a yellow checklist makes it archivable to green.

`$ARGUMENTS` selects the bucket. Normalize it (strip a leading `yellow`/`yellow:`/`:`, lowercase, trim):
- `1` → **Yellow 1 – active** (edited in the last 7 days).
- `2` → **Yellow 2 – stalled** (all 5 work categories).
- `all` → **both** Yellow 1 and Yellow 2.
- a category keyword → that one **Yellow 2** `####` section: `product`→"App & Product Completion", `design`→"Design System & UI Quality", `platform`→"Platform, Runtime & Infrastructure", `security`→"Security, Auth & Compliance", `data`→"Data, Automation & Integrations".
- empty/unrecognized → **menu mode** (below).

### 1. Resolve the target bucket(s)

Live index: `.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md` (the `.agents/moved-docs/...` copy is a stale mirror — never use it). If missing/stale, regenerate first with `bun run checklists:refresh`.

**Menu mode (empty/unrecognized arg) — this is the required review step before any subagent runs.** First print the live counts:

```bash
INDEX=.agents/Scrolls/indexes/CHECKLIST_RYG_INDEX.md
echo "Yellow 1 - active: $(awk '/^### Yellow 1 - active$/{f=1;next} f&&/^#{2,3} /{exit} f' "$INDEX" | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md' | wc -l)"
awk '/^### Yellow 2 - stalled$/{y=1} y&&/^#### /{c=$0;sub(/^#### /,"",c)} y&&/^### Roadmap|^## Red/{exit} y&&match($0,/\.agents\/Scrolls\/checklists\/[^]]+\.md/){print c}' "$INDEX" | sort | uniq -c
```

Then use **AskUserQuestion** (header `Yellow bucket`). Yellow 2 is large and uneven (often 80+ checklists, some with thousands of open lines), so steer toward the smaller, automatable units. Primary question, 4 options:
1. `Yellow 1 – active (N)` — *(Recommended)* recently worked, smallest, best signal.
2. `Yellow 2 – by category…` — leads to a follow-up category picker.
3. `Yellow 2 – stalled, all` — heavy; confirm the count first.
4. `Both buckets` — heaviest.

If they pick option 2, ask a **second** AskUserQuestion (`multiSelect: true`, header `Category`) over the Yellow-2 categories, using live counts in each label. There are 5 categories but max 4 options, so fold the two smallest (Security + Data) into one combined option, e.g.: `App & Product (n)`, `Design System & UI (n)`, `Platform, Runtime & Infra (n)`, `Security + Data (n)`. Resolve the picks back to their `####` sections.

### 2. Extract the checklist list for the selection

- **Yellow 1:** `awk '/^### Yellow 1 - active$/{f=1;next} f&&/^#{2,3} /{exit} f' "$INDEX" | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md'`
- **Yellow 2 (all):** `awk '/^### Yellow 2 - stalled$/{f=1;next} f&&/^### /{exit} f&&/^## /{exit} f' "$INDEX" | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md'`
- **One Yellow-2 category:** `awk '/^#### <Exact Category Heading>$/{f=1;next} f&&/^#{2,4} /{exit} f' "$INDEX" | grep -oE '\.agents/Scrolls/checklists/[^]]+\.md'`

Build a JSON array `checklists: [{ "key": "<basename-without-.md>", "path": "<path>" }]` (dedupe; some checklists appear under multiple groups). Verify each path exists (`test -f`); drop and note any that don't.

### 3. Review + size guard before launch

Print the resolved list (bucket label + count + paths). **Guard:** if the resolved list is large (> ~20 checklists) or includes the giant runtime-source files (paths under `.../checklists/runtime-source/` with thousands of open lines), warn that this is a heavy, low-yield sweep and recommend narrowing to a category — and confirm with the user before launching. For an explicit small selection (`/yellow 1`, `/yellow security`) the printed list is the review; proceed. Stop and report if the list is empty.

### 4. Launch the workflow

Invoke the **Workflow** tool:
- `name: "ryg-scout"`
- `args: { "checklists": [ … ], "bucketLabel": "Yellow <1|2|all|category>", "root": "." }`

Per checklist in parallel: a read-only **scout** (proposes already-done open bullets with concrete evidence) → an adversarial **verify+apply** (refutes each, flips only survivors to `[x]`). Only **line-start `- [ ]`** bullets count toward percent-complete; table-cell `<br>- [ ]` and `| [ ] |` inventory rows are ignored. Expect many to legitimately check off nothing — that is correct triage. See `[[ryg-checklist-generator-mechanics]]`.

### 5. Reflect + report

After the workflow returns, if any file was edited, preview the reclassification (don't blind-write):

```bash
bun run checklists:refresh:dry-run
```

Report: which checklists advanced (bullets + evidence), which stayed put and why, and the dry-run delta — call out any checklist that reached **100%** (eligible to archive green via `--archive-complete`). Editing bumps a checklist's mtime, so a touched Yellow-2 item moves up into **Yellow 1 – active**. Ask the user before writing the real index (`bun run checklists:refresh`); to also archive newly-complete checklists, run `bun run checklists:refresh --archive-complete`. Never hand-edit the generated index to force a bucket.
