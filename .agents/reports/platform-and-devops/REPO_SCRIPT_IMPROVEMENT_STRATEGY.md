# Repo Script Improvement Strategy

Generated: 2026-06-25
Source data: `.agents/reports/platform-and-devops/REPO_SCRIPT_INDEX.md` +
`.agents/reports/data-exports/repo-script-index.json` (scan of 2026-06-25T15:35Z)
Generator: `services/App-Shell/scripts/tools/repo-script-index.mjs`

> Note: `**/reports/` is gitignored. This file is local-only unless `git add -f`'d.

---

## Thesis

The script index today is a **passive report**: it describes 1,808 package
scripts and 602 standalone files and assigns each a risk class, but nothing
*acts* on what it finds. `--check` only verifies the summary counts haven't
drifted — not that any script is safe, named correctly, classified, or even
real. The whole opportunity is to turn the index from a **descriptive snapshot
into an enforced contract**: every improvement below is "make the index detect
X, then gate on X."

We attack it on four axes, in priority order: **Safety → Discoverability →
Consistency/Coverage → Lifecycle.** Lead with safety; the 1,808 count is the
least interesting fact about this surface.

---

## What the data actually says (and two things it does NOT)

**Headline counts:** 1,808 package scripts / 224 packages; 854 unique command
strings; 602 standalone script files; 436 (24%) classified `unknown`; 204
`destructive`; 129/602 standalone files referenced by a package script.

Two tempting-but-wrong readings, corrected up front so we don't build on sand:

- **❌ "53% of scripts are exact duplicates → centralize them."** In a
  Turborepo, each package *must* declare its own `check-types` / `build` /
  `test` so `turbo run` can fan the task across the graph. The 84× `tsc
  --noEmit`, 57× `vite`, 44× `astro build` are the *intended* pattern, not
  waste. The valuable inverse signal is **coverage** (which packages are
  *missing* a standard task) and **consistency** (which ones deviate from the
  canonical command string) — see Axis 3.
- **❌ "473 orphaned standalone files → ~390 dead scripts to delete."** The
  index's reference detection only resolves tokens *inside package.json command
  strings* — it never scans `.github/workflows`, `*.sh` that call other `*.sh`,
  Dockerfiles, compose, or docs. Calibration: of 40 sampled "orphans," **40/40
  were referenced** in CI / shell / yaml / Docker / docs (e.g.
  `blue-green-deploy.sh`, `canary-rollout.sh`, `deploy-linode.sh` are flagged
  "unreferenced" yet are obviously live ops scripts). So the real dead-rate is
  low and unknown. "Orphan" = **triage queue**, not delete list. Widening
  reference detection is the *first* lifecycle step, not the last.

---

## Axis 1 — Safety (highest priority)

The index assigns a risk class but enforces nothing, and the classifier has a
hole that lands genuinely-dangerous commands in `unknown`.

**Findings**
- **Misclassification of destructive DB commands.** `drizzle-kit migrate` →
  `destructive` (correct), but `drizzle-kit push` → `unknown` (10 scripts).
  `push` applies a schema diff *directly to a live database* with no migration
  file — it is at least as destructive as `migrate`, but `push` is absent from
  the `destructive` regex, so it falls through every rule. Same risk for
  `drizzle-kit studio` (opens a DB editor) landing in `unknown`.
- **Guard coverage is uneven, not absent.** Spot-check: `deploy-linode.sh` and
  `blue-green-deploy.sh` *do* carry `set -euo pipefail` + confirm prompts. So
  the problem isn't "no guards" — it's that there's **no standard and no audit**
  of which of the 204 destructive scripts have a dry-run / confirm / `set -euo`
  guard and which don't. (Guard coverage across the full destructive set is
  currently unverified.)

**Recommendations**
1. **Fix the classifier** so destructive falls through *nothing*. Add
   `push|truncate|drop|prune|purge|rm\b|--force|--no-verify|wipe|flush` and
   tool-specific verbs (`drizzle-kit push`, `wrangler ... delete`,
   `flyway ... clean`) to the `destructive` rule, and move `studio`/`push` out
   of the path where they read as benign. Re-run; confirm the `unknown` count
   drops and `destructive` rises.
2. **Define a destructive-script contract**: every `destructive` package script
   and standalone ops script must support a dry-run flag *or* an interactive
   confirm *or* a `CI`/`--yes` gate, and shell scripts must start with
   `set -euo pipefail`. Encode the checklist; audit the 204 against it.
3. **Wire a CI guard** (`repo-script-index.mjs --check-safety` mode) that fails
   if any `destructive` script lacks a guard signature, and updates the
   relevant 🟢/🟡/🔴 flag in
   `.agents/knowledge-base/guardrails/RELEASE-AND-RUNTIME-OPS.md`
   (per the `update-guardrail-flag` skill).

---

## Axis 2 — Discoverability

24% of the script surface is uninspectable at a glance, and the standalone-file
list is dominated by detection blind spots.

**Findings**
- **436 `unknown` scripts (24%).** Many are real, classifiable work the regex
  just doesn't recognize: `generate:*` / `inventory:*` / `contract:gate` /
  `schema:postgres` / `healthcheck` / `render:cli`. "Unknown" should be a *small
  residual*, not a quarter of the surface.
- **473 "orphan" standalone files**, but (per the calibration above) this metric
  mostly measures the index's narrow reference detection, not dead code.

**Recommendations**
1. **Add classes** for the recurring intents the regex misses: `generate`
   (codegen / scaffold), `inventory`/`report` (read-only analysis),
   `health`/`smoke` (liveness). Drive `unknown` toward **0** and gate it: CI
   fails if `unknown` exceeds a ratchet (e.g. start at current count, only allow
   it to go down).
2. **Widen reference detection** so "orphan" means something. Scan
   `.github/workflows/**`, `*.sh`/`*.bash` bodies, `Dockerfile*`,
   `*compose*.y*ml`, and (optionally) `.agents` docs for references to each
   standalone script. This alone will reclassify most of the 473 as "live."
3. The genuinely-unreferenced residual becomes the **Axis 4 triage queue**.

---

## Axis 3 — Consistency & Coverage

This replaces the (rejected) "dedupe" idea with the signal that's actually safe
and actionable in a Turborepo.

**Findings**
- 854 unique commands behind 1,808 scripts means heavy *intended* repetition of
  standard tasks — but the index currently can't tell you **which packages are
  missing** `check-types` / `lint` / `test`, or which ones run a *different*
  command for the same task name (e.g. `bun test src` vs `bun test` vs
  `vitest`).

**Recommendations**
1. **Define the canonical task set** a package of each type (app / service /
   library / content / contract) is expected to expose, and the canonical
   command string for each. Codify in a small `script-conventions.yml`.
2. **Add a coverage matrix** to the index: per package, which standard tasks are
   present / missing / deviating. Surface "package X has no `check-types`" and
   "package Y's `test` differs from the canonical command."
3. **Ratchet-gate coverage**: CI fails if a package drops a standard task or a
   new package ships without the required set. Optionally provide a
   `--fix`/scaffold mode that writes the canonical scripts into a package.json.

---

## Axis 4 — Lifecycle

Keep the surface from rotting once it's clean.

**Recommendations**
1. **Triage the true-orphan residual** (only after Axis 2's widened detection).
   For each: wire it to a task, document it, or remove it — with verification
   that nothing references it (grep CI/ops/docs first; never delete on the
   index's say-so alone).
2. **Make `--check` meaningful.** Today it only diffs summary counts. Extend it
   to fail on: new `unknown`, unguarded `destructive`, missing standard tasks,
   and newly-orphaned files — i.e. the gates from Axes 1–3.
3. **Schedule regeneration** so the index can't silently drift (the report is
   already gitignored/regenerable; add it to the existing checks lane or a
   scheduled refresh alongside `memory:refresh` / `index:check:write`).

---

## Sequenced plan

| # | Step | Axis | Effort | Payoff |
|---|------|------|-------|--------|
| 1 | Fix `RUN_CLASS_RULES`: close destructive holes (`push`/`drop`/`prune`/tool verbs), add `generate`/`report`/`health` classes; re-scan | 1,2 | ~Light (1 file, ~30 lines) | `unknown` 24% → low single digits; dangerous DB commands stop reading as benign |
| 2 | Widen reference detection (CI/sh/docker/compose/docs); re-scan | 2,4 | Moderate | "orphan" becomes real; ~most of 473 reclassify as live |
| 3 | Destructive-script contract + audit 204 for guards | 1 | Moderate | Know exactly which ops scripts are unguarded |
| 4 | Coverage matrix (canonical task set + per-package present/missing/deviating) | 3 | Moderate | Find packages missing `check-types`/`lint`/`test` |
| 5 | Turn `--check` into a real gate (unknown ratchet, destructive-guard, coverage, orphan); wire to CI + guardrail flags | 1–4 | Moderate–Heavy | Index becomes an enforced contract |
| 6 | Triage true-orphan residual; remove only verified-dead | 4 | Ongoing | Surface stops rotting |

Steps 1–2 are the cheapest and unblock honest numbers for everything else — do
them first, re-run the index, and re-read the counts before committing to 3–6.

---

## Open decisions for the user

- **Scope of "improve":** ship enforcement (gates in CI) or stop at a cleaner,
  better-classified report? This plan assumes enforcement is the goal.
- **Canonical task set:** who owns the definition of "every service must expose
  `check-types`+`lint`+`test`"? Needs an owner before Axis 3 can gate.
- **Tracking:** if we execute, this should become a checklist under
  `.agents/Scrolls/checklists/` (or the platform-ops scrolls lane) so progress
  is the live record.
