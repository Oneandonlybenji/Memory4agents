# `bun run` Script Index (root `package.json`)

_Generated 2026-07-16 · source: root `/package.json` `scripts` (what `bun run <x>` resolves to from the repo root)_

**224 scripts.** This is the annotated, human-readable view. Two related artifacts already exist:

- **`scripts/SCRIPT_INVENTORY.md`** — the repo's own generated inventory (regen: `bun run quality:scripts:inventory:write`, drift-gate: `:check`). ⚠️ **Currently stale**: dated `2026-06-30`, reports **170** root commands vs the **224** here — the `quality:scripts:inventory:check` gate is red until regenerated.
- **`services/App-Shell/scripts/bun-run-scripts.md`** — the same generator's "tools doc" view.

> **Divergence warning.** On this branch `package.json` is a **real file**, not the usual symlink to `launch/package.json`. `launch/package.json` holds **382** scripts (277 not present at root). `bun run` from the repo root uses **this 224-script set**; from `launch/` you get the larger set. Entire families exist only in `launch` (`checklists:*` ×37, per-app `test:*` ×25, `check-types:*` ×13, `env:*`, `backup:*`, `design:*`). See the overlap report for the full breakdown.

`:check` / `:dry-run` / `:write` suffixes are the standard CI-gate / preview / regenerate trio and are noted inline rather than given their own rows where obvious.

---

## Build (13)
| Script | Does |
| --- | --- |
| `build` / `build:all` | Build all managed units (`run-root-build.mjs --scope all`). |
| `build:full` | Build the `full` scope. |
| `build:ci` | CI production build (`--env ci --scope profile:production`). |
| `build:backend` / `build:backend:ci` | Backend-scope build (+ CI variant). |
| `build:crm` | Build the CRM profile. |
| `build:frontend` | Frontend-scope build. |
| `build:services` | Services-scope build. |
| `build:cron247` / `:once` | Hourly git-pull+compile loop for the live env (`--once` = single tick). |
| `build:update` | Push + HMAC-signed webhook to the LC build host. |
| `build:update:hook` | Receiver side of the build-update webhook. |

## Dev — orchestration (26)
| Script | Does |
| --- | --- |
| `dev` / `dev:all` / `dev:all:fast` / `dev:all:force` | Full dev flow, all scope (`fast`=skip-build, `force`=force-build). |
| `dev:full-cycle` | All scope, force-build (alias of `dev:all:force`). |
| `dev:full` / `dev:fast` | `full` profile (fast = skip-build; full adds frontend-fallback auto). |
| `dev:local` | `full` profile, skip-build. |
| `dev:production` | `production` profile. |
| `dev:all-apps` / `dev:next` / `dev:app-shell` | Run the `all-apps` / `next` / `app-shell` profiles. |
| `dev:crm-frontend` / `dev:model-management` | Run those profiles. |
| `dev:model-management-webapp` | Dev the model-management webApp directly. |
| `dev:stack` / `dev:frontend` | `run-dev-stack.mjs` (frontend = `--profile frontend`). |
| `dev:backend` | Backend-only dev. |
| `dev:prepare` / `dev:prepare:backend` | Pre-dev workspace build (projects profile) / chat-gateway `prepare:dev`. |
| `dev:backend:deps` / `dev:monitoring` | Compose up the `platform` / `monitoring` profiles. |
| `dev:verify` | Verify the dev stack is healthy. |
| `dev:urls` | Print dev-surface URLs. |
| `dev:doctor` | Diagnose the machine for dev readiness. |

## Dev — focus surfaces (13)
`dev:focus <surface> --start` + per-surface aliases:
| Script | Surface |
| --- | --- |
| `dev:focus` | Generic focus-workspace runner. |
| `dev:front-end` · `dev:chat` · `dev:crm` · `dev:success` · `dev:projects` · `dev:finance` · `dev:creative` · `dev:product` · `dev:legal` · `dev:tech` · `dev:game` · `dev:sandbox` | Start that single app surface. |

## Dev — tunnels & ports (7)
| Script | Does |
| --- | --- |
| `dev:domain:up` / `:up:auto` | Bring up the dev domain tunnel (required / auto mode). |
| `dev:domain:ps` / `:logs` / `:down` | Status / logs / teardown of the dev tunnel. |
| `dev:domain:origins` | Check tunnel origin config. |
| `dev:ports:clear` | Free occupied dev ports. |

## Start / serve (8)
| Script | Does |
| --- | --- |
| `start` / `start:all` | Start all managed units. |
| `start:apps-docker` | Start all, apps via docker runtime. |
| `start:full` / `start:backend` / `start:frontend` | Start those scopes. |
| `start:ci` | CI production start. |
| `start:sites` | Start the `/sites` marketing surfaces. |

## Rebuild-restart / seed (6)
| Script | Does |
| --- | --- |
| `backend:rebuild-restart` | Rebuild + restart backend containers (~5–16 min). |
| `frontend:rebuild-restart` | Rebuild + restart a frontend app container (live fix path). |
| `apps:seed` / `:verify` / `:rebuild` | Seed Next app volumes (verify-only / rebuild variants). |
| `finance:ingest:scheduled` | Scheduled finance data ingestion. |

## Desktop app (6)
`desktop:dev` · `desktop:migrate` · `desktop:seed` · `desktop:test` · `desktop:build` · `desktop:package:win` — dev / db-migrate / seed / test / build / Windows package for `apps/desktop`.

## Server-launcher & Browser (11)
| Script | Does |
| --- | --- |
| `launcher:dev` | Dev the server-launcher renderer. |
| `launcher:smoke` / `:smoke:win` | Launcher delivery/package smoke tests (`:win` expects artifacts). |
| `launcher:logs:summary` | Summarize a server-launcher log. |
| `launcher:build:win` | Build the Windows launcher. |
| `browser:install` / `:dev` / `:build` / `:check` | Browser app deps / dev / build / p0 check. |
| `browser:rust:check` / `:rust:test` | Rust checks/tests for the Browser app. |

## Lint / format / types (6)
| Script | Does |
| --- | --- |
| `lint` | Turbo `lint` across the graph (`--continue=always`). |
| `lint:apps` / `:apps:a11y` | Lint all app surfaces (a11y adds the accessibility pass — structural/ARIA only). |
| `format:check` | Biome format check on changed files. |
| `check-types` | Turbo `check-types` across the graph. |
| `format` | (root singleton) Biome format. |

## Structural / DS checks (11)
| Script | Does |
| --- | --- |
| `check:app-loaders` | Validate app loader wiring. |
| `check:catalog-paths` | Validate `module-catalog.yml` paths. |
| `check:handrolled-buttons` / `check:handrolled-components` | Flag hand-rolled UI that should use the DS. |
| `report:ds-handrolled` | Report on hand-rolled DS usage. |
| `check:component-coverage` | DS component coverage. |
| `check:hotkeys` | Hotkeys registry check. |
| `check:palettes` | Flag bespoke (non-token) palettes. |
| `quality:shell` | Run all four shell guards below. |
| `quality:shell-boundaries` / `-css` / `-manifest` / `-routes` | App-shell boundary / CSS-ownership / subapp-manifest / route-generation guards. |
| `quality:app-style-contracts` | App style-contract guard. |

## Test / QA (8)
| Script | Does |
| --- | --- |
| `test` | Turbo `test` across the graph. |
| `test:changed` | Test only changed files. |
| `qa` / `qa:fast` / `qa:app` | Full / fast / app-scoped QA runner. |
| `quality:build-cache-plan` | Build-time plan check. |
| `quality:app-shell-data` | App-shell data-readiness check. |
| `quality:crm-launch` / `quality:crm-conversation-tree` | CRM launch-readiness / conversation-tree automation checks. |

## Security (2)
`security:secrets` — secret-hygiene scan. · `security:sbom` — generate release SBOM.

## Memory / PM / roadmap / sprint (10)
| Script | Does |
| --- | --- |
| `memory:refresh` / `:dry-run` | Regenerate `.agents/MEMORY.md`. |
| `memory:organize` / `:dry-run` | Organize memory files. |
| `pm:scrolls:refresh` / `:dry-run` | Refresh PM scrolls. |
| `roadmap` | Roadmap status roll-up. |
| `sprint:update` / `:dry-run` / `:check` | Update / preview / gate sprint status. |
| `report:master-chief` / `:check` | Roll-up of every `.agents/reports/**` (+ drift gate). |

## Indexes / governance (20)
| Script | Does |
| --- | --- |
| `index:check` / `:check:write` | Verify (write) index accuracy. |
| `index:refresh` / `:check` / `:dry-run` | Regenerate all indexes (+ gate / preview). |
| `index:refresh:coverage` / `:check` | Index catalog-coverage gate. |
| `index:reports:refresh` / `:check` | Regenerate per-index companion `.report.md`s. |
| `index:kotlin-source` | Generate the Kotlin source index (python). |
| `index:crm-functions` / `:check` | Catalog CRM function scripts. |
| `index:model-contracts` / `:check` | Generate/check model contracts. |
| `index:sql:phase1` / `:phase1:check` / `:phase2` / `:phase2:check` | SQL-port inventory phases. |
| `index:sql:filename-guard` / `index:sql:ownership` | SQL filename / ownership drift guards. |

## Strategy docs (4)
`strategy:verify` / `:verify:write` / `:verify:strict` — verify the strategy control doc (write / strict). · `strategy:report:index` — regen the strategy doc index.

## Skills / commands / agents wiring (10)
| Script | Does |
| --- | --- |
| `skills:check` / `:check:write` | Skill-health gate (strict; write). |
| `skills:misfires` | Scan skills for misfires (with samples). |
| `skills:route` | Skill-router dry-run. |
| `skills:sync:codex` / `:check` | Mirror Claude skills into codex. |
| `gen:chat-claude-commands` | **Generate the chat-app slash-command catalog from `.claude/commands`.** |
| `commands:sync:codex` / `:check` | **Mirror Claude slash-commands into codex.** |
| `agent:skill:refresh` / `:check` | Refresh agent↔skill wiring. |

## CRM (13)
| Script | Does |
| --- | --- |
| `crm:enable-local-flag` | Enable the local CRM feature flag. |
| `crm:company-enrichment:audit` / `:providers` / `:normalize` / `:discover-sites` / `:batch` / `:external-discovery` / `:import-discoveries` / `:search-sites` / `:promotions` | The CRM company-enrichment pipeline stages (audit readiness → seed providers → normalize domains → discover/search owned sites → plan batch/external → import → review promotions). |
| `crm:facebook-groups-agent` / `crm:job-posts-agent` | Signal-connector agents (FB group keywords / job-post companies). |
| `crm:backfill:hvac` | Backfill HVAC companies. |

## CRM data backfills — `docker:crm:*` (6)
`docker:crm:backfill:{landscaping-companies, roofing-contractors, roofing-nrca-es1-gt1, us-medspas, solar-bestcompany, govcon-factoring}` — one-shot company-list backfills per niche.

## DB / schema (8)
| Script | Does |
| --- | --- |
| `db:schema:generate` / `db:schema:sync` | Generate / sync schema packs. |
| `db:local:apply` | Apply local data targets. |
| `db:migrations:doctor` | Migration doctor. |
| `db:migrations:check-duplicates` | Guard duplicate Flyway versions. |
| `db:flyway` / `:validate` | Run / validate Flyway (docker). |
| `db:sql:runtime-drift` | SQL runtime-drift report. |

## Forms (2)
`forms:generate` / `forms:check` — generate form code / drift-gate it.

## Figma (4)
`figma:tokens:sync` / `:report` / `:test` — repo↔Figma variable sync CLI (+ report / test). · `figma:urlgrab` — capture a Figma URL. · `ads:figma` — competitive-ads Figma pull.

## Cloudflare tunnels — `cf:*` (4)
`cf:tunnel:check` / `:generate` / `:plan` / `:sync` — verify / write / plan / sync the Cloudflare domain strategy.

## Tools layer (5)
| Script | Does |
| --- | --- |
| `tools:index` / `:check` | Regenerate / gate the tools index. |
| `tools:build-from-idea` / `tools:ideas` | Build a tool from an idea (`ideas` = list). |
| `tools:event-management` | Serve the event-management tool. |

## Site data tools — `site:*` (3)
`site:people` / `site:jobs` / `site:locations` — generate site people / jobs / locations data.

## Repo meta / caches (7)
| Script | Does |
| --- | --- |
| `preinstall` | Guard against installing from the wrong root. |
| `repo:run` / `repo:run:list` | Root command runner (+ list). |
| `nuke:caches` / `:dry-run` | Clear build caches (preview variant). |
| `integrate:refresh` | Refresh integration wiring. |
| `docker:doctor` | Diagnose Docker for dev. |

## Misc singletons
| Script | Does |
| --- | --- |
| `quality:scripts:inventory` / `:check` / `:write` | Generate the canonical `SCRIPT_INVENTORY.md` (gate / write). |
| `quality:root-build-warnings` | Summarize root build warnings. |
| `sites:starter:validate` | Validate the `/sites` starter templates. |

---

_Not every launch-only script is listed here (this indexes the root-reachable set). For the 277 launch-only scripts and why they diverge, see `COMMANDS_VS_BUN_RUN_OVERLAP_2026-07-16.md`._
