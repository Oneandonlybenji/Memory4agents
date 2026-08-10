# CRM Page Ownership Review Checklist - 2026-07-16

Goal: review every route in the canonical CRM app and identify pages that should
remain CRM-owned, move to Creative, move to App Shell, redirect to another
canonical owner, or retire as duplicate/legacy surface.

- [x] Read repo, checklist, App Shell structure, and placement instructions.
- [x] Confirm the canonical CRM, Creative, and App Shell source owners.
- [x] Generate a fresh CRM route inventory from the current manifest and production scope.
  - Evidence: `bun apps/crm-app/scripts/check-crm-surface-inventory.mjs --check --output /tmp/crm-surface-inventory-2026-07-16.json` reported 144 manifest routes, 38 GA, 106 deferred, and 0 unlisted routes.
  - Correction: an independent comment-tolerant source parse found 145 unique routes and identified `contacts-v2` as missing from production/entity classification; the report records the helper defect.
- [x] Map Creative and App Shell destination capabilities and ownership rules.
  - Evidence: Creative already owns native Campaigns, Audiences, Brand Themes, Decks, Lead Magnets, marketing content, templates, email, assets, and reporting routes.
  - Evidence: App Shell owns profile/settings, company/team roles, shared integrations, launch/registry controls, and cross-workspace dashboards.
- [x] Classify every CRM route with a recommended disposition and rationale.
- [x] Write the durable CRM page ownership review under `.agents/reports/app-crm/`.
  - Artifact: `.agents/reports/app-crm/CRM_PAGE_OWNERSHIP_REVIEW_2026-07-16.md`
- [x] Verify every current CRM manifest route appears exactly once in the review.
  - Evidence: source-derived manifest count `145`; classification ledger count `145`; `145` unique; `0` missing; `0` extra; `0` duplicates.
- [x] Record source-only/runtime confidence and remaining decision gates.

## Ownership Move Execution

- [x] Add a testable canonical-owner redirect contract for exactly 29 Creative routes and 6 App Shell routes.
  - Evidence: `apps/crm-app/src/app/crm-canonical-owner-redirects.ts`.
- [x] Retarget the 29 Creative compatibility URLs to existing Creative destinations.
- [x] Retarget the 6 App Shell compatibility URLs to existing App Shell destinations.
- [x] Remove the 35 moved routes from CRM sidebar, mobile, and command-palette discovery.
  - Evidence: canonical-owner route ids are filtered from live and annotated CRM navigation; the Marketing workspace landing route now stays on CRM Agentic Outreach.
- [x] Reclassify moved routes outside the CRM GA surface and record canonical-owner governance.
  - Evidence: CRM production scope is now 36 routes; all 35 moved routes use `redirect-to-canonical-owner`.
- [x] Add focused redirect, navigation, production-scope, and governance tests.
  - Evidence: `6` focused tests passed with `417` assertions.
- [x] Run focused CRM tests, CRM type checks, shell quality, and repo-boundary verification.
  - Passed: focused ownership/governance tests, targeted Biome lint, production/smoke set alignment, `git diff --check`, and CRM surface inventory (`145` manifest, `36` GA, `109` deferred, `0` unlisted).
  - Blocked by existing repo state: CRM and App Shell type checks still fail on unrelated pre-existing contract/export, missing dependency, missing component, and sandbox errors; `quality:shell` reports existing Chat/Finance/Creative boundary violations; the component-boundary gate reports existing Creative/Projects UI import violations; the root `check:repo-structure` script alias is absent.

## Deferred Route Disposition Execution

- [x] Move Docker inventory UI/query ownership to Tech and mount `/tech/docker-inventory`.
- [x] Keep `/crm/ops/docker` as a hidden compatibility redirect to Tech.
- [x] Hide all 40 merge/retire aliases from CRM discovery.
- [x] Redirect all 40 aliases to their canonical CRM destinations.
- [x] Add compatibility-use telemetry and a 30-day/two-release removal threshold.
- [x] Build the 12-route production-readiness checklist.
- [x] Put all 14 uncertain routes on a 2026-08-13 prove-or-kill deadline.
- [ ] Remove compatibility routes after production telemetry proves the threshold.
  - Execution artifact: `.agents/Scrolls/checklists/crm-deferred-route-disposition-execution-2026-07-16.md`.
  - Source proof: exactly `40` merge-retire definitions and `40` manifest compatibility helpers.
  - Inventory proof: `145` manifest routes, `36` GA, `109` deferred, `0` unlisted.
  - Test proof: `24` focused CRM/Tech tests passed with `557` assertions; platform event catalog/taxonomy/generation added `16` passing tests with `65` assertions.
  - Type proof: Tech app and content-tracking type checks pass.
  - Known unrelated blocker: CRM app typecheck still fails on pre-existing CRM contract exports, missing Pipeline sheet imports, missing CRM search endpoint typing, and a missing mirrored workspace-ui module.

## Sidebar Route Loading

- [x] Keep Automations visible as a direct Marketing sidebar destination at `/crm/automations`.
  - Evidence: `automationsItem` remains a direct entry in the Marketing section and is not classified as a canonical-owner or merge-retire redirect.
- [x] Lock the sidebar item, CRM route constant, manifest loader, and ownership-filter behavior into focused regression coverage.
  - Evidence: focused workspace-frame integration test passed `6/6` with `36` assertions; CRM typecheck, targeted Biome lint, and scoped `git diff --check` passed.
- [x] Route every CRM sidebar link through the CRM Next adapter and preload its lazy page module on navigation intent.
  - Evidence: shared-frame CRM links preload on mouse enter, focus, and pointer down through `preloadCrmNextRoute`.
- [x] Reuse the same cached lazy-module promise when the route renders after a sidebar click.
  - Evidence: `loadCrmNextRoute` caches by route id, evicts failed imports for retry, and is used by `ClientRoot`.
- [x] Add focused coverage for route matching, cache reuse, and the shared sidebar-frame wiring.
  - Evidence: `crm-workspace-frame-integration.test.ts` covers shared-frame navigation intent wiring, single-load cache reuse, failed-preload eviction/retry, and the existing frame/content contract.
- [x] Run focused CRM tests and record exact runtime-proof blockers for this checkout.
  - Passed: `bun test apps/crm-app/src/app/crm-workspace-frame-integration.test.ts` (`5` pass, `0` fail, `28` assertions); `bun run --cwd apps/crm-app check-types`; targeted `biome lint`; scoped `git diff --check`; and `bun run quality:shell`.
  - Script drift: root aliases `shell:check-types` and `quality:boundaries` are absent.
  - Incomplete broad guard: `bun run check:repo-structure` produced no result after several minutes and was stopped.
  - Runtime blocker: the running `wa-aas-app-shell` container mounts `/mnt/a/Users/Benjamin/projects/WA-AAS_Sales_send`, not this checkout; `:3000/crm/` is auth-gated and `:3002/crm/` cannot be claimed as current-checkout browser proof.
