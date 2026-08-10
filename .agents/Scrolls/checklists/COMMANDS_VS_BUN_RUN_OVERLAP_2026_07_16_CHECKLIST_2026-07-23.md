---
status: active
source-report: .agents/reports/platform-and-devops/COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md
source-basename: COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7
queued-from: .agents/Scrolls/checklists-queue/COMMANDS_VS_BUN_RUN_OVERLAP_2026_07_16_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# COMMANDS_VS_BUN_RUN_OVERLAP_2026_07_16 — execution checklist

Source report: `COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md` (`.agents/reports/platform-and-devops/COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Slash-Commands vs `bun run` Scripts — Overlap Report — sections: TL;DR; 1. What each surface is (and isn't); 2. Name overlap: none; 3. Directional overlap — the real edges; 4. Dangling edges (broken/unresolved today); 5. The root ↔ launch divergence (context for the whole picture); 6. Recommendations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/bun-run-dev-improvement-checklist-2026-06-30.md` — 69/113 done (61%), name-overlap score 2
  - `.agents/Scrolls/checklists/bun-run-start-sites-checklist-2026-07-03.md` — 6/8 done (75%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — TL;DR

- [ ] Assess & close: **Commands → scripts:** 3 commands shell out to `bun run` steps. Some edges resolve; two **dangle** (target scripts absent from root).
- [ ] Assess & close: **Scripts → commands:** 2 scripts *manage the commands themselves* (generate the chat picker, mirror to codex).

### Phase 3 — 1. What each surface is (and isn't)

- [ ] Assess & close: **Repo engineering** (`create-*`, `refactor-module`, `fix-bug`, `verify-change`) — generate/modify monorepo code inside the architecture boundaries.
- [ ] Assess & close: **Checklist/RYG** (`checklist:claude`, `green`, `red`, `yellow`) — drive the checklist lanes.
- [ ] Assess & close: **Client-agency ops** (`new-*` ×20) — run agency operations (interviews, `A:\Clients` folders, Figma, briefs, logs). *Not repo code.*

### Phase 4 — 4. Dangling edges (broken/unresolved today)

- [ ] Assess & close: **`airtable:intake`** — `/new-tool` step 48 runs `bun run airtable:intake`. Not in root **or** `launch/` `package.json`. Likely lives in a tool sub-package or is aspirational; from repo root it will fail.
- [ ] Assess & close: **`checklist:claude` / `:plan` / `checklists:claude`** — `/checklist:claude` references these. **Absent from both** root and `launch/`. The command doc appears to predate (or postdate) the scripts it names.

### Phase 5 — 5. The root ↔ launch divergence (context for the whole picture)

- [ ] Assess & close: `bun run <x>` **from the repo root** uses the 224-script set. Commands that call e.g. `checklists:*` scripts will miss them at root (they live only in `launch/`) — part of why the `/checklist:claude` edges dangle.
- [ ] Assess & close: The canonical generated `scripts/SCRIPT_INVENTORY.md` is **stale** (dated 2026-06-30, "170 root commands") — the `quality:scripts:inventory:check` gate is red until someone runs `quality:scripts:inventory:write`.
- [ ] Assess & close: A reader whose mental model is "327 / the launch set" will see the root surface as broken. It isn't — it's a **reduced runnable surface** on this branch.

### Phase 6 — 6. Recommendations

- [ ] Assess & close: **Reconcile root ↔ launch `package.json`.** Decide whether root should re-become the symlink (restoring the full 382-script surface) or stay a deliberate subset. Right now it's an *accidental* subset (a diverged file), which is the worst of both.
- [ ] Assess & close: **Fix the dangling command edges.** Either add `airtable:intake` / `checklist:claude*` to the reachable `package.json`, or update `/new-tool` and `/checklist:claude` to call scripts that exist.
- [ ] Assess & close: **Regenerate the canonical inventory** — `bun run quality:scripts:inventory:write` — to clear the stale gate, then these hand-written indexes can point at it as the source of truth.
- [ ] Assess & close: **Keep these three docs together.** They live in the gitignored report lane (`.agents/reports/platform-and-devops/`); if any should be tracked, `git add -f` deliberately.
- [ ] Assess & close: Commands: 34 files in `.agents/models/claude/commands/`, frontmatter descriptions + `rg 'bun run'` for edges.
- [ ] Assess & close: Scripts: root `package.json` (224) vs `launch/package.json` (382), compared programmatically.
- [ ] Assess & close: Edge resolution checked against both `package.json` script maps on 2026-07-16.

### Phase 7 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
