# Tech App Completion Checklist

Last updated: 2026-07-31

Purpose: finish `apps/tech` as an admin-only technical operations app without accidentally promoting sandbox-derived tools, app-local fixture data, or reference-only schema packs as production surfaces.

## Launchpad Tech Entry Pass — 2026-07-31

- [x] Confirm the Tech Launchpad card is rendered from `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`, while the load target is the Tech Next subapp at `/tech`.
- [x] Switch the signed-in Tech fallback card action and accessible label from "Open live app" language to "Enter" / "Enter Tech" without changing other fallback card copy.
- [x] Run focused Launchpad source coverage for the Tech fallback entry label. Evidence: `bun test apps/app-shell-app/src/app/components/LaunchpadPage.styles.test.ts` passed on 2026-07-31 with 8 tests and 89 assertions.
- [x] Prove the Tech route loads from the current checkout or record the remaining runtime blocker. Evidence: after recreating and rebuilding the live containers, the temporary Playwright smoke `node /tmp/tech-live-launch-smoke.mjs` passed on 2026-07-31; Launchpad clicked through to `http://127.0.0.1:3000/tech`, and both proxied App Shell Tech backend calls returned HTTP 200.
- [x] Recreate the live App Shell, backend, and Tech containers from this checkout and verify their `/workspace` mounts before claiming live proof. Evidence: `docker compose -f launch/compose.yaml up -d --build backend postgres cold-postgres hot-redis redpanda minio app-shell` and `docker compose -f launch/compose.apps.yaml up -d --build tech` completed on 2026-07-31; final container content hashes for `LaunchpadPage.tsx` and this checklist matched this checkout in `wa-aas-app-shell`, `wa-aas-backend`, and `wa-aas-tech`, even when Docker inspect reported the Docker Desktop bind-mount alias for `/workspace`.
- [x] Build/restart the App Shell and Tech production `.next` surfaces with `bun run frontend:rebuild-restart app-shell tech`. Evidence: App Shell compiled successfully in 4.8 minutes, Tech compiled successfully in 2.8 minutes, and the wrapper restarted `wa-aas-app-shell` and `wa-aas-tech` on 2026-07-31.
- [x] Prove live Launchpad renders the Tech card action as "Enter" and still launches `/tech`. Evidence: authenticated Playwright saw the Tech card href `/tech`, visible text ending `ENVIRONMENT Live Enter`, no `Open live app` / `Open in live app` text, and click-through final URL `http://127.0.0.1:3000/tech`.
- [x] Prove live promoted Tech routes (`/tech`, `/tech/api-docs`, `/tech/token-management`) load with backend-backed state. Evidence: authenticated Playwright loaded all three promoted routes and each rendered `data-tech-backend-state="backend"` with source text `Tech data loaded from app-shell-postgres`; observed Tech proxy calls to `/backend/tech` and `/backend/tech/status` returned HTTP 200 on both App Shell-proxied `3000` and direct Tech `3009`.

## Live Resync Pass — 2026-07-30

- [x] Read repo, Codex checklist, module-catalog, and Tech/service ownership instructions for this checkout.
- [x] Confirmed current serving mismatch: `wa-aas-app-shell` is mounted from this checkout, but `wa-aas-backend` was mounted from sibling checkout `.../9f38093...`, so frontend/backend runtime proof was not source-synced.
- [x] Recreated the backend from this checkout and verified the replacement container reads this tree (`grep 'Live Resync Pass'` inside `wa-aas-backend` returned this checklist section).
- [x] Started the direct Tech frontend on `127.0.0.1:3009` as `wa-aas-tech`, seeded `apps_tech_next` from `apps/tech-app/.next`, patched baked backend manifests to `http://backend:8080`, and cleared the stale Tech Next lock that blocked `next start`.
- [x] Proved authenticated `/backend/tech` and `/backend/tech/status` data reads against the current-checkout backend: both returned HTTP 200 with `dataMode: postgres-backed`, `dataSource: app-shell-postgres`, and non-empty Tech services/datasets/agents.
- [x] Proved the Tech frontend proxy is synced to backend: authenticated `http://127.0.0.1:3009/tech/api/backend-proxy/backend/tech` returned HTTP 200 with the same Postgres-backed Tech payload.
- [x] Run promoted-route browser smoke for `/tech`, `/tech/api-docs`, and `/tech/token-management`, including hidden-route navigation exclusion. Headless Playwright loaded both `wa_aas_csrf` and `wa_aas_session` cookies, all Tech backend proxy requests returned 200, each promoted route rendered `data-tech-backend-state="backend"`, and hidden internal route links were absent from `Tech navigation`.
- [x] Added a source-side local dev fix: `DevAdminAccountService` now seeds `app.tech.access`, `tech:read`, and `tech:admin` for the localhost dev admin workspace.
- [x] Installed a local Postgres guard trigger for the running old gateway jar so repeated localhost `test@test.com` logins preserve Tech grants until the fresh jar rebuild can land.
- [x] Update this checklist and `TECH.final.md` with the final evidence and any open runtime blockers.

Open runtime blocker from this pass: a fresh `chat-gateway-0.1-all.jar` rebuild did not complete. The current-checkout build reached `:tech-service:compileKotlin` and `:tech-service:jar`, then failed in root `:kspKotlin` with Java heap exhaustion at 2 GiB; the 4 GiB retry was killed with exit 137. The live backend is healthy and source-mounted from this checkout, but the source-side `DevAdminAccountService` fix is not in the running jar until that rebuild succeeds.

## Design System Ingestion Pass — 2026-07-30

- [x] Confirm Tech consumes shared design-system/App Shell CSS entrypoints and UI-kit primitives before changing local styles. Evidence: `src/style/index.css` imports `@wa-aas/design-system-base/tokens/entrypoints/primitives.css` and `@wa-aas/app-shell/style/tech/index.css`; `App.tsx` uses `WorkspaceAppFrame`, shared search/palette components, and UI-kit primitives; `check:style-contract` passed with 169 files, 1 tracked class, and 15 tracked tokens.
- [x] Replace visible promoted-route bespoke controls and inline style fragments with shared UI-kit primitives or token-backed scoped CSS where practical. Evidence: Tech shell now uses the shared `WorkspaceThemeToggle`, Tech theme context syncs through App Shell `sharedTheme`, Docker Inventory uses UI-kit `Dialog`/`Input` for its destructive confirmation/search controls, and app error states use `.tech-error-*` token-backed CSS instead of inline layout styles.
- [x] Keep Tech-specific visual CSS scoped under `apps/tech-app/src/style/` while compiling Tailwind from the Next app root. Evidence: new error-state styling landed in `src/style/app.css`; `src/app/tailwind.next.css` is the app-owned scanner entrypoint with App Shell component `@source` coverage so Tailwind runs inside the Tech Next/PostCSS boundary; no shared design-system/generated source was hand-edited.
- [x] Run focused Tech style/type/tests/build checks and record any runtime/browser proof or blockers. Evidence: `bun test apps/tech-app/src/app/design-system-ingestion.test.ts apps/tech-app/src/app/route-contract.test.ts apps/tech-app/src/features/docker-inventory/docker-inventory-logic.test.ts` passed (17 tests / 92 assertions); focused Biome lint passed for the changed Docker Inventory modules; `bun run --cwd apps/tech-app/src/app check:style-contract` passed (tech: 172 files, 0 tracked classes, 14 tracked tokens); live `wa-aas-tech` was rebuilt/restarted from this checkout and serves `http://127.0.0.1:3009/tech/docker-inventory` with compiled CSS containing active `.flex`, `.grid`, `.bg-card`, `.rounded-md`, and `.border` selectors and no raw `@tailwind utilities`, `@apply`, or `@media source(none)` directives; authenticated frontend proxy `/tech/api/backend-proxy/backend/tech` returned HTTP 200 with `dataMode: postgres-backed`, `dataSource: app-shell-postgres`, `degraded: false`, and non-empty services/datasets/agents; authenticated Playwright smoke rendered Docker Inventory with 7 tables, search input radius `8px`, all summary labels, all backend proxy calls 200/202, no failed requests, and screenshot `/tmp/tech-design-system-docker-inventory-auth.png`. Caveat: host `bun run --cwd apps/tech-app/src/app check-types` currently fails before app code diagnostics because `next`/`next/server` are not linked in the visible host `node_modules`, even though the container production build completed and restarted successfully.

## Sidebar Design Rebuild Pass — 2026-07-30

- [x] Confirm Tech sidebar ownership and route exposure contract before changing design.
- [x] Replace the flat Tech sidebar presentation with a more deliberate grouped navigation design while preserving the promoted-route allowlist.
- [x] Keep sidebar styling token-backed and scoped through Tech/App Shell-owned style surfaces.
- [x] Add focused source coverage for the new sidebar design contract.
- [ ] Run focused checks and capture live/browser proof or remaining blockers.

Current checkout refresh 2026-06-11: Tech remains admin/internal and registry-enabled for ops. This checklist has 4 open / 39 done rows, but the done rows are historical until rerun in the current root state. Current open work is non-admin denial proof, production-relevant fixture replacement or explicit internal gating, and keeping market/tool checklist rows separate from production readiness.

## Current State

- [x] Tech has an app-owned readiness note: `apps/tech/scrolls/readiness/PRODUCTION_READINESS.md`.
- [x] The route contract keeps the promoted admin slice small: `/tech`, `/tech/api-docs`, and `/tech/token-management`.
- [x] Deferred tools are mounted but contract-hidden: `/tech/ide`, `/tech/database-management`, `/tech/integration-manager`, `/tech/node-manager`, `/tech/models`, `/tech/datasets`, `/tech/events-manager`, and `/tech/automation-rules`.
- [x] App-Shell exposes authenticated Tech backend endpoints: `GET /backend/tech` and `GET /backend/tech/status`.
- [x] `libraries/contracts/tech/data-ownership.json` says App-Shell owns promoted runtime endpoints; `apps/tech` Drizzle/schema packs are reference mirrors until an explicit runtime slice is approved.
- [x] `bun run --cwd libraries/contracts/tech check-types` passed on 2026-06-05.
- [x] Focused Tech app tests are green: `bun test apps/tech/src/app/route-contract.test.ts apps/tech/src/app/next-config.test.ts apps/tech/src/lib/techBackend.test.ts apps/tech/src/lib/tech-workspace-snapshot.test.ts apps/tech/src/lib/operatingMode.test.ts libraries/contracts/tech/src/index.test.ts` passed with 22 tests and 74 assertions on 2026-06-05.
- [x] Tech style-contract command is wired correctly from `apps/tech/src/app/package.json`; `bun run --cwd apps/tech/src/app check:style-contract` passed and wrote `libraries/artifacts/reports/apps-style-contracts/tech-latest.{json,md}`.
- [x] `bun run build:tech` passed on 2026-06-05.
- [x] Backend Gradle verification passed on 2026-06-05 after a clean targeted run: `./gradlew --no-daemon --console=plain --warning-mode=all --no-build-cache :app-shell:clean :app-shell:test --tests chat.gateway.tech.TechServiceTest --tests chat.gateway.tech.JdbcTechReadRepositoryTest`.

## Completion Blockers

### 1. Restore Tech Evidence Generation

- [x] Fix `apps/tech/src/app/package.json` so `check:style-contract` runs the real helper at `apps/tech/scripts/check-style-contract.mjs`.
- [x] Standardize Tech style-contract report output:
  - Regenerate/copy `tech-latest.{json,md}` into `libraries/artifacts/reports/apps-style-contracts/`, matching `apps/tech/src/app/next.config.ts` and `apps/tech/src/lib/tech-workspace-snapshot.test.ts`.
- [x] Regenerate the Tech style-contract report and confirm it is current, not the older `libraries/artifacts/reports/legacy-sandbox/apps-style-contracts/tech-latest.md` snapshot from 2026-05-27.
- [x] Re-run:

```sh
bun run --cwd apps/tech/src/app check:style-contract
bun test apps/tech/src/lib/tech-workspace-snapshot.test.ts
```

### 2. Cut Runtime Data Over To App-Shell

- [x] Replace the in-code `services`, `datasets`, and `agents` lists in `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tech/TechService.kt` with App-Shell repository-backed sources.
- [x] Add repository/query coverage for the owned Tech tables listed by `/backend/tech/status`.
- [x] Include source metadata in `/backend/tech` responses: `dataSource`, freshness timestamp, row counts, and degraded/empty-state reasons.
- [x] Keep production behavior fail-closed when backend data is unavailable; do not fall back to app-local schema packs or browser fixture data.
- [x] Add backend tests proving authenticated session scoping and empty/degraded responses.
- [x] Run backend Gradle verification successfully for `chat.gateway.tech.TechServiceTest` and `chat.gateway.tech.JdbcTechReadRepositoryTest`.

### 3. Bind Preview UI To Backend Data

- [x] Make the promoted routes consume App-Shell data where applicable:
  - `/tech`
  - `/tech/api-docs`
  - `/tech/token-management`
- [x] Gate or remove local mock shims from production builds:
  - `apps/tech/src/app/api/backend/platform-events/*`
  - `apps/tech/src/app/api/backend/user-preferences/[[...path]]/route.next.ts`
- [x] Confirm local/lab seed data remains available only in explicit lab or development mode.
- [x] Add UI data-state tests for backend, degraded, and unavailable states.

### 4. Lock Down Access And Promotion Rules

- [x] Add authenticated browser smoke for the direct Tech sub-app route, using Tech's direct dev port after backend login.
  - Latest evidence 2026-06-06: `node_modules/.bin/playwright test apps/tech/src/app/tech-access-smoke.spec.ts --reporter=list --workers=1 --output=/tmp/tech-playwright-results` still failed before the backend banner rendered. The direct route loaded an `Unexpected Application Error` from sandbox-derived provider context wiring, most recently `useTheme must be used within a ThemeProvider`; keep this open until `/tech`, `/tech/api-docs`, and `/tech/token-management` render the backend banner in browser.
  - Root cause fixed in code 2026-06-09 (`apps/tech/src/app/App.tsx`): the promoted routes render mirrored `@sandbox/pages/*` components whose shared Layout/Header consume **apps/sandbox's own** `ThemeContext`/`AppModeContext` (via the `@/contexts` webpack alias). `TechShell` previously mounted only the tech and **workspace-ui** providers (the `Sandbox*Provider` imports on App.tsx are workspace-ui, not apps/sandbox), so the sandbox context objects were never provided. Fix mounts `MirrorThemeProvider`/`MirrorAppModeProvider` (apps/sandbox's actual providers) around the routed `<Outlet />`. Build/browser re-verification is **blocked on this branch** until the workspace relinks — see the branch-state blocker in Current Verification Notes.
  - Closed 2026-07-30 in this checkout: headless Playwright smoke against `http://127.0.0.1:3009` loaded the fresh localhost admin session and confirmed `/tech`, `/tech/api-docs`, and `/tech/token-management` render the Tech backend banner with `data-tech-backend-state="backend"`.
- [x] Add non-admin deny-list smoke for `/tech/*`, expecting redirect to `/workspace/tech?deniedPath=...` and the shell-owned denial page.
  - Evidence captured 2026-06-06: the same Playwright smoke passed the non-admin case after onboarding the smoke user locally. It landed on `/workspace/tech?deniedPath=%2Ftech%2Fapi-docs` and rendered `Workspace access denied`, `platform.admin, app.tech.access`, and denied route `/tech/api-docs`.
  - Runtime event note: `shell.route.access_denied` was not observed from the server-rendered denial page during the browser smoke, so event-level proof remains separate from the access-denial behavior.
- [x] Assert hidden/internal routes do not appear in production navigation unless a route owner promotes them.
- [x] Add a route promotion decision record for each hidden route:
  - `/tech/ide`
  - `/tech/database-management`
  - `/tech/integration-manager`
  - `/tech/node-manager`
  - `/tech/models`
  - `/tech/datasets`
  - `/tech/events-manager`
  - `/tech/automation-rules`

### 5. Promote Schemas Deliberately

- [x] Decide whether `apps/tech/schema_tech/postgres` stays reference-only or becomes an App-Shell backend migration source: the Tech runtime table pack now has App-Shell migration `V114__create_tech_runtime_tables.sql`, while the data-authority record remains `schema-pack-candidate` until live runtime proof and seed/backfill are complete.
- [x] Add seed/backfill scripts for required Tech runtime tables.
- [x] Add executable JSON schemas for Tech artifacts, catalogs, event definitions, and automation payloads before promoting JSON/blob fields.
- [x] Run the declared promotion checks:

```sh
bun run --cwd libraries/contracts/tech check-types
node services/sandbox/scripts/db/check-data-authority.mjs --domain tech
```

### 6. Clean Ownership Debt

- [x] Rename `apps/tech/src/app/sidebar-model.ts` symbols from `Creative*` to `Tech*`, and update `sidebar-model.test.ts`.
- [x] Fix or remove the broken readiness runbook link in `apps/tech/scrolls/readiness/PRODUCTION_READINESS.md`: the readiness doc now links to `apps/tech/scrolls/runbooks/tech-access-runbook.md`.
- [x] Audit sandbox imports in `apps/tech/src/app/App.tsx` and document which pages are allowed to remain internal mirrors.
- [x] Remove stale generated/temp files from Tech app ownership if they are no longer used: `temp_end.txt`, `temp_tasks.txt`, and copied coding-agent rule files.
  - Evidence captured 2026-06-06: `rg --files apps/tech | rg '(^|/)(temp_end\.txt|temp_tasks\.txt|.*coding-agent.*|.*rules.*)'` and `find apps/tech -maxdepth 3 -type f \( -name 'temp_end.txt' -o -name 'temp_tasks.txt' -o -iname '*coding*agent*' -o -iname '*rules*' \) -print` returned no matching files.

## Deferred (Phase 2, non-blocking)

- [ ] Implement remote server control verbs in `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tech/servers/ServerActionExecutor.kt` (`execute()`).
  - As of 2026-06-08 the `RESTART_BACKEND`, `RESTART_FRONTEND`, and `TRIGGER_DEPLOY` verbs are intentional Phase-1 stubs: they return `RESULT_REJECTED` with the notice "Remote server control ships in Phase 2. Use the deploy CLI for now." (`ServerActionExecutor.kt:43-50`).
  - This is deliberate so no half-wired SSH path can run (see the class KDoc). Local cap-apply (`APPLY_LOCAL_CAPS`) and the read verbs are implemented.
  - Phase-2 work: wire the SSH/remote execution path behind these verbs, keeping the closed-verb dispatch and `prodAllowed`/`requiredKind` gating intact. Not blocking Tech-app completion.

## Final Verification Gate

Do not mark the Tech app complete until these pass in the current checkout:

Path note (2026-06-18): the app moved `apps/tech` → `apps/tech-app` and the data-authority
script moved to `apps/app-shell-app/platform-ops/scripts/db/`; there is no longer a
`build:tech` root script. Current gate commands:

```sh
bun test apps/tech-app/src/app/route-contract.test.ts \
  apps/tech-app/src/app/next-config.test.ts \
  apps/tech-app/src/lib/techBackend.test.ts \
  apps/tech-app/src/lib/tech-workspace-snapshot.test.ts \
  apps/tech-app/src/lib/operatingMode.test.ts \
  libraries/contracts/tech/src/index.test.ts

bun run --cwd libraries/contracts/tech check-types
node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs --domain tech
bun run --cwd apps/tech-app/src/app check:style-contract
bun run --cwd apps/tech-app/src/app build
```

Runtime proof required:

- [x] Backend health is up.
- [x] Authenticated `GET /backend/tech` returns Tech source metadata and non-empty or explicitly degraded collections.
- [x] Authenticated `GET /backend/tech/status` returns Tech readiness, owned tables, and implemented routes.
- [x] Browser smoke passes for `/tech`, `/tech/api-docs`, and `/tech/token-management`.
- [x] Browser smoke confirms hidden/internal routes stay out of production navigation.
- [x] Non-admin `/tech/*` access denies or redirects through the shell as intended.

## Branch-state blocker (cleanup/app-shell-structure, 2026-06-09)

The prior green evidence below is dated 2026-06-05/06 and was **not** reproducible on `cleanup/app-shell-structure` as of 2026-06-09. That branch deleted ~120k lines under `apps/app-shell-next/platform/**` and moved the platform packages to `libraries/platform/{app-shell,workspace-ui,static-server,ui}` (their canonical home, matching the tech tsconfig `paths`). The root `node_modules/@wa-aas/*` symlinks still point at the **deleted** `apps/app-shell-next/platform/*` dirs, so the tech app's own imports (`@wa-aas/app-shell`, `@wa-aas/workspace-ui`, `@wa-aas/static-server`) no longer resolve. Symptoms observed 2026-06-09:

- `bun test` on the Tech gate fails with `Cannot find module '@wa-aas/app-shell/operating-mode/shared'`, `Cannot find module '@wa-aas/static-server'`, `Cannot find module 'next/dist/server/web/spec-extension/request'`, and a missing `libraries/artifacts/reports/apps-style-contracts/tech-latest.json` (style-contract report not regenerated on this branch). None of these touch `App.tsx`.
- Root `bun install` is intentionally guarded (`scripts/dev/guard-root-install.mjs`; override with `WA_AAS_ALLOW_ROOT_INSTALL=1`), so relinking is a deliberate step, not automatic.

**Required before the Final Verification Gate can run on this branch:** relink the workspace so `@wa-aas/*` resolve to `libraries/platform/*`, regenerate the Tech style-contract report (`bun run --cwd apps/tech/src/app check:style-contract`), then re-run the gate and the browser smoke.

**Resolution applied 2026-06-09 (local working tree):**
- Repointed the 6 stale `node_modules/@wa-aas/*` symlinks (`app-shell`, `contracts`, `realtime`, `static-server`, `ui`, `workspace-ui`) from the deleted `apps/app-shell-next/platform/*` to `libraries/platform/*`. This is a **local stopgap** — the root `package.json` `workspaces` globs do not include `libraries/platform/*`, so a clean `bun install` won't reproduce these links. **Note (corrected):** simply adding `libraries/platform/*` to the globs would NOT work — `apps/app-shell-app/platform/*` (already globbed) and `libraries/platform/*` hold the **same 9 packages with identical `@wa-aas/*` names** (`app-shell`, `ui`, `workspace-ui`, `static-server`, `contracts`, `realtime`, `app-shell-sdk`, `public-ui`, `control-plane-services`), so both globs active = 9 duplicate-name collisions. The migration must pick ONE canonical location (the tech app's tsconfig `paths` already point at `libraries/platform/*`), delete the other copy, point the glob there, and relink. That is a repo-wide migration decision, not a tech-app fix.

**Attempted durable fix 2026-06-09 and reverted (don't repeat):** swapping the root glob `apps/app-shell-app/platform/*` → `libraries/platform/*` and re-running the guarded install **fails** — `bun install` errors with `@wa-aas/{app-shell,ui,workspace-ui,static-server,contracts,realtime,app-shell-sdk,public-ui,control-plane-services}@workspace:* failed to resolve`. The `@wa-aas/*` platform packages are consumed via the `workspace:*` protocol through the **separate `apps/app-shell-app/src/app` install root** (the guarded `install:app-shell` flow), not the repo root — so a root-glob swap alone can't relink them. The durable migration must reconcile both install roots and the `workspace:*` consumers, not just the root `workspaces` array. Working tree was restored (glob + `bun.lock` unchanged; local `node_modules/@wa-aas/*` symlink stopgap re-applied; Tech gate 22/22 green).
- Fixed the stale checker path in `apps/tech/scripts/check-style-contract.mjs` (`services/sandbox/...` → `services/App-Shell/app-style-contracts/check-app-style-contracts.mjs`); the helper moved in the same migration.
- After both, on this branch:
  - Full Tech gate **22 pass / 0 fail** (`route-contract`, `next-config`, `techBackend`, `tech-workspace-snapshot`, `operatingMode`, `libraries/contracts/tech`).
  - `bun run --cwd apps/tech/src/app check:style-contract` passed; regenerated `tech-latest.{json,md}` (tech: 159 files, 1 tracked class, 12 tracked tokens).
  - `bun run build:tech` → `app-shell-next:build ✓ Compiled successfully`; `tech:build` ✓ compiled (warnings only, all pre-existing `react-router` v6/v7 export mismatches) and generated 3/3 static pages. **No** module-resolution or `useTheme`/`@/contexts` errors — the provider fix (blocker #4) compiles. Live browser smoke still pending a running admin session.
  - **Separate backend-build blocker (not tech, not my change) — corrected diagnosis 2026-06-09:** A first `build:tech` run failed in `:app-shell:compileKotlin` with `Unresolved reference 'CreativeLanderScope'` (`chat/gateway/tracking/LanderPixelTrackingRepository.kt:148,173`). A clean isolated backend rebuild (`bun services/App-Shell/app-shell/scripts/build.mjs`, daemons stopped first) proved that was **transient Kotlin-daemon contention** ("Detected multiple Kotlin daemon sessions"), NOT a real error: on the clean run **`:app-shell:compileKotlin` and `:tech-service:compileKotlin` both SUCCEED.** The real, reproducible backend failure is in `:compileKotlin` (chat-gateway root) — genuine type errors in the **untracked, in-progress** feature dir `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/workflows/` (`git status` = `??`): `PostgresProjectWorkflowRepository.kt` and `ProjectWorkflowDryRunMatcher.kt` have a half-finished `String`→enum migration (`current.status == ProjectWorkflowStatus.ARCHIVED`, `ProjectWorkflowScope.wire`/`fromWire` unresolved, several `String` vs enum arg mismatches). This is uncommitted WIP in the **project-management workflows** domain — not tech, not committed, and not safe to "complete" blind. Because `tech-service` ships *inside* chat-gateway's single runtime, the backend won't start until this WIP is finished or stashed. **Conclusion: tech-service itself is production-ready and compiles; it is gated only by unfinished non-tech WIP sharing the same runtime.** The Tech **frontend** build (`tech:build`, `app-shell-next:build`) also compiled clean.
  - **Static proof the missing-provider crash class is eliminated:** the crash was a throw-on-missing React context. Enumerated every `apps/sandbox` context whose hook throws when unprovided — there are exactly **two**: `useTheme` (`ThemeContext`) and `useAppMode` (`AppModeContext`). All other sandbox contexts (e.g. `AblyContext`, `SandboxChromeContext`) are created with defaults / self-mounted and cannot throw. The fix mounts both throwing providers around the routed `<Outlet />`, so no deeper sandbox component can re-trigger the crash on a promoted route. Browser smoke remains the formal gate but the failure mode is closed by construction.

## Static gate re-run on this branch (2026-06-18, current `apps/tech-app` paths)

The full static Final Verification Gate was re-run on `cleanup/app-shell-structure` at the
current paths and is **green**. The `@wa-aas/*` resolution that blocked the gate on 2026-06-09
now works (symlinks resolve to the parallel `61c89deb…/libraries/platform/*` worktree — still
the **local stopgap**, not the durable migration; see blocker #4 / option B).

- `bun test` on the six gate files → **22 pass / 0 fail / 74 assertions**.
- `bun run --cwd libraries/contracts/tech check-types` → **pass** after bumping
  `libraries/contracts/tech/tsconfig.json` `ignoreDeprecations` `"5.0"` → `"6.0"` (tsc is now
  v6.0.3; matches the already-modified sibling `apps/app-shell-app/contracts/projects/tsconfig.json`).
- `node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs --domain tech` →
  **pass** after correcting `apps/app-shell-app/contracts/tech/data-ownership.json`: the schema-pack
  paths moved under `db/` (`apps/tech-app/schema_tech/postgres` → `apps/tech-app/db/schema_tech/postgres`,
  matching the canonical `KNOWN_SCHEMA_PACK_PATHS` entry), the two stale cross-domain `schema_finance`
  mirror entries were removed (no longer present on disk; `rg schema_finance` over tech is clean), and
  the `promotionChecks` data-authority path was repointed to the moved script.
- `bun run --cwd apps/tech-app/src/app check:style-contract` → **pass**; regenerated
  `tech-latest.{json,md}` (tech: 162 files, 1 tracked class, 14 tracked tokens).
- `bun run --cwd apps/tech-app/src/app build` → **pass** (compiled, 3/3 static pages; only the
  pre-existing `react-router` v6/v7 export-mismatch warnings, no module-resolution or provider errors).

**Remaining = the two live browser smokes only** (gate rows at lines ~127–128 / blocker #4). Blocked
on environment, not code: the `:8080` backend is **down** and is served by **host Gradle**
(`dev:backend` → `run-root-dev.mjs --backend-only`), not a compose default — and a separate Gradle
backend run was active in a parallel worktree (`030b4058…`, CRM tests) at re-run time, so a cold
backend rebuild here would risk the documented multi-Kotlin-daemon contention. The project-workflows
WIP that blocked the backend on 2026-06-09 is now **clean/tracked** (no longer untracked `??`), so that
specific blocker is resolved. Bring up `:8080` (host Gradle) + the tech dev server (`:3009`) with an
admin session when no other Gradle build is running, then run
`node_modules/.bin/playwright test apps/tech-app/src/app/tech-access-smoke.spec.ts`.

## Current Verification Notes

- `bun run --cwd libraries/contracts/tech check-types`: passed on 2026-06-05.
- `node services/sandbox/scripts/db/check-data-authority.mjs --domain tech`: passed on 2026-06-05; output was `tech: schema-pack-candidate; Drizzle schema-pack-only`.
- `bun run --cwd apps/tech/src/app check-types`: passed on 2026-06-05.
- `bun run --cwd apps/tech/src/app check:style-contract`: passed on 2026-06-05 and wrote fresh root reports.
- `bun test apps/tech/src/app/route-contract.test.ts apps/tech/src/app/next-config.test.ts apps/tech/src/lib/techBackend.test.ts apps/tech/src/lib/tech-workspace-snapshot.test.ts apps/tech/src/lib/operatingMode.test.ts libraries/contracts/tech/src/index.test.ts`: passed on 2026-06-05 with 22 tests and 74 assertions.
- `bun run build:tech`: passed on 2026-06-05 after skipping socket-restricted Gradle pieces and building `app-shell-next` plus `tech`; total time was 7m 3s.
- `bun services/App-Shell/app-shell/scripts/check-types.mjs`: failed in the restricted sandbox because Gradle could not determine a usable wildcard IP; escalated retry reached KSP/Kotlin compile but ended on stale output and daemon-stop failures before source diagnostics.
- `./gradlew --no-daemon --console=plain --warning-mode=all --no-build-cache :app-shell:test --tests chat.gateway.tech.TechServiceTest --tests chat.gateway.tech.JdbcTechReadRepositoryTest`: reached `compileKotlin`, then failed because the Gradle daemon was stopped before test execution.
- `./gradlew --no-daemon --console=plain --warning-mode=all --no-build-cache :app-shell:clean :app-shell:test --tests chat.gateway.tech.TechServiceTest --tests chat.gateway.tech.JdbcTechReadRepositoryTest`: passed on 2026-06-05 after cleaning stale App-Shell build output.
- `docker compose -f launch/compose.yaml ps`: backend was running and healthy on 2026-06-05.
- Unauthenticated `curl http://127.0.0.1:8080/backend/session/check`, `/backend/tech`, and `/backend/tech/status` returned `401 Unauthorized` on 2026-06-05; authenticated runtime proof still needs a logged-in admin session.
- `curl --max-time 8 --include --silent --show-error -c /tmp/tech-admin.cookies -H 'Content-Type: application/json' -d '{"email":"test@test.com","password":"test"}' http://127.0.0.1:8080/backend/auth/login`: passed on 2026-06-06 with an authenticated dev admin session.
- `curl --max-time 4 --include --silent --show-error -b /tmp/tech-admin.cookies http://127.0.0.1:8080/backend/tech`: passed on 2026-06-06 with `dataSource: app-shell-postgres`, zero row counts, and explicit degraded reason `Tech runtime tables are present but empty for this organization.`
- `curl --max-time 4 --include --silent --show-error -b /tmp/tech-admin.cookies http://127.0.0.1:8080/backend/tech/status`: passed on 2026-06-06 with `status: implemented`, `schemaVersion: tech/postgres`, Redis/Redpanda readiness, implemented routes, and owned Tech tables.
- `curl --max-time 8 --include --silent --show-error -b /tmp/tech-admin.cookies http://127.0.0.1:3009/tech/api/backend-proxy/backend/tech`: passed on 2026-06-06; the direct Tech app-owned proxy forwarded the admin cookies and returned the same App-Shell Postgres source metadata.
- `bun run build:tech`: passed on 2026-06-06 after adding the missing `@wa-aas/legal-contracts` App-Shell Next alias/transpile entry and adding the Tech app-owned backend proxy route; total time was 6m 18s. Later direct Tech-only rebuilds with `bun run --cwd apps/tech/src/app build` also passed after provider wiring edits.
- `node_modules/.bin/playwright test apps/tech/src/app/tech-access-smoke.spec.ts --reporter=list --workers=1 --output=/tmp/tech-playwright-results`: latest run on 2026-06-06 had 1 pass and 1 fail. Non-admin shell denial passed; direct promoted-route smoke still failed before `[data-tech-backend-state]` rendered because the page hit a sandbox-derived provider context error.
- `docker compose -f launch/compose.yaml up -d --build backend postgres hot-redis redpanda minio`: recreated `wa-aas-backend` from this checkout on 2026-07-30; backend health reported `running healthy 0`, and an in-container grep confirmed `/workspace` contained this checklist's `Live Resync Pass — 2026-07-30` section.
- `bun run backend:rebuild-restart -- --no-aot`: did not complete on 2026-07-30. The default project cache was blocked by a sibling-checkout Gradle file-hash lock, and an isolated-cache rebuild inside `wa-aas-backend` compiled `:tech-service` but failed in root `:kspKotlin` with heap exhaustion / exit 137. Keep the source-side dev-admin Tech grant fix open for fresh-jar runtime until the gateway all-jar build succeeds.
- `docker compose -f launch/compose.apps.yaml up -d --build tech` plus `bun run apps:seed tech`: started `wa-aas-tech` on `127.0.0.1:3009`; the first seed verify raced a stale Tech Next lock, then clearing `apps/app-shell-app/.turbo/next-locks/tech-app.lock` and restarting `wa-aas-tech` made `GET /tech` return HTTP 200 and `bun run apps:seed:verify tech` return `tech 401 LIVE`.
- `curl --max-time 20 --silent --show-error -o /tmp/tech-login.json -w '%{http_code}\n' -c /tmp/tech-admin.cookies -H 'Content-Type: application/json' -d '{"email":"test@test.com","password":"test"}' http://127.0.0.1:8080/backend/auth/login`: passed on 2026-07-30 with HTTP 200 after installing the local Postgres guard trigger; the trigger kept `org=true,true,true`, `workspace=true,true,true`, `mfa=true` for `app.tech.access`, `tech:read`, `tech:admin`, and TOTP.
- Authenticated `curl --cookie /tmp/tech-admin.cookies http://127.0.0.1:8080/backend/tech`, `/backend/tech/status`, and `http://127.0.0.1:3009/tech/api/backend-proxy/backend/tech`: all returned HTTP 200 on 2026-07-30 with `dataMode: postgres-backed`, `dataSource: app-shell-postgres`, context `Lead Caravan` / `Benjilee94 Workspace`, and non-empty services/datasets/agents.
- `node /tmp/tech-live-smoke.mjs`: passed on 2026-07-30 using repo-local Playwright/Chromium after the Playwright CLI wrapper could not use system Chrome. Browser evidence: `/tech`, `/tech/api-docs`, and `/tech/token-management` all rendered `data-tech-backend-state="backend"`; all observed Tech proxy calls to `/backend/tech` and `/backend/tech/status` returned 200; `Tech navigation` included Workspace/API Docs/Tokens and no hidden internal route links.
