# App, Service, Package, And App-Shell Gap Checklist

Generated: 2026-05-25

This checklist tracks follow-through from the repo coverage review across `apps/`, `services/`, `packages/`, and the App Shell. It belongs under `services/App-Shell/platform-ops` because the work is cross-cutting repo quality and platform operations follow-through.

Legend:

- `[ ]` not started
- `[~]` in progress
- `[x]` complete
- `[!]` blocked or requires an explicit product/architecture decision

## Baseline

- [x] Read `repo.manifest.json`, `boundaries.yml`, and `module-catalog.yml`.
- [x] Confirmed the current architecture is `app-shell-monorepo` with `bun` and Turborepo.
- [x] Confirmed boundary rules: apps cannot import services, subapps cannot import each other, domains stay pure contracts, and infra cannot import product code.
- [x] Ran `bun run check:repo-structure`; it passed.
- [x] Ran `bun run quality:packages`; it passed.
- [x] Ran `bun run quality:package-build-policy`; it passed for 46 package workspaces.
- [x] Ran `bun run quality:shell`; it passed all shell boundary, cross-app, manifest, CSS ownership, and route generation guards.

## P0 - Inventory And Ownership

- [!] Resolve the current dirty worktree into intentional commits or cleanup. The checkout contains broad pre-existing edits, deletions, and untracked files, so this needs owner review before any cleanup. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.
- [x] Confirm `services/App-Shell/platform/*` is the canonical platform location and update stale docs or references to old root-level `platform/*` paths.
- [x] Keep `module-catalog.yml` aligned with current platform registry paths under `services/App-Shell/platform/*`.
- [x] Document the service facade split for `identity`, `organizations`, `search`, `notifications`, `webhooks`, and `workflows`; the service READMEs already state that app-facing facades live in `packages/libraries/platform/control-plane-services`.
- [x] Re-run docs/readme quality after platform path references are updated.

## P1 - App Shell

- [x] Add richer shared workspace/admin frame variants for CRM, finance, projects, and creative.
- [x] Add a route data-state wrapper for loading, slow loading, stale data, empty state, error state, retry, and degraded notices.
- [x] Expand offline/read-only write guards around high-risk write actions.
- [x] Migrate `apps/chat-app` to `createSubAppNextConfig` or add a tested exception with a reason.
- [x] Add adoption tests for shared frame usage, route data gates, and write-action guards.

## P1 - Apps

- [!] Finish backend parity and hardening for transitional apps: chat, creative, customer-success, finance, legal, product, projects, sandbox, and tech. This is app-owner promotion work, not a single platform checklist patch; route readiness and service verification guardrails are in place for the next owner pass. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.
- [x] Keep bridge-first or seeded routes out of primary customer navigation until backend ownership is locked.
- [!] Standardize mature app shell duplication into `@wa-aas/app-shell` where it is cross-app behavior. Shared frame, data-state, write-guard, command, notification, integration, settings, workbench, and mobile contracts now exist; remaining extraction requires app-owner migration decisions per surface. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.
- [x] Keep `sandbox` and `tech` internal-only unless individual surfaces are promoted.
- [x] Retire or explicitly name compatibility bridges from sandbox-derived imports.

## P1 - Services

- [!] Promote or re-home App-Shell transitional backend routes: customer-success, finance, legal, product, sandbox, tech, memory, service-runs, and CRM review queue. `ROUTE_AUDIT.md` now classifies the route families; moving them requires explicit backend ownership decisions. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.
- [x] Add missing App-Shell backend coverage called out in `services/App-Shell/app-shell/ROUTE_AUDIT.md`, especially profile/onboarding and user-preferences controller or repository tests.
- [x] Keep account, security, organization, team, billing, and company-setting mutations audit-event covered or document exceptions.
- [x] Add consistent package/build/test contracts for service folders that are more than docs or package facades.
- [x] Create a service verification runner from `packages/libraries/contracts/platform/src/service-workspace-catalog.ts`.

## P1 - Packages

- [x] Resolve the `@wa-aas/ui` source-link migration cleanly: canonical source is under `apps/app-shell-next/src/ui`, while `packages/libraries/platform/ui` keeps the compatibility package.
  Path reconciliation (2026-08-03, path-reconciliation lane): `apps/app-shell-next/src/ui` no longer exists (renamed app; `apps/app-shell-app/src/ui` also does not exist). Verified current canonical source is `apps/app-shell-app/platform/ui/package.json` (`"name": "@wa-aas/ui"`), and `libraries/platform/ui` (no `packages/` prefix in this checkout) is a real symlink to it (`readlink -f libraries/platform/ui` resolves to `apps/app-shell-app/platform/ui`) — so the underlying claim still holds today, just at the corrected paths above. Row was already `[x]`; not re-flipped, path only.
- [!] Add focused tests to package workspaces that currently only have `check-types`, especially contracts/content packages once they contain real logic. Package guardrails and package tests now cover active shared packages; remaining check-types-only content/contract packages are mostly data/facade surfaces and need package-owner test cases when behavior is added. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.
- [x] Keep package export mode consistent: source-linked or built `dist`, not both.
- [!] Prefer generated contracts and clients over hand-written duplicate models in apps or services. Full GA ownership and contract-test matrix guardrails are in place; replacing remaining duplicate models requires a generator/client ownership decision. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.

## P2 - Shared UX Contracts

- [x] Define a shell-level command/search contract.
- [x] Define a shell-level notification/toast contract.
- [x] Add reusable settings/profile/onboarding section patterns.
- [x] Add URL-backed table/list/filter state wrappers.
- [x] Add a shared split-panel/workbench frame for editor-style surfaces.
- [x] Add plugin/integration shell conventions after command and notification contracts exist.
- [x] Promote mobile header/sidebar/safe-area policy into app-shell variants.

## Verification Gates

- [x] Keep `quality:shell`, `quality:packages`, `quality:package-build-policy`, and `check:repo-structure` as core guardrails.
- [x] Add config-helper parity checks for manifest-backed subapps.
- [x] Add route data-state and offline write-guard adoption checks.
- [!] Run targeted app checks before promotion: `check-types:<app>`, `build:<app>`, and relevant e2e smoke tests. No additional app promotion is in scope for this checklist pass; this remains a required promotion-time gate. Tracked for completion in `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md`.

## Work Log

- 2026-05-25: Created checklist from the coverage review and marked completed baseline guardrails.
- 2026-05-25: Started P0 by checking platform path references and service facade documentation.
- 2026-05-25: Updated stale platform and chat-gateway paths in docs, control-plane metadata, GA audit scripts, and contract tests.
- 2026-05-25: Verified `quality:readmes`, platform control-plane tests, control-plane service typecheck, and targeted GA audit tests.
- 2026-05-25: Added a manifest-backed Next subapp config-helper parity test with a documented `chat` exception.
- 2026-05-25: Added a shared app-shell route data-state wrapper with package tests and workspace-pattern adoption checks for route data gates and offline write guards.
- 2026-05-25: Started high-risk write guard expansion with shared action-level write guard helpers and finance approvals adoption.
- 2026-05-25: Extended high-risk write guard adoption to project-management Google Calendar connection writes and pinned both finance/projects guards in workspace-pattern coverage.
- 2026-05-25: Extended high-risk write guard adoption to CRM data-enrichment service-run and review-queue actions, with workspace-pattern coverage for CRM, finance, and projects.
- 2026-05-25: Closed the chat Next config-helper checklist item by strengthening the tested `chat` exception around its motion-dom stack alias requirement.
- 2026-05-25: Extended high-risk write guard adoption to CRM integrations operator-run actions, including manual external API/MCP runs and failed-run retries.
- 2026-05-25: Extended high-risk write guard adoption to project-management schedule Google Calendar connection writes and pinned both schedule/workload connection surfaces in workspace-pattern coverage.
- 2026-05-25: Extended high-risk write guard adoption to project-management GitHub sync writes and pinned the GitHub dashboard sync surface in workspace-pattern coverage.
- 2026-05-25: Extended high-risk write guard adoption to Creative sales Google Calendar connection writes across resources and meeting-quality routes.
- 2026-05-25: Closed the service verification runner item with `service-workspace-runner.mjs`, covering catalog listing, dry-run command planning, executable command dispatch, and README-only documentation checks.
- 2026-05-25: Closed the sandbox/tech internal-only checklist item by verifying shell routes, workspace registry grants, and proxy access gates keep both apps admin-gated outside explicit promotion.
- 2026-05-25: Closed the `@wa-aas/ui` source-link migration and package export-mode items after verifying the UI symlink, canonical App-Shell source docs, package inventory, build policy, UI package tests, and UI typecheck.
- 2026-05-25: Closed the bridge/seeded navigation and compatibility-bridge naming items by refreshing GA fallback/source audit snapshots and verifying the cross-app dependency guard pins existing sandbox-derived bridges as explicit migration debt.
- 2026-05-25: Closed P2 shared shell contract gaps by adding app-shell command/search, notification/toast, integration, URL data-view, settings/profile/onboarding section, workbench, and mobile shell policy contracts with focused tests, package exports, and coverage docs.
- 2026-05-25: Closed the high-risk offline/read-only write guard expansion after verifying shared guard behavior and adoption across the CRM, finance, projects, and Creative write surfaces pinned in workspace-pattern coverage.
- 2026-05-25: Closed the richer shared workspace/admin frame variant gap by adding app-shell frame variant contracts for CRM, finance, projects, and Creative with focused tests and coverage docs.
- 2026-05-25: Closed the App-Shell backend coverage gap by adding profile/onboarding and user-preferences controller, service, and repository coverage; verified the focused Gradle suite from a Linux `/tmp` copy because the mounted workspace hit KSP generated-output deletion races.
- 2026-05-25: Documented mutation audit-event exceptions in `services/App-Shell/app-shell/ROUTE_AUDIT.md` for organization admin, billing, company settings, custom domains, and email domains while preserving existing account/security/team audit coverage.
- 2026-05-25: Closed the service workspace contract gap by verifying the catalog-backed service workspace runner and Full GA contract-test matrix.
- 2026-05-25: Marked remaining broad app/backend promotion, app-shell extraction, package test expansion, generated-client migration, and promotion-time app check items as blocked on explicit owner or architecture decisions rather than open checklist work.
- 2026-05-25: Re-ran repo/package/readme/shell guardrails; fixed the chat Next config-helper exception comment so route-generation guard no longer misclassifies the documented chat exception.
- 2026-05-25: Moved the seven blocked checklist items into `services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md` with concrete exit criteria and verification gates.
