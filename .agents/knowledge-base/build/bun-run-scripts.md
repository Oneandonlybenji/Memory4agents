# Bun Run Scripts

Last hand-refresh: 2026-06-30 (against the live root `package.json`, **164 scripts**).

> **What changed 2026-06-30.** Root build/start defaults were realigned so the
> default `build -> start` pipeline uses the promoted local `full` scope, while
> exhaustive and compatibility surfaces are named explicitly:
> - `bun run dev` now starts the **promoted `full` profile** (App Shell + CRM +
>   backend, 3 units). Use `dev:all` for the wider local managed stack.
> - `bun run build` now targets **`full`** and matches `bun run start`.
>   Use `build:all` for the exhaustive build and `build:legacy-full` as the
>   compatibility name for that broad `all` scope.
> - `bun run start` now targets **`full`**. Use `start:all` for the true
>   exhaustive local runtime set and `start:legacy-full` as a compatibility name
>   for that same broad `all` scope.
> - `dev:all` / `dev:all:fast` now hit the real exhaustive `--scope all` flow
>   (they used to be silent duplicates of `legacy-full`).

> **Maintenance note.** This index is **hand-maintained**. The old generator
> (`apps/app-shell-app/platform-ops/scripts/quality/script-inventory.mjs`) still
> exists but is **no longer wired into `package.json`**. Until it is re-wired,
> update this file by hand when you change a root script. Source of truth for
> commands is always `package.json` (root surface) and
> `scripts/root-command-aliases.json` (the `repo:run` layer).

## RYG legend (wiring / health)

| Flag | Meaning |
| --- | --- |
| 🟢 | **Wired into CI** — invoked by a `.github/workflows/*.yml` job (directly or via `repo:run`). Breaking it fails a pipeline. |
| 🟡 | **Runnable but manual** — works locally, not enforced in CI. Daily-driver and ops commands live here. |
| 🔴 | **Broken / missing target** — the script's target file/path does not exist as written. Don't trust it until fixed. |

> Status flags below are verified for the build/dev/start/lint/test/qa/security
> families. The index / skills / tools / db / crm families are marked 🟡 because a
> 2026-06-28 grep found none of them invoked directly in `.github/workflows`
> (CI reaches their guard variants through the `repo:run` alias layer instead).
> Their target paths were not individually re-audited for 🔴 this pass.

---

## How to use — pick a command by what you're doing

### I want to develop on the app(s)

| Goal | Command |
| --- | --- |
| **Work on one app surface** (fastest; one app + its deps) | `bun run dev:<surface>` — `crm`, `chat`, `finance`, `projects`, `creative`, `product`, `legal`, `tech`, `success`, `front-end`, `sandbox` |
| **Promoted local stack** (App Shell + CRM + backend, 3 units) | `bun run dev` |
| Same, but rebuild shared packages first | `bun run dev:full-cycle` (alias `dev:all:force`) |
| **Everything** (exhaustive, 13 managed units) | `bun run dev:all` (`dev:all:fast` skips the prepare step) |
| **Frontend only** (no backend / no Docker) | `bun run dev:frontend` — or `bun run dev -- --frontend-fallback auto` |
| **Backend only** | `bun run dev:backend` |
| Just the backend **Docker deps** (Postgres, etc.) | `bun run dev:backend:deps` |
| Ports stuck / stale Next locks / machine looks wrong | `bun run dev:ports:clear`, then `bun run dev:doctor` |
| Preview the plan without launching anything | append `-- --dry-run` (add `--verbose` for filters/targets) |

> Pick the **smallest** scope that covers your work. `dev:<surface>` is the daily
> driver; reach for `dev:all` only for exhaustive local checks.

### I want a production-like build + run locally

| Goal | Command |
| --- | --- |
| Build the default rehearsal set (matches `start`) | `bun run build` |
| Build **literally everything** (incl. model-management) | `bun run build:all` |
| Build the minimal promoted set | `bun run build:full` |
| Build the broad compatibility set | `bun run build:legacy-full` |
| Build one slice | `bun run build:backend` / `build:frontend` / `build:services` / `build:crm` |
| **Run** the built artifacts (builds first if missing) | `bun run start` |
| Run exhaustive or compatibility built scopes | `bun run start:all` / `start:legacy-full` |
| Run a narrower built scope | `bun run start:full` / `start:backend` / `start:frontend` |
| Production CI build → Linode push → deployed e2e (human-gated) | `bun run build:ci` |

> `bun run build` and `bun run start` now share the `full` scope, so the
> start build-parity check passes cleanly. `bun run start` also re-builds anything
> missing, so `build` then `start` is safe (Turbo cache makes the second pass cheap).

> **Parallel lanes (2026-07):** root `build` runs the app lane (all app targets in
> one batched Turbo run) and the service lane (webApp → chat-gateway →
> model-management) **concurrently**. Lanes finish before the process exits, so a
> failing lane never orphans the other lane's children. Knobs:
> - `WA_AAS_BUILD_SEQUENTIAL=1` — restore the old phased order
>   (front-end → app-shell → remaining apps → services).
> - `WA_AAS_APP_LANE_CONCURRENCY=<n>` — pin the app lane's Turbo concurrency.
>   On hosts under 24 GB RAM the app lane automatically halves its concurrency
>   while the service lane runs, else the Kotlin/Gradle compilers OOM
>   ("Cannot allocate memory").

### I want to verify a change before committing

Cheapest → widest. Widen when you touch shared architecture / contracts / routing.

| Scope of change | Command |
| --- | --- |
| Only the packages I touched | `bun run test:changed` |
| Lint / types / format | `bun run lint` · `bun run check-types` · `bun run format:check` |
| Fast pre-commit gate | `bun run qa:fast` |
| Full QA gate | `bun run qa` (or `bun run qa:app` for app-focused) |
| No committed secrets | `bun run security:secrets` |

### Other common jobs

| Goal | Command |
| --- | --- |
| Schema packs / migrations | `bun run db:schema:generate` · `db:schema:sync` · `db:migrations:doctor` · `db:flyway:validate` |
| Regenerate form definitions / check them | `bun run forms:generate` · `bun run forms:check` |
| Refresh repo memory / indexes after structure changes | `bun run memory:refresh` · `bun run index:refresh` · `bun run index:check` |
| Skill health / routing | `bun run skills:check` · `bun run skills:route` · `bun run skills:misfires` |
| Nuke build/turbo caches | `bun run nuke:caches` (`:dry-run` to preview) |
| **Find a command not listed here** (325 moved-out aliases) | `bun run repo:run:list` |

---

## How the command surface is set up

There are **two layers**, by design:

1. **Root `package.json` scripts (153)** — the curated `bun run <name>` surface.
   The daily drivers (build / dev / start / lint / check-types / qa / security /
   db / crm). Run from the repo root with `bun run <name>`.

2. **`repo:run` dispatcher → `scripts/root-command-aliases.json` (325 aliases)** —
   commands deliberately *moved out* of `package.json` "to keep bun run discovery
   focused." Invoke with `bun run repo:run <name> -- [args]`, or call the direct
   command in the catalog. **CI leans on this layer heavily.** List them with:

   ```bash
   bun run repo:run:list           # all aliases
   bun run repo:run <name> -- ...  # run one
   ```

> `scripts/` is a symlink → `services/App-Shell/scripts`. Both `scripts/...` and
> `services/App-Shell/scripts/...` paths resolve to the same files.

### The build / dev / start engine

Build, dev, and start go through scope/profile-aware runner scripts. Every runner
accepts `-- --dry-run` (preview) and `-- --help`.

| Concern | Driver | Selector |
| --- | --- | --- |
| Build | `scripts/dev/run-root-build.mjs` | `--scope all\|full\|backend\|frontend\|services\|profile:<name>` |
| Dev | `scripts/dev/run-root-dev.mjs` | `--profile <name>` (`full`, `next`, `app-shell`, …) or `--scope all` |
| Dev (focus one surface) | `scripts/dev/focus-workspace.mjs` | `dev:focus <surface> --start` |
| Start | `scripts/dev/start-workspace.mjs` | `--scope <scope>` |
| Lint / types / test fan-out | `scripts/dev/run-turbo-task.mjs` | turbo task name |

**Profiles and scopes** (resolved in `scripts/dev/dev-stack-config.mjs`): `full`
= promoted App Shell + CRM + backend; `all` = every locally available managed
unit incl. shell-owned tools + model-management; plus focused profiles
(`app-shell`, `next`, `crm-frontend`, `production`, `all-apps`,
`model-management`, …). The `build:legacy-full` and `start:legacy-full`
compatibility aliases resolve to `--scope all`; this checkout no longer defines
a live `profile:legacy-full`.

---

## Root scripts (by category)

### Meta / repo

| Script | Status | Command |
| --- | --- | --- |
| `preinstall` | 🟢 | `node scripts/dev/guard-root-install.mjs` (lifecycle guard; runs on every install) |
| `repo:run` | 🟢 | `scripts/root-command-runner.mjs` (the alias dispatcher; CI's main entrypoint) |
| `repo:run:list` | 🟡 | `… root-command-runner.mjs --list` |
| `nuke:caches` | 🟡 | `bun scripts/nuke-caches.ts` (`:dry-run` to preview) |
| `memory:refresh` | 🟡 | `node services/project-management/project-mangement-service/memory-refresh/src/index.js` (`:dry-run`) |
| `memory:organize` | 🟡 | `node scripts/quality/memory-organize.mjs` (`:dry-run`) |
| `pm:scrolls:refresh` | 🟡 | `node scripts/quality/update-pm-scrolls.mjs` (`:dry-run`) |

### Build

| Script | Status | Command |
| --- | --- | --- |
| `build` | 🟢 | `run-root-build.mjs --scope full` (promoted local set; matches `start`) |
| `build:all` | 🟡 | `run-root-build.mjs --scope all` (exhaustive, incl. model-management) |
| `build:full` | 🟡 | `run-root-build.mjs --scope full` (minimal promoted set) |
| `build:legacy-full` | 🟡 | `run-root-build.mjs --scope all` (compatibility name for the previous broad default) |
| `build:ci` | 🟢 | `run-root-build.mjs --env ci --scope profile:production` |
| `build:backend` | 🟡 | `run-root-build.mjs --scope backend` |
| `build:backend:ci` | 🟢 | `run-root-build.mjs --env ci --scope backend` |
| `build:crm` | 🟡 | `run-root-build.mjs --scope profile:crm` |
| `build:frontend` | 🟡 | `run-root-build.mjs --scope frontend` |
| `build:services` | 🟡 | `run-root-build.mjs --scope services` |

### Dev (all 🟡 — local only)

Route through `run-root-dev.mjs`, `run-dev-stack.mjs`, or `focus-workspace.mjs`.

| Script | Command |
| --- | --- |
| `dev` / `dev:local` / `dev:fast` | `run-root-dev.mjs --profile full --skip-build` |
| `dev:all` | `run-root-dev.mjs --scope all` (exhaustive, with prepare) |
| `dev:all:fast` | `run-root-dev.mjs --scope all --skip-build` |
| `dev:all:force` / `dev:full-cycle` | `run-root-dev.mjs --scope all --force-build` |
| `dev:full` | `run-root-dev.mjs --profile full --frontend-fallback auto` |
| `dev:production` | `run-root-dev.mjs --profile production` |
| `dev:all-apps` | `run-root-dev.mjs --profile all-apps` |
| `dev:next` | `run-root-dev.mjs --profile next` |
| `dev:app-shell` | `run-root-dev.mjs --profile app-shell` |
| `dev:crm-frontend` | `run-root-dev.mjs --profile crm-frontend` |
| `dev:model-management` | `run-root-dev.mjs --profile model-management` |
| `dev:backend` | `run-root-dev.mjs --backend-only` |
| `dev:frontend` | `run-dev-stack.mjs --profile frontend` |
| `dev:stack` | `run-dev-stack.mjs` |
| `dev:prepare` | `build-workspace.mjs prepare --scope profile:projects` |
| `dev:prepare:backend` | `run --cwd services/chat/chat-gateway prepare:dev` |
| `dev:backend:deps` | `docker compose -f launch/compose.yaml --profile platform up -d` |
| `dev:monitoring` | `docker compose -f launch/compose.yaml --profile monitoring up -d` |
| `dev:domain:up` / `:up:auto` / `:ps` / `:logs` / `:down` | `dev-domain-tunnel.mjs <cmd>` (public dev tunnel) |
| `dev:verify` | `scripts/dev/verify-dev-stack.mjs` |
| `dev:model-management-webapp` | `run --cwd services/App-Shell/model-management/webApp dev` |
| `dev:focus` | `scripts/dev/focus-workspace.mjs` |
| `dev:front-end` / `dev:chat` / `dev:crm` / `dev:success` / `dev:projects` / `dev:finance` / `dev:creative` / `dev:product` / `dev:legal` / `dev:tech` / `dev:sandbox` | `dev:focus <surface> --start` |
| `dev:ports:clear` | `scripts/dev/clear-dev-ports.mjs` |
| `dev:doctor` | `scripts/dev/doctor-machine.mjs` |

### Start (all 🟡 — local/ops)

| Script | Command |
| --- | --- |
| `start` | `start-workspace.mjs --scope full` |
| `start:all` | `start-workspace.mjs --scope all` |
| `start:full` | `start-workspace.mjs --scope full` |
| `start:legacy-full` | `start-workspace.mjs --scope all` |
| `start:backend` | `start-workspace.mjs --scope backend` |
| `start:frontend` | `start-workspace.mjs --scope frontend` |
| `start:ci` | `start-workspace.mjs --env ci --scope profile:production` |

### Lint / format / types / test

| Script | Status | Command |
| --- | --- | --- |
| `lint` | 🟢 | `run-turbo-task.mjs lint --continue=always` |
| `lint:apps` | 🟡 | `scripts/quality/lint-all-apps.mjs` |
| `lint:apps:a11y` | 🟡 | `scripts/quality/lint-all-apps.mjs --a11y` (structural/ARIA only — not full a11y) |
| `format:check` | 🟢 | `scripts/quality/check-biome-format-changed.mjs` |
| `check-types` | 🟢 | `run-turbo-task.mjs check-types --continue=always` |
| `check:app-loaders` | 🟡 | `scripts/repo/check-app-loaders.mjs` |
| `check:catalog-paths` | 🟡 | `scripts/repo/cli.mjs validate` |
| `check:component-coverage` | 🟡 | `design_system/scripts/check-component-coverage.mjs` |
| `test` | 🟢 | `run-turbo-task.mjs test --continue=always` |
| `test:changed` | 🟡 | `scripts/testing/test-changed.mjs` |

### QA

| Script | Status | Command |
| --- | --- | --- |
| `qa` | 🟡 | `scripts/quality/run-qa.mjs` |
| `qa:fast` | 🟡 | `scripts/quality/run-qa-fast.mjs` |
| `qa:app` | 🟡 | `scripts/quality/run-app-qa.mjs` |
| `quality:root-build-warnings` | 🟡 | `scripts/quality/root-build-warning-summary.mjs` |
| `quality:crm-launch` | 🟡 | `scripts/quality/check-crm-launch-readiness.mjs` |

### Security

| Script | Status | Command |
| --- | --- | --- |
| `security:secrets` | 🟢 | `scripts/quality/check-secret-hygiene.mjs` |
| `security:sbom` | 🟢 | `scripts/quality/generate-release-sbom.mjs` |

### Database (all 🟡 — local/ops; some destructive — check before running)

| Script | Command |
| --- | --- |
| `db:schema:generate` / `db:schema:sync` | `… db/generate-schema-packs.mjs` / `… db/sync-schema-packs.mjs` |
| `db:local:apply` | `… db/apply-local-data-targets.mjs` |
| `db:migrations:doctor` | `… db/migration-doctor.mjs` |
| `db:migrations:check-duplicates` | `… db/check-flyway-duplicate-versions.mjs` |
| `db:flyway` / `db:flyway:validate` | `… db/flyway-docker.mjs` (`validate`) |
| `db:sql:runtime-drift` | `… db/sql-runtime-drift-report.mjs` |

> All target `apps/app-shell-app/platform-ops/scripts/db/…`. CI's DB guards run via
> the `repo:run` aliases `db:migrations:smoke` / `db:migrations:source-check`.

### Forms

| Script | Status | Command |
| --- | --- | --- |
| `forms:generate` | 🟡 | `scripts/forms/generate.mjs` |
| `forms:check` | 🟢 | `scripts/forms/generate.mjs --check` |

### Skills (all 🟡)

| Script | Command |
| --- | --- |
| `skills:check` / `:check:write` | `scripts/quality/check-skill-health.mjs --strict` (`--write`) |
| `skills:misfires` | `scripts/quality/scan-skill-misfires.mjs --samples` |
| `skills:route` | `scripts/quality/skill-router.mjs` |
| `skills:sync:codex` / `:check` | `.agents/models/codex/sync-claude-skills.mjs` (`--check`) |
| `agent:skill:refresh` / `:check` | `scripts/tools/agent-skill-refresh.mjs` (`--check`) |

### Index / catalog (all 🟡)

| Script | Command |
| --- | --- |
| `index:check` / `:check:write` | `scripts/quality/check-index-accuracy.mjs` (`--write`) |
| `index:refresh` / `:check` / `:dry-run` | `scripts/quality/refresh-indexes.mjs` |
| `index:refresh:coverage` / `:check` | `scripts/quality/index-refresh-coverage.mjs` |
| `index:kotlin-source` | `python3 scripts/gen-kotlin-index.py` |
| `index:crm-functions` / `:check` | `services/crm/crm-service/scripts/catalog-crm-function-scripts.mjs` |
| `index:model-contracts` / `:check` | `run --cwd apps/app-shell-app/model-inventory contract:generate` (`contract:check`) |
| `index:sql:phase1` / `:phase2` / `:filename-guard` / `:ownership` | `… db/sql-port-app-*.mjs` |

### Tools (all 🟡)

| Script | Command |
| --- | --- |
| `tools:index` / `:check` | `scripts/tools/tools-index.mjs` (`--check`) |
| `tools:build-from-idea` / `tools:ideas` | `scripts/tools/build-tool-from-idea.mjs` (`--list`) |
| `tools:event-management` | `apps/app-shell-app/tool/event-management/serve.mjs` |

### CRM (all 🟡 — local/ops)

`quality:crm-launch`, `crm:enable-local-flag`, `crm:backfill:hvac`,
`docker:crm:backfill:*` (landscaping-companies, roofing-contractors,
roofing-nrca-es1-gt1, us-medspas, solar-bestcompany, govcon-factoring), the
`crm:company-enrichment:*` family (audit, providers, normalize, discover-sites,
batch, external-discovery, import-discoveries, search-sites, promotions), and the
signal-connector agents (`crm:facebook-groups-agent`, `crm:job-posts-agent`) run
`bun scripts/dev/…`, `bun scripts/quality/…`, or service-local helpers. See
`package.json` for exact targets.

### Cloudflare / site (all 🟡)

| Script | Command |
| --- | --- |
| `cf:tunnel:check` / `:generate` / `:plan` / `:sync` | `apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts` (`--write` / `--plan` / `--sync`) |
| `site:people` / `site:jobs` / `site:locations` | `services/App-Shell/scripts/tools/site-*.mjs` |

> Run `cf:tunnel:plan` before `cf:tunnel:sync` — sync performs remote DNS/tunnel
> writes (gated by `CLOUDFLARE_REMOTE_TUNNEL_CONFIG_WRITES_ENABLED`).

---

## `repo:run` alias layer (325 commands)

Defined in `scripts/root-command-aliases.json`. **Not** in `bun run` discovery —
use `bun run repo:run <name> -- [args]` or the direct command in the catalog.

```bash
bun run repo:run:list                      # list every alias
rg "repo:run" .github/workflows/           # see which CI jobs use them
```

CI invokes ~27+ of these via `repo:run` (e.g. `check:repo-structure`,
`db:migrations:smoke`, `quality:design-tokens`, `quality:routes:smoke`,
`security:rls`, `security:permission-catalog`, `test:e2e:install`). The full
CI-wired set is not enumerated here — audit with the two commands above.

> ⚠️ **CI drift (cleanup branch).** Several workflow steps invoke bare
> `bun run <name>` for names defined in **neither** `package.json` **nor** the
> alias catalog (e.g. `changed:test`, `quality:boundaries`,
> `check:no-foreign-artifacts`, `test:backend:contract`). These resolve to nothing
> and would fail. This is drift between `.github/workflows/ci.yml` and the script
> layers while both are mid-refactor on the cleanup branch — reconcile before
> trusting CI green.

---

## Quick reference

```bash
bun run dev                     # promoted local dev (full profile: App Shell + CRM + backend)
bun run dev:crm                 # one surface, fastest loop
bun run dev:all                 # exhaustive local stack (13 units)
bun run build                   # build the promoted local set (full)
bun run build:all               # build literally everything
bun run start                   # run built artifacts (full; builds if missing)
bun run start:all               # run the exhaustive local runtime set
bun run lint                    # 🟢 CI
bun run check-types             # 🟢 CI
bun run test                    # 🟢 CI    ·   bun run test:changed (only changed pkgs)
bun run format:check            # 🟢 CI
bun run security:secrets        # 🟢 CI
bun run qa:fast                 # local verify gate (🟡)
bun run repo:run:list           # discover the 325 moved-out commands
```
