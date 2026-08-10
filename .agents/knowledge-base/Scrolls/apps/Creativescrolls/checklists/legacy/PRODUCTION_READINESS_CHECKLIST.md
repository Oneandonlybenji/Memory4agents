# Creative App Production Readiness Checklist

Last updated: 2026-05-25

This checklist tracks the remaining work to promote the Creative app, Creative packages, and Creative service workspaces from transitional/local-first readiness to production readiness.

## Current Status

- App module: `apps/creative-app` is `transitional` in `module-catalog.yml`.
- Service workspaces: `services/creative-app/design-pipeline` and `services/creative-app/media-management` are registered as verified service workspaces.
- Backend runtime owner: `/backend/creative` is served from `services/chat-app/chat-gateway`.
- Primary risk: the app has a defined GA route scope, but production promotion still depends on staging data validation, write-path verification, sandbox bridge retirement, and production profile promotion.

## Promotion Scope

- [x] Confirm whether `/creative/campaigns` remains preview or joins the GA route scope.
- [x] Keep production IA and command-palette results limited to `creativeReadyRoutes`.
- [x] Keep hidden/template subtype routes out of production IA until native subtype filtering exists.
- [x] Keep lab/sandbox-only routes hidden from production release profiles.
- [x] Update docs or ADR for Creative production route-scope decisions.

## App Runtime

- [ ] Validate all GA Creative routes against a deployed staging URL.
- [ ] Validate `/backend/creative` snapshot freshness against production-like Creative data.
- [x] Validate org/workspace scoping for Creative runtime reads through local contract guards.
- [ ] Validate mutation read-after-write behavior for campaigns, creatives, assets, audiences, and conversions.
- [x] Confirm production config disables offline/lab seed fallback.
- [x] Remove or fully isolate remaining sandbox route bridges before production promotion.
- [ ] Remove production dependence on `@sandbox/*` aliases once hidden bridge routes are retired.
- [x] Keep `apps/creative-app` out of optimized production profile until all promotion gates pass.

## Backend Runtime

- [x] Confirm all `/backend/creative` read endpoints require session auth.
- [x] Confirm all `/backend/creative` write endpoints require session auth.
- [x] Confirm write endpoints persist durable records.
- [x] Confirm write endpoints create audit records where required.
- [x] Confirm write endpoints publish `creative.state.updated`.
- [x] Confirm backend and frontend realtime invalidation use the same `creative.state.updated` channel contract.
- [ ] Confirm Ably realtime invalidation reaches the Creative app after writes in staging.
- [ ] Add or verify integration tests for campaign and creative write flows.
- [ ] Add or verify integration tests for asset upload and asset link flows.
- [ ] Add or verify integration tests for audience and conversion write flows.

## Packages And Contracts

- [x] Keep `@wa-aas/creative-contracts` as the source contract for Creative API shapes.
- [x] Replace hand-written app route duplicates with package route contracts where available.
- [x] Replace app-local write request DTOs with generated/shared DTOs when the Creative contract package exposes them.
- [x] Decide whether `@wa-aas/content-creative-assets` remains schema/content-only or needs runtime-backed entities.
- [x] Verify Creative package typechecks.
- [x] Verify Creative package tests.

## Creative Service Workspaces

- [x] Keep `design-pipeline` local-first/dry-run unless invoked through a backend-owned service-run adapter.
- [x] Keep `media-management` local-first/dry-run unless invoked through a backend-owned service-run adapter.
- [x] If service workspaces become user-facing, add backend-owned auth, audit, artifact persistence, and workflow status.
- [x] Verify `design-pipeline` smoke test.
- [x] Verify `media-management` smoke test.

## QA And Release Gates

- [x] Verify `apps/creative-app` typecheck.
- [x] Verify `apps/creative-app` test suite.
- [ ] Verify `services/chat-app/chat-gateway` backend compile/test gate.
- [ ] Add or verify Playwright smoke coverage for the Creative GA route set against staging.
- [ ] Promote Creative in `module-catalog.yml` only after staging, backend, and QA gates pass.
- [ ] Add Creative to the optimized production profile only after promotion approval.
- [x] Confirm no secrets are committed.

## Local Verification Log

| Date | Check | Result | Notes |
| --- | --- | --- | --- |
| 2026-05-25 | Initial checklist created | Pass | Checklist added under `services/creative-app`. |
| 2026-05-25 | Creative package typechecks | Pass | `bun run --cwd packages/libraries/contracts/creative check-types`; `bun run --cwd packages/libraries/content/creative-assets check-types`. |
| 2026-05-25 | Creative package tests | Pass | `bun test packages/libraries/contracts/creative/src packages/libraries/content/creative-assets/src` passed 4 tests. |
| 2026-05-25 | Creative service smoke tests | Pass | `media-management` passed in sandbox; `design-pipeline` passed after escalated local loopback permission. |
| 2026-05-25 | Creative app typecheck | Pass | `bun run --cwd apps/creative-app check-types`. |
| 2026-05-25 | Creative app tests | Pass | `bun run --cwd apps/creative-app test` passed 134 tests after adding backend runtime contract guards, shared write DTO coverage, and explicit 20s timeouts for source-scan guards. |
| 2026-05-25 | Backend compile gate | Blocked | `bun run --cwd services/chat-app/chat-gateway check-types` exited 143 during Gradle/Kotlin compilation. Needs a clean backend/CI rerun. |
| 2026-05-25 | Backend runtime contract guard | Pass | `bun test apps/creative-app/src/app/creative-api-contract.test.ts` passed 7 tests covering controller session gates, runtime read scoping, durable write/audit paths, state-update events, and realtime invalidation channel alignment. |
| 2026-05-25 | Creative write route contract reuse | Pass | `apps/creative-app` write client now derives write URLs from `CREATIVE_API_ENDPOINTS` and `CREATIVE_API_ROUTE_TEMPLATES`; focused contract test passed. |
| 2026-05-25 | Campaign route scope decision | Pass | `/creative/campaigns` remains preview for this wave; decision recorded in `apps/creative-app/PRODUCTION_SCOPE.md`. |
| 2026-05-25 | Runtime read scoping guard | Pass | Focused contract test covers session organization/workspace routing through `CreativeFrontendReadService` and `CreativeFrontendRepository`. |
| 2026-05-25 | Shared write DTOs | Pass | Creative write request/response DTOs moved to `@wa-aas/creative-contracts` and consumed by `apps/creative-app`. |
| 2026-05-25 | Creative assets content boundary | Pass | `@wa-aas/content-creative-assets` remains schema/content-only; ADR recorded under `services/creative-app`. |
| 2026-05-25 | Creative service workspace runtime boundary | Pass | `design-pipeline` and `media-management` docs both require backend-owned auth, audit, persistence, workflow status, and service-run routing before user-facing exposure. |
| 2026-05-25 | Sandbox bridge isolation | Pass | Sandbox bridge imports remain isolated by Creative route/sandbox dependency guards and hidden/deferred production routing. |
| 2026-05-25 | Secret hygiene spot check | Pass | Local diff for this pass was scanned for common secret/token/password/private-key patterns. |
| 2026-05-25 | Backend clean compile retry | Blocked | `./gradlew --no-daemon --console=plain --warning-mode=all --no-build-cache clean compileKotlin` stopped with `Gradle build daemon has been stopped`. |
| 2026-05-25 | Local Creative Playwright smoke | Blocked | `node_modules/.bin/playwright test --config services/App-Shell/platform-ops/scripts/testing/playwright.creative.config.ts` timed out waiting for the local Creative dev server. |

## Known Blockers

- Deployed staging route smoke has not been run in this local workspace.
- Production-like Creative runtime data validation requires staging or seeded backend data.
- `/creative/campaigns` is intentionally preview for this wave; later promotion requires production-like campaign route acceptance coverage.
- Backend Gradle/KSP compile gate failed locally with stale generated-class and daemon-stop failures; it still needs a clean CI or local verification pass.
- Local Playwright smoke coverage exists, but this sandbox timed out waiting for the Creative dev server; deployed staging smoke is still required.
