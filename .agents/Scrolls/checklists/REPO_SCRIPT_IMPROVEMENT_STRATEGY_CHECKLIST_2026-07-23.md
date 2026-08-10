---
status: active
source-report: .agents/reports/platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md
source-basename: REPO_SCRIPT_IMPROVEMENT_STRATEGY.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/REPO_SCRIPT_IMPROVEMENT_STRATEGY_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# REPO_SCRIPT_IMPROVEMENT_STRATEGY — execution checklist

Source report: `REPO_SCRIPT_IMPROVEMENT_STRATEGY.md` (`.agents/reports/platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Repo Script Improvement Strategy — sections: Thesis; What the data actually says (and two things it does NOT); Axis 1 — Safety (highest priority); Axis 2 — Discoverability; Axis 3 — Consistency & Coverage; Axis 4 — Lifecycle; Sequenced plan; Open decisions for the user.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/repo-wide-improvement-execution-checklist-2026-07-16.md` — 67/154 done (44%), name-overlap score 2
  - `.agents/Scrolls/checklists/stylesheet-improvement-strategy-checklist.md` — 19/44 done (43%), name-overlap score 2
  - `.agents/Scrolls/archive/checklists/root-bun-script-improvement-checklist-2026-06-07.md` — 14/14 done (100%), name-overlap score 2
  - `.agents/Scrolls/checklists/repo-wide-improvement-assessment-2026-07-16.md` — 7/7 done (100%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — What the data actually says (and two things it does NOT)

- [ ] Assess & close: **❌ "53% of scripts are exact duplicates → centralize them."** In a
- [ ] Assess & close: **❌ "473 orphaned standalone files → ~390 dead scripts to delete."** The

### Phase 3 — Axis 1 — Safety (highest priority)

- [ ] Assess & close: **Misclassification of destructive DB commands.** `drizzle-kit migrate` →
- [ ] Assess & close: **Guard coverage is uneven, not absent.** Spot-check: `deploy-linode.sh` and
- [ ] Assess & close: **Fix the classifier** so destructive falls through *nothing*. Add
- [ ] Assess & close: **Define a destructive-script contract**: every `destructive` package script
- [ ] Assess & close: **Wire a CI guard** (`repo-script-index.mjs --check-safety` mode) that fails

### Phase 4 — Axis 2 — Discoverability

- [ ] Assess & close: **436 `unknown` scripts (24%).** Many are real, classifiable work the regex
- [ ] Assess & close: **473 "orphan" standalone files**, but (per the calibration above) this metric
- [ ] Assess & close: **Add classes** for the recurring intents the regex misses: `generate`
- [ ] Assess & close: **Widen reference detection** so "orphan" means something. Scan
- [ ] Assess & close: The genuinely-unreferenced residual becomes the **Axis 4 triage queue**.

### Phase 5 — Axis 3 — Consistency & Coverage

- [ ] Assess & close: 854 unique commands behind 1,808 scripts means heavy *intended* repetition of
- [ ] Assess & close: **Define the canonical task set** a package of each type (app / service /
- [ ] Assess & close: **Add a coverage matrix** to the index: per package, which standard tasks are
- [ ] Assess & close: **Ratchet-gate coverage**: CI fails if a package drops a standard task or a

### Phase 6 — Axis 4 — Lifecycle

- [ ] Assess & close: **Triage the true-orphan residual** (only after Axis 2's widened detection).
- [ ] Assess & close: **Make `--check` meaningful.** Today it only diffs summary counts. Extend it
- [ ] Assess & close: **Schedule regeneration** so the index can't silently drift (the report is

### Phase 7 — Open decisions for the user

- [ ] Assess & close: **Scope of "improve":** ship enforcement (gates in CI) or stop at a cleaner,
- [ ] Assess & close: **Canonical task set:** who owns the definition of "every service must expose
- [ ] Assess & close: **Tracking:** if we execute, this should become a checklist under

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/REPO_SCRIPT_IMPROVEMENT_STRATEGY.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
