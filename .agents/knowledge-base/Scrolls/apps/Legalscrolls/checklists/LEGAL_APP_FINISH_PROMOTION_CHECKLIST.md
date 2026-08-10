# Legal App Finish Promotion Checklist

Last checked: 2026-06-06

Use this checklist to finish the Legal workspace promotion after the main app, contract, backend, data, and schema work has already been completed. Source checklist: `.agents/apps/Legalscrolls/checklists/legacy/COMPLETION_CHECKLIST.md`.

## Current State

- [x] Legal route ownership is decided: Legal owns review, compliance, IP, and matter state.
- [x] CRM remains the document artifact and signing execution owner for this promotion pass.
- [x] `/legal/documents/*` compatibility redirects remain aligned to CRM-owned document routes.
- [x] Legal production routes use authenticated backend data with production fallback disabled.
- [x] Local route, package, and shell contract checks were previously recorded as passing.

## Promotion Blockers

- [ ] Run deployed staging smoke for `/legal/*`.
  - Evidence needed: staging URL, authenticated session, route smoke result for `/legal`, `/legal/contracts`, `/legal/contracts/new`, `/legal/contracts/preview`, `/legal/compliance`, `/legal/intellectual-property`, and `/legal/litigation`.
  - Current note: legacy checklist records this as pending deployed staging URL/environment access.
  - Current note: 2026-06-06 checked deployed-e2e URL sources; `WA_AAS_E2E_BASE_URL`, `PUBLIC_APP_ORIGIN`, `PUBLIC_APP_HOST`, and `DEPLOY_CONFIG_FILE` are not set in this shell, and repo staging values found during search are placeholder examples rather than a usable deployed Legal target.
  - Runnable smoke (added 2026-06-08; harness restored 2026-06-09 after the app-shell-next→app-shell-app restructure dropped it): `bun run test:e2e:legal:staging` drives `services/App-Shell/platform-ops/scripts/e2e/legal-production-smoke.spec.ts` (reachable via the `scripts/e2e` symlink) using `services/App-Shell/platform-ops/scripts/testing/playwright.legal-staging.config.ts` (via `scripts/testing`). It is **skip-by-default** and requires a deployed target + session:
    ```bash
    LEGAL_PRODUCTION_SMOKE=1 \
    LEGAL_PRODUCTION_SMOKE_BASE_URL=https://<deployed-staging> \
    LEGAL_PRODUCTION_SMOKE_EMAIL=<user> LEGAL_PRODUCTION_SMOKE_PASSWORD=<pass> \
    bun run test:e2e:legal:staging
    ```
    Optional: `LEGAL_PRODUCTION_SMOKE_BACKEND_ORIGIN` (defaults to base URL), `LEGAL_PRODUCTION_SMOKE_2FA_CODE`, and `LEGAL_PRODUCTION_SMOKE_ALLOW_WRITES=1` (+ `LEGAL_PRODUCTION_SMOKE_CONTRACT_ID`) to exercise the contract-action POST (uses `save_draft` with a smoke marker so it does not seed junk).
    - The spec asserts `GET /backend/legal/status` returns `dataMode: "postgres-backed"`, `GET /backend/legal` returns real contracts, the unauthenticated redirect fires, `/legal` loads the Legal Operations dashboard, and every canonical route loads with no fallback/seed banner.
    - Still **unrun** against a deployed target: 2026-06-09 confirmed the restored harness compiles and skips cleanly (2 tests skipped, 0 errors) with no env set; a real deployed staging URL + session are still required to record passing evidence.
  - 2026-06-09 baseline repair (caused by the in-flight `cleanup/app-shell-structure` restructure): `apps/legal-app/src/app/legal-api-contract.test.ts` was repointed from the moved-away `services/App-Shell/app-shell/.../kotlin/chat/gateway/legal/*.kt` to the new `services/legal/legal-service/.../kotlin/chat/gateway/legal/*.kt` location; the 6 contract-drift tests and `LegalServiceTest` (`./gradlew :legal-service:test`, BUILD SUCCESSFUL 40s) now pass. The lone remaining `bun test` failure in `legal-component-coverage.test.tsx` (`@wa-aas/ui/card` unresolved) is a **repo-wide** dangling-workspace-symlink artifact from the `app-shell-next→app-shell-app` rename (root `node_modules/@wa-aas/*` still point at `apps/app-shell-next/...`), not a Legal-code issue — `check-types` passes. Repairing those links is a restructure-level step (guarded root install) outside Legal.
- [x] Re-run Legal backend test:
  - Command: `./gradlew :legal-service:test` (the Legal Kotlin moved to the `:legal-service` module at `services/legal/legal-service` during the restructure; the old `:app-shell` test target no longer owns it). A focused alias `--tests chat.gateway.legal.LegalServiceTest` also works.
  - Run from: `services/chat/chat-gateway`
  - Evidence: 2026-06-09 `./gradlew --no-daemon --no-build-cache :legal-service:test` BUILD SUCCESSFUL in 40s (previously 2026-06-06 via `:app-shell:test` in 51s, pre-restructure).
- [x] Verify Legal runtime rows in the local target environment.
  - Evidence: `030_legal_bootstrap_seed.sql` applied successfully; local Postgres row counts show one row each for `crm_documents` handoff record, `legal_contract_records`, `legal_contract_reviews`, `legal_clause_library`, `legal_obligations`, `legal_compliance_controls`, `legal_ip_assets`, and `legal_litigation_matters`.
  - Evidence: authenticated `GET /backend/legal/status` returned `200`, `dataMode:"postgres-backed"`, and owned Legal tables.
  - Evidence: authenticated `GET /backend/legal` returned non-empty contracts, compliance, intellectual property, litigation, contract reviews, clause library, and obligations collections.
- [x] Verify linked CRM document handoff flows in the target environment.
  - Evidence: Legal contract now includes `/legal/documents/:id -> /crm/documents/:id`; Legal route-contract tests pass for list and detail handoffs.
  - Evidence: App Shell proxy now resolves Legal document handoff redirects before Legal registry gating; `bun test proxy.test.ts` passed from `apps/app-shell-next/src/app` and proves `/legal/documents/00000000-0000-0000-0000-000000000112?from=legal` redirects to `/crm/documents/00000000-0000-0000-0000-000000000112?from=legal` without a session check.
  - Evidence: 2026-06-06 live App Shell HTTP probe on `127.0.0.1:3000` returned `307 Temporary Redirect`, cleared `wa_aas_app_route_state`, and set `Location: /crm/documents/00000000-0000-0000-0000-000000000112?from=legal` for `/legal/documents/00000000-0000-0000-0000-000000000112?from=legal`.

## Promotion Metadata

- [ ] Update `module-catalog.yml` after staging smoke and App-Shell Gradle verification pass.
  - Current state: `legal-app` remains `status: transitional`.
  - Current note: App-Shell Gradle verification and live CRM document handoff proof now pass; promotion metadata remains gated on deployed staging `/legal/*` smoke and a usable deployed base URL.
- [x] Resolve or remove stale `apps/migration-status.md` reference in the legacy checklist if that file no longer exists.
  - Evidence: legacy checklist now references `module-catalog.yml` only; `apps/migration-status.md` is absent in this checkout.
- [x] Decide whether `services/App-Shell/platform/app-registry/apps.yml` can enable Legal.
  - Current state: Legal registry entry has `enabled: false`.
  - Decision: keep disabled until deployed staging smoke and promotion metadata can be updated.
- [x] Decide whether `services/App-Shell/platform/app-registry/feature-flags.yml` can promote `legal.enabled`.
  - Current state: `legal.enabled` defaults to `false`.
  - Decision: keep default false until deployed staging smoke and promotion metadata can be updated.

## Promotion Diffs (Apply After Staging Smoke Passes)

> **Do not apply these now.** Flipping them promotes Legal before the deployed staging `/legal/*` smoke gate has passed. Apply all three in one commit only after the smoke evidence is recorded above. Anchors re-verified 2026-06-09: `launch/module-catalog.yml` `legal-app` block at line 80 (`status: transitional` at line 84), `apps.yml` legal `enabled: false` at line 96, `feature-flags.yml` `legal.enabled` `default: false` at line 30. Re-confirm with the surrounding context before editing.

1. **`launch/module-catalog.yml`** (the `- id: legal-app` block, ~line 84) — promote out of transitional:
   ```diff
   -    status: transitional
   +    status: ga
   ```
   Also update the adjacent `notes:` line so it no longer says Legal is "Excluded from optimized default build/start until promoted" (and reconsider whether it should stay out of the default build profile once GA).

2. **`services/App-Shell/platform/app-registry/apps.yml`** (the `- id: legal` entry, ~line 96) — enable the workspace tile:
   ```diff
   -    enabled: false
   +    enabled: true
   ```

3. **`services/App-Shell/platform/app-registry/feature-flags.yml`** (the `legal.enabled:` flag, ~line 30) — flip the default:
   ```diff
     legal.enabled:
   -    default: false
   +    default: true
   ```

### After flipping — re-verify before merge

- [ ] `bun test --cwd apps/legal-app/src/app` (registry contract test asserts structural keys only, so it should stay green; the pre-existing `sonner` install failure in `legal-component-coverage.test.tsx` is unrelated).
- [ ] `bun run check:repo-structure` — catches any repo-level catalog/structure test that asserts `status:` or flag defaults (only `apps/legal-app` was grepped during prep; a global assertion may exist).
- [ ] `bun run lint` / `bun run check-types` on the touched surfaces.
- [ ] Confirm Legal now appears in the default build/start profile if that was the intent (or keep `profile:legal` gating deliberately).

## Design-System QA Evidence

- [x] Review representative desktop and mobile Legal screens for visual parity after token migration.
  - Current note: 2026-06-04 local Legal dev server started on `http://localhost:3008` and Playwright screenshots were captured for desktop, mobile, forced-colors, and reduced-motion contexts, but they are not acceptable promotion evidence because the rendered pages showed stale or unauthorized data states instead of authenticated Legal backend data.
  - Current note: 2026-06-06 local Legal dev server on `http://localhost:3008` proxied authenticated `GET /backend/legal` successfully with `dataMode:"postgres-backed"` and the seeded `Platform MSA` row. Playwright screenshots at `/tmp/legal-contracts-desktop-auth.png` and `/tmp/legal-contracts-mobile-auth.png` waited for `Platform MSA`, but visual parity remains open because they show duplicated shell/navigation chrome, default-looking controls, and mobile horizontal clipping.
  - Evidence: 2026-06-06 targeted Legal CSS fallback restored workspace frame layout, styled controls, desktop metric grid, and mobile header behavior. Playwright screenshots `/tmp/legal-contracts-desktop-auth-v4.png` and `/tmp/legal-contracts-mobile-auth-v4.png` waited for `Platform MSA` and show authenticated backend data without duplicated chrome or mobile clipping.
- [x] Confirm Legal transitions and animations respect `prefers-reduced-motion`.
  - Evidence: `apps/legal-app/src/style/app.css` now includes a `prefers-reduced-motion: reduce` guard using `--motion-duration-instant`.
- [x] Confirm interactive and text-heavy Legal surfaces remain legible under `forced-colors: active`.
  - Evidence: `apps/legal-app/src/style/app.css` now includes a `forced-colors: active` guard for page, card, header, and theme toggle surfaces.
- [x] Run and record at least one affected Legal frontend build or type check after token migration work.
  - Evidence: `bun run --cwd apps/legal-app/src/app check-types` passed.

## Component Coverage

- [x] Confirm the checked component files still belong in the Legal app-owned component surface.
  - `apps/legal-app/legal_components/LegalPageFrame.tsx`
  - `apps/legal-app/legal_components/legal-toast.tsx`
  - `apps/legal-app/legal_components/loading.tsx`
  - Evidence: all three compose Legal-specific page/shell behavior around shared primitives.
- [x] Mark any Legal components that should migrate to `@wa-aas/ui` or another shared package.
  - Decision: no current migration target; keep the three wrappers app-owned.
- [x] Add or link Storybook, API, or a11y coverage for reusable Legal components.
  - Evidence: `apps/legal-app/src/app/legal-component-coverage.test.tsx` covers Legal page frame semantics, responsive metric wrappers, toaster configuration, and Legal loading fallback props.
  - Evidence: `bun run --cwd apps/legal-app/src/app test` passed 40 tests with 173 expectations on 2026-06-06.
- [x] Verify keyboard, responsive, forced-colors, and reduced-motion behavior for interactive Legal UI.
  - Previous note: 2026-06-04 local screenshot proof did not count because it loaded stale or unauthorized data instead of authenticated Legal backend data.
  - Previous note: 2026-06-06 authenticated desktop/mobile screenshots loaded backend data, but the first captures still showed duplicated chrome, default-looking controls, and mobile clipping.
  - Evidence: 2026-06-06 targeted Legal CSS fallback fixed duplicated chrome, control styling, desktop grid, and mobile clipping in authenticated desktop/mobile screenshots.
  - Evidence: 2026-06-06 temporary Chromium browser proof passed 2 tests against `http://127.0.0.1:3008/legal/contracts` with `/tmp/legal-app-storage-state.json`; desktop and mobile views loaded the authenticated `Platform MSA` backend row, had no page horizontal overflow, mobile keyboard focus landed on a visible element, and Playwright media emulation confirmed `forced-colors: active` plus `prefers-reduced-motion: reduce`.

## Documentation Cleanup

- [x] Normalize Legal document signing runbook references.
  - Existing runbook: `.agents/apps/Legalscrolls/runbooks/DOCUMENT_SIGNING_RUNBOOK.md`
  - Evidence: readiness and observability surfaces now point to the app-owned runbook path.
- [x] Keep `.agents/apps/Legalscrolls/readiness/PRODUCTION_READINESS.md` aligned with the final promotion state.
  - Evidence: readiness still keeps `/legal/*` promotion gated on deployed staging smoke and references the current runbook path.
- [x] Keep observability runbook pointers aligned with the app-owned runbook path.
  - Evidence: `services/App-Shell/platform/observability/full-ga-observability.ts` and `production-caching.ts` point to `.agents/apps/Legalscrolls/runbooks/DOCUMENT_SIGNING_RUNBOOK.md`.

## Done Criteria

- [ ] Deployed staging `/legal/*` smoke passes with authenticated backend data.
  - Current blocker: deployed staging URL/environment access is missing in this shell; no authenticated staging smoke can be run until a real target URL and session are available.
- [x] `LegalServiceTest` runs successfully or the remaining Gradle/KSP blocker is documented outside the Legal app as an environment/build-system blocker.
  - Evidence: 2026-06-06 focused Gradle run passed from `services/chat/chat-gateway`.
- [x] Legal registry, feature flag, and module catalog state match the promotion decision.
  - Decision: Legal remains disabled/transitional until deployed staging smoke passes and `module-catalog.yml` can be promoted from `status: transitional`.
- [x] Design-system and component QA evidence is recorded in the relevant checklists.
  - Evidence: reduced-motion, forced-colors, build/type, component ownership, migration decision, component API coverage, authenticated visual parity screenshots, CSS fallback fixes, and keyboard/responsive/forced-colors/reduced-motion browser proof are recorded in this checklist and the design-system component checklist.
- [x] Runbook paths are valid and no stale Legal signing runbook references remain.
