# Legal App Completion Checklist

This checklist tracks the remaining work to move the Legal workspace from `Pass 2 - Feature Migration` toward production hardening and eventual promotion. Keep Legal-owned work in `apps/legal-app`, `packages/libraries/contracts/legal`, and App-Shell backend legal endpoints under `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/legal`.

## Ownership And Boundaries

- [x] Decide final document execution ownership: keep document artifacts and signing in CRM, or move those workflows into Legal.
- [x] Keep `/legal/documents*` compatibility redirects aligned with CRM while CRM remains the execution owner.
- [x] Document any ownership change in `PRODUCTION_READINESS.md` and the operational runbook before changing routes.

## App Surface

- [x] Convert primary compliance, intellectual property, and litigation page records from local arrays to the backend legal overview model.
- [x] Replace supporting compliance framework/audit/report and litigation hearing/document/settlement mock tabs when backend contracts expose those records.
- [x] Remove production reliance on local seed data; keep seed data development-only.
- [x] Add route-level empty, loading, and backend-error states for every Legal route.
- [x] Keep fallback disabled for production routes unless a route-specific policy is documented.

## Contract Package

- [x] Add typed mutation action constants for legal contract actions.
- [x] Keep Legal API endpoints, route contracts, and platform events as the single frontend contract source.
- [x] Add drift protection for Legal TypeScript contracts and Kotlin models, or move to a generated contract source.
- [x] Cover representative read and write payloads in `packages/libraries/contracts/legal/src/index.test.ts`.

## Backend Service

- [x] Replace fixture-backed Legal service data with organization-scoped Postgres reads.
- [x] Implement overview repository queries for `legal_contract_records`, `legal_compliance_controls`, `legal_ip_assets`, and `legal_litigation_matters`.
- [x] Implement repository/query coverage for supporting `legal_contract_reviews`, `legal_clause_library`, and `legal_obligations` records.
- [x] Validate `POST /backend/legal/contracts/actions` requests and reject unsupported actions.
- [x] Make accepted contract actions perform durable state changes or explicit CRM handoff writes.
- [x] Include `POST /backend/legal/contracts/actions` in AppDomain Legal route metadata.

## Data And Schema

- [x] Resolve the empty app-local Drizzle schema: populate it only if Legal app owns local database access, otherwise document App-Shell as the persistence boundary.
- [x] Confirm the legal schema pack is applied after platform schema dependencies.
- [x] Add migration/seed import documentation for bootstrap Legal records.
- [x] Add query indexes if production read paths need filtering by organization, workspace, status, renewal date, review date, or deadline.

## Shell Promotion

- [x] Remove `legal-fixtures` and `seeded` maturity from the shell subapp manifest after real backend data is live.
- [ ] Run deployed staging smoke for `/legal/*`.
  - 2026-05-25: pending deployed staging URL/environment access; local route, package, and shell contract checks pass.
  - 2026-06-06: `WA_AAS_E2E_BASE_URL`, `PUBLIC_APP_ORIGIN`, `PUBLIC_APP_HOST`, and `DEPLOY_CONFIG_FILE` are not set in this shell; repo staging references found during search are placeholder examples, so deployed staging smoke remains blocked on a real target URL and authenticated session.
- [ ] Update `module-catalog.yml` when Legal moves out of transition.
  - 2026-06-04: `apps/migration-status.md` is absent in this checkout; keep module catalog promotion pending until deployed staging smoke and App-Shell Gradle verification pass.
  - 2026-06-06: App-Shell Gradle verification now passes; keep module catalog promotion pending until deployed staging smoke passes.
- [x] Keep app registry permissions, feature flag, navigation, and launch href aligned with the route contract.

## Verification

- [x] `bun run --cwd apps/legal-app test`
- [x] `bun run --cwd apps/legal-app check-types`
- [x] `bun run --cwd packages/libraries/contracts/legal check-types`
- [x] `bun test packages/libraries/contracts/legal/src`
- [x] `bun run --cwd packages/libraries/platform/app-shell check-types`
- [x] `bun test packages/libraries/platform/app-shell/src`
- [x] `bun test apps/app-shell-next/src/app-shell/routes.test.ts`
- [x] `bun run --cwd apps/app-shell-next check-types`
- [x] `git diff --check -- apps/legal-app packages/libraries/contracts/legal packages/libraries/platform/app-shell/src/manifest/subapps.json apps/app-shell-next/src/app/components/HomePageV2.tsx services/App-Shell/app-shell/src/main/kotlin/chat/gateway/legal services/App-Shell/app-shell/src/test/kotlin/chat/gateway/legal`
- [x] `./gradlew :app-shell:test --tests chat.gateway.legal.LegalServiceTest` from `services/chat-app/chat-gateway`
  - 2026-05-25: blocked before test execution by Gradle/KSP output tracking: `Changes are not tracked, unable determine incremental changes.`
  - 2026-05-25: retry reached main Kotlin compilation, then failed while packing `:app-shell:compileTestKotlin` cache output.
  - 2026-05-25: `--no-build-cache` retry failed in `:app-shell:kspKotlin` because a generated KSP class output was missing during output hashing.
  - 2026-05-25: retry failed in `:app-shell:kspKotlin` while packing generated KSP class output: `Could not get file mode`.
  - 2026-05-25: retry stopped before compile because the Gradle daemon received a stop command during `:app-shell:kspKotlin`.
  - 2026-05-25: clean cache-free retry failed during `:app-shell:clean` because KSP generated files were still being written.
  - 2026-05-25: `--no-daemon --no-build-cache --rerun-tasks` retry reached `:app-shell:compileKotlin`, then stopped before test execution with `Gradle build daemon has been stopped: stop command received`.
  - 2026-06-06: `./gradlew --no-daemon --no-build-cache :app-shell:test --tests chat.gateway.legal.LegalServiceTest` passed from `services/chat/chat-gateway`; build successful in 51s.
