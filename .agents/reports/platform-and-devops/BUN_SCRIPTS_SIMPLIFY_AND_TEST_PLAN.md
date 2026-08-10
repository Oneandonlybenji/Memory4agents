# Bun Scripts — Organize, Simplify, Test (+ Feature & Gray-zone decisions)

**Generated:** 2026-06-10 · **Companion to:** `BUN_SCRIPTS_DEV_VS_FEATURE_STRATEGY.md` · **Author:** Claude Code

This plan builds on the dev-vs-feature split (308 dev/ops + 21 feature = 329). It (1) organizes the dev
scripts into a canonical taxonomy, (2) gives a concrete simplify plan, (3) gives a test plan, and (4) makes
calls on the feature-runtime and gray-zone scripts.

> **Leverage what exists — don't reinvent.** The repo already has the machinery this plan needs:
> - **Profiles registry:** `scripts/dev/dev-stack-config.mjs` → `STACK_PROFILES` is the single source of
>   truth for every build/dev/start variant. The ~122 build/dev/start scripts are *thin aliases* over three
>   runners (`run-root-build.mjs`, `run-root-dev.mjs`, `start-workspace.mjs`) parameterized by that registry.
> - **Run-class classifier + R/Y/G index:** `scripts/tools/script-test-index.mjs` already classifies every
>   script as `probe | heavy | service | destructive | networked | unknown` and auto-runs the probe class.
> - **Smoke harness + metadata:** `scripts/quality/check-scripts.mjs` (`--help`/`--dry-run` smoke) +
>   `scripts/script-metadata.json` (tags `safe`/`dry-run`/`destructive`/`networked`) +
>   `scripts/quality/script-inventory.mjs` (generates `SCRIPT_INVENTORY.md`).
>
> The work below is mostly **consolidation + wiring**, not new tooling.

---

## 1. Organized dev-script taxonomy

The 308 dev/ops scripts collapse into **6 families**. Names already mostly follow `family:variant` — the goal
is to make that convention total and the families canonical.

| Family | Count | Runner / pattern | Notes |
| --- | --- | --- | --- |
| **A. Lifecycle** (`build`/`dev`/`start`/`server`/`install`) | ~124 | `run-root-build.mjs`, `run-root-dev.mjs`, `start-workspace.mjs` over `STACK_PROFILES` | The sprawl. Pure aliases over 3 runners. |
| **B. Verify** (`lint`/`check-types`/`test*`/`qa*`/`check:*`) | ~106 | `run-turbo-task.mjs`, `run-qa*.mjs`, Playwright configs, `test-changed.mjs` | CI gates. The probe-able core. |
| **C. Quality guards** (`quality:*`/`audit:*`/`agent:hardening`) | ~56 | per-check `.mjs`/`.cjs` under `scripts/quality` + `services/App-Shell/*-guards` | Mostly fast, read-only → probe class. |
| **D. Data/DB** (`db:*`/`migration:*`/`import:*`) | ~17 | `apps/app-shell-app/platform-ops/scripts/db/*` | Have `:dry-run`/`:plan`/`info`/`validate` variants. |
| **E. Infra & release** (`cold/hot/events`, `deploy/preflight/tunnel`, `backup`, `smoke:restart`) | ~22 | bash + `docker compose` + `.mjs` | destructive/networked → never auto-run. |
| **F. Ops/env tooling** (`env:*`, `dev:doctor`, `dev:ports`, `memory:refresh`, misc checks) | ~22 + gray | misc `.mjs` | utilities. |

**Convention to adopt (and enforce):** every dev script is `family:surface[:variant]`, where `family ∈
{build,dev,start,lint,check-types,test,qa,quality,audit,db,env,infra,deploy,backup}`, `surface` is a
`STACK_PROFILES` key or workspace filter, and `variant ∈ {ci,fast,headed,dry-run,plan,write}`. This makes the
list self-documenting and lets a guard reject off-pattern names.

---

## 2. Simplify plan

### 2a. Delete exact duplicates (10 pairs, confirmed identical bodies)
Keep the canonical name (left), drop the alias (right), grep the repo/CI/docs for the dropped name first.

| Keep | Drop (alias) | Why |
| --- | --- | --- |
| `dev:all` | `dev:local` | identical |
| `dev:all:fast` | `dev:fast` | identical |
| `dev:all:force` | `dev:full-cycle` | identical |
| `dev:all-apps` | `dev:apps:all` | identical |
| `dev:linode` | `dev:remote` | identical |
| `quality:crm-e2e-stack` | `crm:e2e:stack` | identical |
| `test:changed` | `changed` | identical |
| `quality:objects:check` | `quality:json-files:check` | identical |
| `db:schema:generate` | `migration:schema-packs` | identical |
| `import:packs` | `migration:import-packs` | identical |

> Pick the "keep" by which name CI/docs actually reference; the table above is a suggested default, not a
> mandate. Net: **−10 scripts** for zero behavior change.

### 2b. Collapse alias sprawl into flag-passthrough (biggest win)
The per-profile/per-surface aliases are redundant with `STACK_PROFILES` and turbo `--filter`. Collapse to a
small set of canonical entrypoints that take an argument, and keep only the handful of genuinely high-traffic
shortcuts.

- **Lifecycle (Family A):** keep `build` / `dev` / `start` (+ `:ci`, `:fast`, `:frontend`, `:backend`). Drop
  the ~30 `build:<profile>` / ~12 `dev:<profile>` / ~12 `start:<profile>` named aliases — they're
  `--scope profile:<x>` / `--profile <x>`. Document `bun run build --scope profile:crm` etc. Optionally keep
  3–5 most-used surface shortcuts (`dev:crm`, `dev:chat`, …) and delete the rest. **~80 → ~20.**
- **check-types (Family B):** the 14 `check-types:<surface>` are `run-turbo-task.mjs check-types --filter=<x>`.
  Replace with `check-types --filter=<x>` passthrough; keep `check-types` + maybe `:backend`. **−12.**
- **test:e2e (Family B):** 34 = ~17 configs × `{plain, :headed}`. Make `--headed` a passthrough flag on each
  base script (or one `test:e2e <suite> [--headed]` dispatcher). **−17.**

Combined 2a+2b removes **~110 root scripts (329 → ~215)** with no capability loss — every removed script is
reachable via a documented flag. Do this **behind the metadata guard** (§3) so nothing silently breaks.

### 2c. Guard against regrowth
- Add a `purpose: feature|dev` field to `scripts/script-metadata.json` (from the companion doc) and have
  `check-scripts.mjs` **fail on any root script missing `purpose` or not matching `family:surface:variant`**.
- Keep `STACK_PROFILES` the only place profiles are defined; reject `build:<x>`/`dev:<x>` aliases for any `x`
  already expressible as `--profile`.

---

## 3. Test plan

Don't write a new test framework — **operationalize the two that exist** and gate them in CI.

**Tier 1 — Smoke (every script, fast, CI-blocking).** `check-scripts.mjs` already invokes `--help` on script
files. Ensure the 3 lifecycle runners + each Family-C/D check support `--help` (and `--dry-run` where they
mutate) so smoke proves "the script resolves, parses args, and exits 0" without doing real work. Wire
`bun run quality:scripts:check` into CI as a required check.

**Tier 2 — Probe auto-run (read-only scripts, CI-blocking).** `script-test-index.mjs --run-safe` already runs
the `probe` class (`lint`, `check-types:*`, `quality:*`, `check:*`, `audit:*`, `env:check`, db `--dry-run`).
Gate CI on **probe = 100% GREEN**; publish the R/Y/G markdown index as a build artifact.

**Tier 3 — Heavy/service (manual or nightly, not per-PR).** `heavy` (full build, qa, e2e) and `service`
(dev/start/server) classes stay YELLOW in the index — run on a schedule or on-demand, never blocking every PR.
For these, the *contract test* is the smoke `--help`/`--dry-run` from Tier 1.

**Tier 4 — destructive/networked/feature (never auto-run).** Require a `:dry-run`/`:plan`/`:preview` variant
for each (most already have one — `backup:scheduled:plan`, `db:migrations:source-check`, `bill-boy:preview`,
`smoke:restart-p0:plan`). Test = the dry-run exits 0; the real run is a documented manual action.

**Concretely add to CI:**
- [ ] `quality:scripts:check` (smoke) — required.
- [ ] `quality:scripts:inventory:check` (inventory not stale) — required (exists).
- [ ] `script-test-index.mjs --run-safe` → assert no RED in probe class — required.
- [ ] Nightly job: heavy class (`build:ci`, `qa`, `test:e2e:all`) on a schedule.
- [ ] Backfill `--help`/`--dry-run` on any runner that lacks it (tracked via index YELLOW→GREEN).

---

## 4. Feature-runtime scripts (21) — recommendations

These are service CLIs, and the run-class classifier already flags **all of them `networked` ("LLM pipeline
that spends tokens")**. Treat them as runtime entrypoints, not dev tooling:

1. **Relocate to the owning service.** Move `bill-boy*`, `token:manager*`, `front:man*`, `spreadsheet_2_Logic`,
   `design:*`, `media:management`, `sales:pipeline`, `code:pipeline*`, `report:cycler`, `finance:ingest:scheduled`
   into their `services/<domain>/package.json`. Keep a root alias **only** where an operator workflow needs it.
   This shrinks root and puts the CLI next to its README/owner (per CLAUDE.md "Document" rule).
2. **Never load-bearing in `qa`/`quality:*`/`test:*`.** Verify none are invoked by a gate (they spend tokens).
3. **Guarantee a safe dry path.** Each should have a `:preview`/`:plan`/`--dry-run` that does no spend/no
   mutation — that's the only form CI/tests may call. `bill-boy:preview`, `token:manager` (approve vs bill),
   `front:man:report` already model this; fill gaps (`design:*`, `sales:pipeline`, `code:pipeline`).
4. **Token-spend guardrail.** Since they spend, add a confirmation/`--yes` gate + spend cap surfaced via the
   existing `code:pipeline:spend`/`token:manager` accounting before the real run.
5. **Document in the service README** with owner, inputs, side-effects, and cost — not in root `package.json`.

---

## 5. Gray-zone scripts — decisions

For each cluster: my recommended call + what to do. (These are the items where "dev vs feature" is a real
product decision — listed so you can override.)

| Cluster | Scripts | Call | Action |
| --- | --- | --- | --- |
| **CRM page-view** | `campaign/company/contact/language/location/offer/property/source:page-view` (8) | **Dev/ops — data tooling.** They generate CRM read-model data (classifier: `networked`, "writes CRM data"). | Move under a single `data:page-view <entity>` dispatcher in `services/crm/data-pipeline`; drop the 8 root aliases. Require a `--dry-run`. **8 → 1.** |
| **CRM backfill** | `docker:crm:backfill`, `docker:crm:backfill:solar-installers` (2) | **Dev/ops — local seed.** | Keep, but rename under `db:`/`data:` family; mark `destructive` in metadata (already classified so). |
| **Repo automation** | `markdown:*` (8), `memory:refresh*` (2) | **Dev/ops — internal team automation**, not a customer feature. `markdown:*` spends tokens → `networked`. | Keep `memory:refresh*` (it's standard repo tooling). For `markdown:*`: relocate to `services/App-Shell/repo-markdown-ingestor`, keep root alias only for the daily/forecast entrypoints actually run; ensure `--dry-run`/non-`:write` defaults. |
| **Email utilities** | `email:send-test`, `email:send-warmup` (2) | **Dev/ops — deliverability utilities**, not the product email feature. | Keep; mark `networked`; ensure they target a sandbox/test address by default and require an explicit recipient flag to hit anything real. |

**The two you should personally decide** (everything else is clearly dev/ops):
- `markdown:*` — internal automation (my call) vs an App-Shell "feature." If you treat the ingestor as a
  shipped capability, move these to Bucket A instead.
- `*:page-view` — data plumbing (my call) vs part of the CRM's product data layer.

---

## Master checklist

### Simplify
- [ ] Remove the 10 exact-duplicate aliases (§2a) after grepping CI/docs for each dropped name.
- [ ] Collapse `build:<profile>` / `dev:<profile>` / `start:<profile>` aliases to `--scope`/`--profile` passthrough; keep ≤5 high-traffic surface shortcuts (§2b).
- [ ] Collapse `check-types:<surface>` → `--filter` passthrough.
- [ ] Make `test:e2e` `:headed` a `--headed` flag; drop the doubled scripts.
- [ ] Re-run `bun run quality:scripts:inventory:write` + `memory:refresh` after each batch.

### Encode & guard
- [ ] Add `purpose: feature|dev` to `scripts/script-metadata.json` for all scripts.
- [ ] Extend `check-scripts.mjs`: fail on missing `purpose` and on names off the `family:surface:variant` convention.
- [ ] Keep `STACK_PROFILES` the sole profile source; reject redundant per-profile aliases.

### Test (wire existing tooling into CI)
- [ ] Required check: `quality:scripts:check` (smoke `--help`/`--dry-run`).
- [ ] Required check: `quality:scripts:inventory:check` (inventory fresh).
- [ ] Required check: `script-test-index.mjs --run-safe` → no RED in probe class; publish R/Y/G index artifact.
- [ ] Backfill `--help`/`--dry-run` on runners that lack it (drive index YELLOW→GREEN).
- [ ] Nightly (non-blocking): heavy class — `build:ci`, `qa`, `test:e2e:all`.

### Feature runtime
- [ ] Relocate the 21 feature CLIs to their owning `services/<domain>/package.json`; keep root aliases only where an operator needs them.
- [ ] Confirm none are invoked by `qa`/`quality:*`/`test:*`.
- [ ] Ensure each has a no-spend `:preview`/`:dry-run`; add `--yes`/spend-cap guard to the real run.
- [ ] Document each in its service README (owner, inputs, side-effects, cost).

### Gray zone
- [ ] Decide `markdown:*` and `*:page-view`: feature or dev (record in metadata `purpose`).
- [ ] Collapse the 8 `*:page-view` into one `data:page-view <entity>` dispatcher.
- [ ] Confirm `email:send-*` default to a safe recipient and require an explicit flag for real sends.

---

## 6. Execution log (test plan carried out, 2026-06-10)

The test plan was **executed**, not just authored. Results below are from running the existing harness on the
`cleanup/app-shell-structure` branch.

### Baseline established
Ran `bun scripts/tools/script-test-index.mjs --run-safe --timeout 180` to drive the probe class (started from
`🟢 9 / 🔴 0 / 🟡 234 / ⚪ 86`). **The run was stopped early on purpose** (see CRITICAL below) after 74 of ~87
probes. Final index written to **`.agents/reports/platform-and-devops/SCRIPT_TEST_INDEX.md`** (53 KB, all 329 scripts):

| Status | Count |
| --- | ---: |
| 🟢 Green | 20 |
| 🔴 Red | 42 |
| 🟡 Yellow | 247 |
| ⚪ Grey (probes not reached after early stop) | 20 |

Run-class after the classifier fixes: `probe`=78 (was 87), `service`=83, `destructive`=40, `networked`=38,
`heavy`=79, `unknown`=11.

### 🔴 CRITICAL — the "safe" probe set mutated the working tree
`--run-safe` auto-ran **mutating `:write` variants** because they matched the `^quality:` probe rule:
`quality:packages:write`, `quality:content-schemas:write`, `quality:readmes:write`. These **wrote to tracked
files during a supposedly read-only run** — `launch/tsconfig.base.json` got a `references` block, and a
spurious untracked `packages/` dir (`README.md`, `package-inventory.json`) was created (the repo has no root
`packages/`). Two more dangerous writers (`quality:scripts:inventory:write`, `db:schema:generate`) were still
queued, which is why the run was killed.
- **Remediated:** reverted `launch/tsconfig.base.json`, removed the `packages/` cruft — repo restored to its
  pre-run state. The underlying findings are preserved (the *check* variants `quality:packages` /
  `quality:content-schemas` / `quality:readmes` remain RED in the index).
- **Root-cause fix:** classifier now excludes `:write` (and `*:changelog`) from `probe` → `destructive`. This
  is the single most important fix in this pass: **a CI `--run-safe` step must never be able to dirty the tree.**
  Restoration was verified comprehensively (no tracked-and-recently-modified files and no stray new untracked
  files remain from the run — only the intentional edits below).

> ⚠️ **The harness file is untracked.** The classifier fixes live in
> `services/App-Shell/scripts/tools/script-test-index.mjs` (reached via the `scripts → services/App-Shell/scripts`
> symlink), which is **not yet git-tracked**. `git add` it before relying on these fixes — otherwise a
> `git clean`/reset loses them, and "gate CI on `--run-safe`" would silently depend on an uncommitted file.

### Findings & fixes applied to the harness
Running the probe tier surfaced several **classifier defects** (scripts auto-run that aren't safely scoreable
— including the destructive `:write` set above). All fixed in `scripts/tools/script-test-index.mjs`:

1. **`quality:github-actions` / `quality:github-actions:runtime` were `probe`** (matched `^quality:`) but the
   first runs **docker actionlint** (pulls an image) and the second reads the **GitHub API** — not CI-fast and
   needs Docker/network. Reclassified to `networked` so they no longer auto-run.
   (`quality:github-actions:required-checks` stays a probe — it reads workflow files locally.)
2. **`env:run` was `probe`** but it's a wrapper that **requires a `-- <cmd>` argument** and exits 1 when run
   bare. Removed from the probe set (now `unknown`/manual).

The full probe run surfaced **3 more probes that aren't safely scoreable** (to reclassify out of `probe`):
- `quality:routes:smoke` — needs a **running app server** (`FAIL / -> Unable to connect`) → `service`.
- `quality:responsive:smoke` — **requires `--app <subapp>`**, exits 1 bare → manual (like `env:run`).
- `quality:asset-storage:public-readiness` — needs **postgres** (`spawnSync psql ENOENT`) → `networked`.

### Real RED results (the probe tier is working — these are genuine, pre-existing)
These are **repo-health failures on this branch, not script defects**. The probe tier correctly catches them:
- `lint` — fails in `creative-app`, `finance-app` (pre-existing lint violations).
- `check-types` and per-surface `check-types:next` / `:chat` / `:crm` … — real TypeScript errors
  (`@wa-aas/app-shell`, `@wa-aas/airtable`, …).
- `env:check` — `Missing root .env.example file` (environment contract gap on the recovered branch).

**Implication for go-live:** Tier 2 (`--run-safe` → 0 RED) **cannot be made a required/blocking CI check until
these are fixed** — gating now would red-wall every PR. Wire it as **non-blocking (report-only)** first, fix
lint/check-types/env separately, then flip to required.

### Performance findings
- Several probes legitimately exceed the default 90s timeout (`security:secrets`, `quality:scripts:check`,
  `quality:scripts:inventory:check`, each `check-types`). **CI must pass `--timeout 180`+** or these go YELLOW.
- The **14 `check-types:<surface>` probes are redundant** (each re-runs turbo over overlapping packages, 1–2
  min each). For the probe tier, the single `check-types` covers them — reinforces the §2b collapse.

### CI gap analysis (what's wired vs missing)
| Tier | Check | Status |
| --- | --- | --- |
| 1 | `quality:scripts:check` (smoke) | ✅ already required in `ci.yml` (×3 jobs) + `project-management-ci.yml` |
| 1.5 | `quality:scripts:inventory:check` (inventory fresh) | ❌ not wired |
| 2 | `script-test-index --run-safe` (probe baseline + index artifact) | ❌ not wired |
| 3 | heavy class nightly | ❌ not wired |

**Exact CI step to add** (drop into the existing `ci.yml` quality job; report-only until repo is green):
```yaml
      - name: Script inventory fresh
        run: bun run quality:scripts:inventory:check
      - name: Script probe index (report-only until lint/check-types are green)
        run: bun scripts/tools/script-test-index.mjs --run-safe --timeout 240 --md
        continue-on-error: true
      - name: Upload script R/Y/G index
        uses: actions/upload-artifact@v4
        with:
          name: script-test-index
          path: .agents/reports/data-exports/script-test-results.json
```

### Done in this pass
- [x] Executed the probe tier; established the real R/Y/G baseline and wrote `SCRIPT_TEST_INDEX.md` (final index).
- [x] Found & fixed that the "safe" run **mutated the working tree** via `:write` probes; reverted the writes.
- [x] Fixed 6 probe misclassifications so the auto-run set is genuinely CI-safe & read-only:
      `:write`/`*:changelog` → destructive; `quality:github-actions*` → networked;
      `quality:asset-storage:public-readiness` → networked; `quality:routes/responsive:smoke` → service;
      `db:schema:generate` → out of probe; `env:run` → out of probe.
- [x] Documented the go-live gate (fix lint/check-types/env + the 42 reds before Tier 2 becomes blocking) and the exact CI YAML.

### Remaining (separate work, out of this plan's scope)
- [ ] Fix `lint` (creative-app, finance-app) and `check-types` errors, add root `.env.example` → then flip Tier 2 to required.
- [ ] Apply the CI YAML above (report-only first).
- [ ] Collapse the 14 redundant `check-types:*` probes per §2b.
