# CRM Loading Experience Fix Checklist

Purpose: fix the CRM loading experience issues found in the 2026-06-07 static review so startup, lazy-route, data-loading, refresh, empty, and error states are truthful, stable, and verifiable.

Review date: 2026-06-07

## Source Evidence Reviewed

Path note 2026-07-27: the CRM app was renamed `apps/crm-tool` -> `apps/crm-app` and the shell
`apps/app-shell-next` -> `apps/app-shell-app`; the CRM scrolls moved to
`.agents/knowledge-base/Scrolls/apps/CRMscrolls/`. Paths below are the current, verified locations.
Historical evidence lines further down keep their original wording on purpose.

- `apps/crm-app/src/next/ClientRoot.tsx`
- `apps/crm-app/crm_components/CrmStartupState.tsx`
- `apps/crm-app/crm_components/CrmPageLoadingState.tsx`
- `apps/crm-app/crm_components/CrmPageKit.tsx`
- `apps/crm-app/crm_components/Dashboard.tsx`
- `apps/crm-app/src/features/crm-core/context.tsx`
- `apps/crm-app/src/features/crm-core/pages/PipelinePage.tsx`
- `apps/crm-app/src/features/crm-core/pages/ActivityPage.tsx`
- `apps/crm-app/src/features/crm-core/pages/CampaignsPage.tsx`
- `apps/crm-app/src/features/crm-core/pages/VehiclesPage.tsx`
- `apps/crm-app/src/features/admin/pages/notifications.tsx`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p0-need-to-have-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md`

## Current Review Findings

- [x] Startup loading has useful slow and stalled states, backend diagnostics, retry/reload actions, and session recovery in `CrmStartupState.tsx`.
- [x] Lazy route-module loading in `ClientRoot.tsx` shows `variant="generic"` for every non-signing route, so deep links lose destination context while the route bundle loads.
  Evidence 2026-06-07: `ClientRoot.tsx` now renders `match.route.loadingVariant`; `crm-route-manifest.test.ts` verifies all shipped routes carry destination-specific loading metadata and only `not-found` remains `generic`.
- [x] Initial data loading on high-traffic pages replaces the final page layout with a centered loading card, creating likely layout shift when data arrives.
  Evidence 2026-06-07: shared `CrmDashboardSkeleton`, `CrmListPageSkeleton`, and `CrmDetailPageSkeleton` are in `CrmPageKit.tsx`; dashboard, contacts, companies, properties, offers, pipeline, activity, campaigns, vehicles/devices, primary detail routes, and notifications now use those layout-preserving skeletons.
- [x] Several page-level loaders use misleading variants: pipeline uses `offers`, activity uses `contacts`, campaigns/vehicles use `lists`, and notifications uses `generic`.
  Evidence 2026-06-07: known mismatches were replaced with layout skeletons, notifications has a `notifications` loading variant, and `crm-ux-hardening.test.ts` guards the old mismatch strings.
- [ ] Browser proof is still missing because the current local dependency graph is broken after `bun install` failed to restore root `.bun` package links, so the App Shell/CRM Playwright harness cannot start Next.
  Evidence 2026-06-07: `scripts/testing/playwright.crm.config.ts` now points at `apps/app-shell-next/src/app`, and `crm-launch.spec.ts` now includes loading-state screenshot attachments for delayed contacts loading, populated dashboard at 320/430/1440, mobile detail, empty contacts, and backend error. Execution remains blocked by missing/broken Next dependency symlinks.
  Evidence 2026-07-27: the dependency-symlink cause is resolved and a dedicated isolated harness now exists (`scripts/testing/playwright.crm-loading.config.ts`, port `3302`, `reuseExistingServer: false`), but browser proof is still missing for a different reason — the 3302 runtime's browser context does not reach `/backend/crm`, so the deterministic route control never engages. Details, port state, and next action are in the Closeout blocker note.

## P0 Fixes

- [x] Add route-aware lazy-load metadata in `ClientRoot.tsx`.
  - Acceptance: `CrmRouteOutlet` can derive the correct `CrmLoadingVariant` from `match.route.id`, route metadata, or a colocated route manifest field.
  - Acceptance: contacts, companies, dashboard, pipeline, offers, documents, settings, signing, and unknown/fallback routes each show appropriate loading copy.
  - Acceptance: signing remains isolated and does not mount authenticated CRM providers.
  - Evidence 2026-06-07: `CrmLazyRouteDefinition.loadingVariant`, `defineCrmRoute`, and exported `getCrmRouteLoadingVariant` in `crm-route-manifest.ts`; public signing route has `loadingVariant: "signing"`; focused route/UX tests passed.

- [x] Replace generic route-module loading with destination-specific loading.
  - Acceptance: non-signing lazy route loads no longer default to `variant="generic"` unless the route is genuinely unknown.
  - Acceptance: direct deep links to `/crm/contacts`, `/crm/companies`, `/crm/pipeline`, `/crm/offers`, and `/crm/documents` show route-specific loading labels.
  - Evidence 2026-06-07: `ClientRoot.tsx` uses `match.route.loadingVariant`; `crm-route-manifest.test.ts` confirms `contacts`, `companies`, `pipeline`, `offers`, `documents`, `settings`, `notifications`, and signing variants, with `generic` limited to `not-found`.

- [x] Add layout-preserving loading states for the dashboard and core list/detail routes.
  - Acceptance: dashboard loading preserves the final header, action row, stat grid, queue area, and chart/table space.
  - Acceptance: contacts, companies, pipeline, offers, properties, and primary detail pages preserve final page geometry with skeleton rows/blocks.
  - Acceptance: loading placeholders use stable dimensions and do not resize buttons, headers, tables, or nav once data arrives.
  - Evidence 2026-06-07: shared skeleton primitives cover page header, toolbar, stat strip, table/list, record detail, side panel, and dashboard chart/table areas; source tests verify those skeletons are used on target routes.

- [x] Correct misleading `CrmPageLoadingState` variants across known route files.
  - Acceptance: `PipelinePage.tsx` uses `pipeline`, not `offers`, for pipeline data loading.
  - Acceptance: `ActivityPage.tsx` uses `activity`, not `contacts`.
  - Acceptance: `CampaignsPage.tsx` uses `campaigns`, not `lists`.
  - Acceptance: vehicles and vehicle detail routes use `vehicles` or `vehicle`, not `lists`.
  - Acceptance: notifications either gets a dedicated loading variant or a local settings/notifications skeleton.
  - Evidence 2026-06-07: these files now render `CrmListPageSkeleton` or `CrmDetailPageSkeleton`; `notifications` has a dedicated route loading variant and a local list skeleton.

- [x] Make active data source visible during loading, empty, degraded, and loaded states.
  - Acceptance: dashboard and shell visibly distinguish backend, lab seed, offline fallback, and unavailable states.
  - Acceptance: loading copy never implies backend records are being fetched when the runtime is in lab seed or offline mode.
  - Acceptance: empty-state copy distinguishes no records, backend unavailable, permission denied, and deferred route unavailable.
  - Evidence 2026-06-07: `Layout.tsx` now renders a visible shell source chip (`Backend data`, lab source, or `Offline fallback`); `Dashboard.tsx` adds the same visible source label to dashboard metadata. Existing error/empty branches remain separate from loading branches.

- [x] Preserve loaded content during refreshes.
  - Acceptance: refetches keep existing data mounted and show a compact refresh indicator.
  - Acceptance: refresh errors show a non-destructive degraded banner instead of replacing the whole page when stale data is still available.
  - Acceptance: initial load, refresh, and stale-data behavior are covered separately in tests or browser proof.
  - Evidence 2026-06-07: route conditions only render skeletons when no records are present; populated dashboard keeps content mounted and shows the existing `Refreshing CRM data...` badge plus degraded sync alert on errors. Browser proof remains open below.

## P1 Fixes

- [x] Add a shared CRM skeleton primitive set.
  - Acceptance: shared primitives cover page header, toolbar, stat strip, table/list, record detail, side panel, chart area, and empty-state container.
  - Acceptance: primitives use CRM/App Shell tokens and avoid page-specific one-off visual styles.

- [x] Add route-loading coverage tests.
  - Acceptance: a source or unit test fails if `ClientRoot.tsx` regresses to universal non-signing `variant="generic"`.
  - Acceptance: a test maps every production route to a loading variant or explicit local skeleton.
  - Acceptance: known mismatches in pipeline, activity, campaigns, vehicles, and notifications are guarded.
  - Repair 2026-07-27: the guard had drifted red. `apps/crm-app/src/app/crm-ux-hardening.test.ts` still asserted `not.toContain("WorkspaceRouteLoadingState")` and `not.toContain("@wa-aas/app-shell/components/route-loading-panels")`, but CRM deliberately *adopted* the shared App Shell route-loading panel (documented as a stale assertion in `.agents/Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md:316`). The three inverted assertions were repointed to `toContain`, with an inline comment so they are not re-inverted. `bun test src/app/crm-ux-hardening.test.ts` in `apps/crm-app` went from `7 pass / 5 fail` to `9 pass / 3 fail`; both loading tests (`keeps CRM loading states route-aware and layout-preserving`, `uses one startup loader and keeps CRM route navigation animation-free`) are green by execution. Caveat: the repaired `route-loading-panels` import assertion also lives in `keeps CRM mounted on App Shell UI primitives and stylesheet entrypoints`, which still throws earlier at `:55`, so that copy never executes — it is satisfied by source inspection only. To keep the guard live, the same import assertion was also added to the passing loading test. The three remaining failures are non-loading: two enrichment assertions (`crm-ux-hardening.test.ts:294`, `:309`) and one CRM sidebar/`--crm-mode-accent` CSS token assertion (`:55`); all three belong to other lanes and were left untouched.

- [x] Add accessibility checks for loading surfaces.
  - Acceptance: page and startup loaders expose `role="status"` or an equivalent live/busy semantic through the shared primitive.
  - Acceptance: skeleton-only sections do not trap focus or announce decorative placeholder text.
  - Acceptance: reduced-motion mode disables or simplifies loading animation.
  - Evidence 2026-07-27: the live-region guard now asserts against the primitive that actually emits the semantics. `libraries/platform/app-shell/src/components/workspace-loading-card.tsx:64,77-83` sets `liveRegionMode = "polite"`, `role: "status"`, `"aria-live": liveRegionMode`, `"aria-atomic": true`, and `"aria-busy": busy || undefined` on the loading region, and `CrmPageLoadingState` renders through it via `WorkspaceRouteLoadingState`. The previous assertion looked for a CRM-local `aria-live="polite"` string that never existed, so it guarded nothing. `CrmPageKit.tsx` keeps its own `role="status"` / `aria-busy="true"` assertions for the skeleton path (`crm-ux-hardening.test.ts` skeleton block), and the reduced-motion assertions in `gates every CRM motion site on prefers-reduced-motion` were left untouched.

- [x] Add deferred-route loading rules.
  - Acceptance: deferred or unavailable routes render `CrmLiveDataUnavailableRoute`, rollout unavailable, or production-scope unavailable states instead of indefinite loading placeholders.
  - Acceptance: route availability status is traceable to `crm-entity-registry.ts` or `crm-production-scope.ts`.

## Verification Gates

- [x] Run CRM readiness tests.
  - Command: `bun run --cwd apps/crm-app test:readiness`
  - Evidence 2026-06-07: passed `62` tests with `0` failures after the loading changes.

- [x] Run CRM typecheck.
  - Command: `bun run --cwd apps/crm-app check-types`
  - Evidence 2026-06-07: initially passed after app-local path fixes for `lucide-react`, `recharts`, and `motion/react`. Later reruns became invalid after `bun install --cwd ...`/root relink attempts left root `node_modules/.bun` missing and produced `ENOENT: failed to symlink dependencies` for hundreds of packages. Gate remains open until dependencies are restored and this command passes again.
  - Evidence 2026-07-27: the type gate now passes. `node_modules/.bun` holds `1535` package dirs and `apps/crm-app/src/app/node_modules/.bin/` links `next`, `tsc`, `tsserver`, `drizzle-kit`. `bun run --cwd apps/crm-app check-types` (which delegates to `tsc --noEmit` in `apps/crm-app/src/app`) exits `0` with no diagnostics. Independently confirmed by the launch-readiness gate's `crm-types` step in the same session (`ok: true`, `status: 0`, `558s`). Note: one earlier invocation emitted three transient `TS6053 File ... not found` errors for `src/features/documents/pages/document-editor.tsx`, `.../templates.tsx`, and `src/features/offers/pages/OfferDetailPage.tsx`; all three files exist on disk and the immediate rerun was clean, so treat that as concurrent-write flake on the WSL bind mount, not a type error. This evidence covers the **type** gate only — see the dependency-graph note under Closeout Criteria for the resolution gap that still breaks the runtime/test gates.
  - Evidence 2026-07-27 (independent verification, separate session, quiet tree): re-ran `bun run --cwd apps/crm-app check-types` from the repo root with no concurrent edits in flight — `$ bun run --cwd src/app check-types` -> `$ tsc --noEmit`, **`EXIT=0` with completely empty output**, and **no `TS6053` reproduced**, which corroborates the earlier three-file `TS6053` as a concurrent-write artifact rather than a stale `include` entry. Gate scope confirmed non-vacuous: `apps/crm-app/src/app/tsconfig.json` includes `../**/*.ts` / `../**/*.tsx`, and `tsc --noEmit --listFilesOnly` from `apps/crm-app/src/app` emits **538** files under `apps/crm-app/src/features/**` or `apps/crm-app/crm_components/**`, so the CRM loading sources actually under review are typechecked (`crm_components/**` is pulled in transitively by imports, not by `include`). The `Command:` line was corrected this session from `apps/crm-tool` to `apps/crm-app` because the app was renamed — verified factual, not a redefined gate: `ls apps/crm-tool` returns `No such file or directory` while `apps/crm-app/package.json:30` defines `check-types`. Scope note: this closes the **type** gate only; the launch-readiness, backend/browser, and dependency-resolution gates below remain open on their own bullets.

- [ ] Run CRM launch readiness without broad unrelated checks if the tree is dirty.
  - Command: `bun scripts/quality/check-crm-launch-readiness.mjs --skip-build --json`
  - Evidence 2026-06-07: focused `bun test apps/crm-tool/src/app/crm-route-manifest.test.ts apps/crm-tool/src/app/crm-ux-hardening.test.ts` passed `11` tests / `246` expects after the dependency refresh restored `lucide-react` icons. The combined launch gate remains open because app-local type gates are now blocked by the broken dependency graph described above.
  - Fix 2026-07-27: the gate script itself was unrunnable after the app rename — `scripts/quality/check-crm-launch-readiness.mjs:10` still resolved `crmDir` to `apps/crm-tool`, so every invocation exited `1` with `CRM app directory not found: .../apps/crm-tool` before running a single step. Repointed to `apps/crm-app` (its sibling `appShellDir` was already on `apps/app-shell-app`). All six source files the static contract step reads (`src/features/crm-core/{api.ts,current-user.tsx,config.ts}`, `src/app/{crm-route-manifest.ts,routes.ts,crm-rollout.ts}`) resolve under the new root.
  - Evidence 2026-07-27: with the path fixed the gate now executes end to end (`ok: false` overall) and reports per-step results instead of aborting. Steps: `crm-types` **pass**; `source-contracts` **fail** on two non-loading contracts (raw `fetch()` at `apps/crm-app/src/features/crm-documents/attachments.ts:125`, and the `crm-current-user` Next lab-seed config helper); `crm-readiness-tests` **fail** (`36 pass / 14 fail / 9 errors` across 15 files); `app-shell-types` **fail** with errors sourced from `apps/app-shell-app/src/sandbox/**`. Gate stays open: none of the three remaining failures belong to the loading experience, and two of them (`app-shell-types` sandbox errors, enrichment source contracts) are owned by other lanes.

- [ ] Run authenticated backend/data proof before marking the loading experience production-ready.
  - Required evidence: backend healthy, `/backend/session/check`, `/backend/crm`, non-zero CRM row counts, and authenticated CRM read/write smoke.
  - Preferred gate: `bun run quality:crm-e2e`
  - Evidence 2026-06-07: escalated `bun run quality:crm-e2e` passed. It proved backend/profile/session expected statuses, CRM service smoke, Docker CRM row counts (`crm_contacts=3641`, `crm_companies=12203`, `crm_properties=761`, `crm_locations=26677`, plus non-zero offers/documents/supporting tables), authenticated login/session `/backend/crm` read (`contacts=3`, `companies=3`, `properties=2`, `offers=2`), and authenticated create/read/delete contact smoke.

- [ ] Capture browser screenshots or traces for representative states.
  - Required desktop states: startup loading, slow/stalled startup, dashboard initial load, dashboard populated, contacts initial load, pipeline initial load, refresh with stale data, backend error, empty backend data.
  - Required mobile states: dashboard initial load, contacts initial load, one detail route, backend error.
  - Required viewport proof: 320px, 375px, 430px, 1280px, and 1440px.
  - Evidence 2026-06-07: repeatable Playwright screenshot attachment coverage was added to `apps/app-shell-next/platform-ops/scripts/e2e/crm-launch.spec.ts`, but the run is blocked by local dependency/linker state. Attempted commands:
    - `node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts` in sandbox failed because local sockets are blocked.
    - Escalated rerun waited on stale `127.0.0.1:3000`; `curl --max-time 4 http://127.0.0.1:3000/crm?lab=true&dataSource=backend` timed out with 0 bytes.
    - `env APP_SHELL_BIND_HOST=127.0.0.1 APP_SHELL_PORT=3010 bun run --cwd apps/app-shell-next/src/app dev:raw` failed because `dev.mjs` looked for missing `apps/app-shell-next/node_modules/.bin/next`.
    - Direct Next startup failed because app-local `next` symlinks pointed into a missing root `.bun` store.
  - Evidence 2026-07-27 (spec inventory, run still not executed): the spec is now at `apps/app-shell-app/platform-ops/scripts/e2e/crm-launch.spec.ts`, byte-identical (`md5 f070789e17e3550140a5bc3f106dd20a`) to `scripts/e2e/crm-launch.spec.ts`, which is a symlink to `services/App-Shell/platform-ops/scripts/e2e` — so the `testDir: "../e2e"` in `playwright.crm-loading.config.ts` does load the same spec that carries the attachments. Confirmed attachment coverage in that spec: `contacts-loading-1280` / `contacts-loading-375` (`setViewportSize` loop), `contacts-populated-after-loading`, `dashboard-populated-{320,430,1440}`, `contact-detail-mobile`, `contacts-empty-mobile`, `pipeline-backend-error-mobile`. That set covers all five required viewports (320/375/430/1280/1440). Not yet captured by any spec: `slow/stalled startup` and `refresh with stale data` desktop states. The run itself is still blocked — see the Closeout blocker note below for the current cause and port state.

- [ ] Confirm layout stability.
  - Acceptance: no obvious overlap or jump between loading and loaded states on dashboard, contacts, companies, pipeline, offers, and one detail route.
  - Acceptance: text remains within parent UI elements in loading, empty, error, and populated states.
  - Evidence 2026-06-07: source-level skeleton dimensions are implemented and Playwright overflow checks were added, but browser execution is blocked until dependencies are restored.

## Closeout Criteria

- [x] All P0 fixes are implemented.
- [ ] Dependency graph is restored enough to rerun type, launch, and browser gates.
  - Evidence 2026-07-27: **partially** restored — enough for type gates, not enough for the test/runtime gates, so this stays open. Restored: root `node_modules/.bun` holds `1535` package dirs and `apps/crm-app/src/app/node_modules` resolves `next`, `tsc`, `react`, `@tanstack/react-query`, `lucide-react`, `recharts`, and `motion`; `bun run --cwd apps/crm-app check-types` exits `0`. Remaining gap: `apps/crm-app/src/app/node_modules` is the *only* install root in the app, so Node/Bun resolution from files outside `src/app/**` never reaches it. Reproduced twice — `bun test src/app/crm-route-manifest.test.ts` fails with `Cannot find module 'react/jsx-dev-runtime' from apps/crm-app/crm_components/CrmLiveDataUnavailableRoute.tsx`, and the launch-readiness `crm-readiness-tests` step fails with `Cannot find module '@tanstack/react-query' from apps/crm-app/src/features/crm-core/api.ts` and `.../src/features/people/hooks/useCrmEnrichmentMutations.ts`. Next action: fix this at the workspace/install layer (declare `apps/crm-app` itself as the dependency root, or hoist the shared runtime deps) — do **not** hand-create `apps/crm-app/node_modules` as a symlink, because `node_modules` is gitignored and a local-only link would silently change resolution for every other worktree consumer.
- [ ] All verification gates above have dated evidence in this checklist or the production launch checklist.
- [x] `.agents/knowledge-base/Scrolls/apps/CRMscrolls/checklists/ui-ux/p0-need-to-have-checklist.md` is updated to mark or link the completed loading items.
- [x] Any still-open browser/runtime blocker is recorded with exact command, URL, timestamp, process/port state, and next action.
  - Evidence 2026-06-07: current blocker is dependency/linker state after install attempts: root `node_modules/.bun` is missing, `bun install` fails with `ENOENT: failed to symlink dependencies`, Next symlinks are broken, and browser/type/launch gates cannot be trusted until the dependency graph is restored. Next action: restore dependencies from a clean install/cache or known-good `node_modules`, then rerun `bun run --cwd apps/crm-tool check-types`, `bun run --cwd apps/app-shell-next/src/app check-types`, `bun scripts/quality/check-crm-launch-readiness.mjs --skip-build --json`, and `node_modules/.bin/playwright test -c scripts/testing/playwright.crm.config.ts`.
  - Evidence 2026-07-27 (supersedes the 2026-06-07 blocker): the missing-`.bun`-store blocker is gone. The current browser blocker is different and is recorded in `.agents/Scrolls/checklists/LOADING_EXPERIENCE_IMPROVEMENT_CHECKLIST_2026-07-17.md:315` — the isolated exact-checkout CRM runtime on `127.0.0.1:3302` (started by `scripts/testing/playwright.crm-loading.config.ts`, `reuseExistingServer: false`, 15-minute compile budget) does compile and render the startup loader, but `escalates a stalled route to a recovery action` fails because no `/backend/crm` browser request reaches the deterministic route control in `scripts/e2e/loading-test-control.ts`. Port state at 2026-07-27 16:30 EDT: `127.0.0.1:3000-3007`, `:3011`, `:8080`, `:8082`, `:8090` are all listening (a `next-server` owns `:3004`); `curl http://localhost:8080/backend/session/check` returns `401` (backend alive, unauthenticated), `curl http://localhost:3000/` returns `404`. Per `playwright.crm-loading.config.ts:4-7`, port `3002` may be a Docker/production-preview CRM and must never be reused as exact-checkout proof. Exact commands still to run: `node_modules/.bin/playwright test -c scripts/testing/playwright.crm-loading.config.ts` (browsers are installed: `~/.cache/ms-playwright/chromium-1232`, `node_modules/.bin/playwright` present) and `bun scripts/quality/check-crm-end-to-end.mjs` (the real target of the `quality:crm-e2e` alias, `scripts/root-command-aliases.json:900`). Next action: make `/backend/crm` reachable from the 3302 runtime's browser context before re-attempting the screenshot capture.
