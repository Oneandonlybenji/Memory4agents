# Sandbox App Completion Checklist

Status: Active

Scope: Sandbox/Tools workspace runtime in `apps/sandbox/src/app`, tool package support in `apps/sandbox/tool`, App Shell access routing, and the verification path required before Sandbox can be called working as intended.

Last checked: 2026-06-11

Current checkout refresh 2026-06-11: Sandbox remains an admin/ops experimental app, registry-enabled only for admin/ops use. This checklist has 30 open / 9 done rows. Historical typecheck/build/profile proof should be rerun after root `build --dry-run` drift is fixed; current root build all fails on `game` and `sandbox` filters before plan output. Current open work is standard-user denial, extraction/promotion criteria, stable tool candidate decisions, aggregate build target/exclusion policy, and keeping seeded/internal routes out of production-user claims.

## Current Verified State

- [x] Sandbox app typecheck passes.
  - Command: `bun run --cwd apps/sandbox/src/app check-types`

- [x] Sandbox app production build passes.
  - Command: `bun run --cwd apps/sandbox/src/app build`
  - Result: exits `0`; emits dynamic app routes for `/[[...path]]`, platform-events/user-preferences API routes, Resend proxy, and WCAG report API.

- [x] Sandbox profile root build passes.
  - Command: `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox`
  - Result: exits `0`; builds App Shell and Sandbox.
  - Last observed duration: about `7m 29s`.

- [x] Dedicated Sandbox tool style contract passes from the actual package.
  - Command: `bun run --cwd apps/sandbox/tool check:style-contract`
  - Result: `app style contract check passed for 1 app`.

- [x] Root Sandbox class-contract command points at the actual tool package and passes.
  - Command: `bun run quality:sandbox:class-contract`
  - Result: exits `0`; writes `libraries/artifacts/reports/apps-style-contracts/sandbox-latest.{md,json}` and reports `sandbox: 524 files, 234 tracked classes, 81 tracked tokens`.
  - Root script: `quality:sandbox:class-contract` runs `bun run --cwd apps/sandbox/tool check:style-contract`.
  - Generated script inventory/tool docs also list `bun run --cwd apps/sandbox/tool check:style-contract`.

## P0: Command And Test Blockers

- [ ] Resolve Sandbox aggregate root build drift.
  - Current failure: `bun run build -- --dry-run` reports `Scope all resolved to unknown workspace filter(s): game, sandbox`.
  - Decision needed: either make `sandbox` resolve to a valid build target in the all-scope planner or keep Sandbox out of aggregate build filters and prove it through a focused/internal profile.

- [ ] Fix Sandbox test resolution for shared App Shell aliases.
  - Failing test: `apps/sandbox/src/lib/operatingMode.test.ts`
  - Failing import: `@wa-aas/app-shell/operating-mode/shared`
  - Runtime source imports it from `apps/sandbox/src/lib/operatingMode.ts`.
  - Next aliases it in `apps/sandbox/src/app/next.config.ts`, but Bun test resolution does not currently honor that alias.
  - Expected result: focused Sandbox tests can import shared App Shell modules without module-not-found errors.

- [ ] Fix Sandbox micro-tool style-contract test offenders.
  - Failing test: `apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts`
  - Current offenders:
    - `apps/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx`: `text-[var(--typography-font-size-caption-lg)]`
    - `apps/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx`: second use of the same arbitrary typography utility
  - Expected result: replace these with approved static class/token patterns or adjust the test only if typography-token arbitrary utilities are intentionally allowed.

- [x] Fix stale root style-contract command wiring.
  - Current root script: `quality:sandbox:class-contract`
  - Current command: `bun run --cwd apps/sandbox/tool check:style-contract`
  - Verified command: `bun run quality:sandbox:class-contract`
  - Result: exits `0`.

- [x] Fix generated script inventory/tool docs after root style-contract command changes.
  - Verified docs:
    - `services/sandbox/tools/bun-run-scripts.md`
    - `services/sandbox/scripts/SCRIPT_INVENTORY.md`
  - Result: both list `quality:sandbox:class-contract` as `bun run --cwd apps/sandbox/tool check:style-contract`.

## P0: Browser Smoke Blockers

- [ ] Fix Sandbox Playwright webServer app path.
  - Failing config: `apps/app-shell-next/platform-ops/scripts/testing/playwright.sandbox.config.ts`
  - Current `sandboxAppDir`: `apps/sandbox`
  - Active Next app package: `apps/sandbox/src/app`
  - Observed failure: Playwright webServer falls back to the root `dev` script and fails with `Unknown argument: --host`.
  - Expected result: `bun run test:e2e:sandbox` starts the Sandbox app on its configured port and runs the smoke spec.

- [ ] Confirm the Sandbox smoke route list matches the actual runtime.
  - Existing spec: `apps/app-shell-next/platform-ops/scripts/e2e/sandbox-smoke.spec.ts`
  - Smoke routes currently include:
    - `/sandbox/`
    - `/sandbox/tools`
    - `/sandbox/activity/todo`
  - Expected result: each route has stable headings/markers and no startup failure text.

- [ ] Re-run Sandbox Playwright smoke in a browser-capable environment.
  - Command: `node_modules/.bin/playwright test -c scripts/testing/playwright.sandbox.config.ts --project=desktop-chrome --reporter=list`
  - Expected result: spec runs to completion after webServer path is fixed.
  - Note: if Chromium fails with environment sandbox restrictions, rerun using the local/escalated browser path before treating the app as broken.

## P1: Runtime Coverage Gaps

- [ ] Add Sandbox profile support to the local runtime doctor.
  - Current command: `bun services/sandbox/scripts/dev/check-local-runtime.mjs --json`
  - Current behavior: checks the `full` profile, not `profile:sandbox`.
  - Expected result: the doctor can check Sandbox-specific units such as App Shell and Sandbox on port `3069`.
  - Suggested interface: `--profile sandbox` or `--scope profile:sandbox`.

- [ ] Add a Sandbox-specific runtime diagnosis.
  - If App Shell is down, explain `/sandbox` shell routing failure.
  - If Sandbox is down, explain the subapp port failure.
  - Do not require backend for the basic Sandbox profile unless a tested route explicitly depends on backend data.

- [ ] Prove Sandbox starts from the root profile command.
  - Command: `bun run dev:sandbox`
  - Expected profile: App Shell + Sandbox only.
  - Verify `/sandbox/` is reachable through the intended shell/subapp route path.

- [ ] Prove built Sandbox starts from the root profile command.
  - Command: `bun run start:sandbox`
  - Expected result: built App Shell + built Sandbox serve the same smoke routes.

## P1: Access And Policy Gaps

- [ ] Reconcile Sandbox access policy wording across readiness docs, route contract, and manifest.
  - Readiness doc says Sandbox should be admin-only and gated by `app.sandbox.access` and `sandbox.enabled`.
  - Route contract marks Sandbox routes `authPolicy: "admin-only"`.
  - App Shell manifest currently advertises Sandbox as `authPolicy: "session-required"`.
  - Expected result: policy naming is consistent and tests prove the intended behavior.

- [ ] Add browser proof for denied non-admin Sandbox access.
  - Expected behavior from readiness doc: direct non-admin `/sandbox/*` access redirects to `/workspace/sandbox?deniedPath=...`.
  - Expected telemetry: `shell.route.access_denied` with `target_app_id=sandbox`.

- [ ] Add browser proof for authorized admin Sandbox access.
  - Verify `/sandbox/` and `/sandbox/launchpad` load for an authorized admin/session with the required feature flags or permissions.
  - Verify internal routes are not surfaced in customer navigation.

## P2: Data And UX Readiness

- [ ] Classify seeded/mock data by route family.
  - Current route contract marks non-preview Sandbox routes as `dataPolicy: "seeded"`.
  - Expected result: route families that are intentionally seeded stay internal; any route promoted beyond lab scope gets a backend/data contract.

- [ ] Audit direct browser storage usage on settings/tools surfaces.
  - Existing code uses `localStorage` and `sessionStorage` in several Sandbox pages.
  - Expected result: lab-only persistence is documented, and any sensitive/configuration values are kept out of browser storage.

- [ ] Replace hard navigation where router-native navigation is expected.
  - Search targets include `window.location.href`, `window.location.replace`, and `window.location.reload`.
  - Expected result: route transitions use app navigation helpers unless a hard reload is explicitly required.

- [ ] Keep lab-only tools out of primary customer recommendations.
  - Sandbox readiness says lab routes and tool mirrors must remain separated from customer production surfaces.
  - Expected result: shell navigation only exposes Sandbox to intended admin/internal profiles.

## Verification Commands

- [ ] `bun run --cwd apps/sandbox/src/app check-types`
- [ ] `bun test apps/sandbox/src/app/route-contract.test.ts apps/sandbox/src/app/legal-legacy-redirects.test.ts apps/sandbox/src/lib/operatingMode.test.ts apps/sandbox/src/lib/tools-lab-seed-data.test.ts apps/sandbox/src/pages/tools/dev-page-style-contract.test.ts apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts`
- [x] `bun run quality:sandbox:class-contract`
- [ ] `bun run --cwd apps/sandbox/src/app build`
- [ ] `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox`
- [ ] `bun run dev:sandbox`
- [ ] `bun run start:sandbox`
- [ ] `bun run test:e2e:sandbox`

## Done Criteria

- [ ] Sandbox focused tests pass without alias or style-contract failures.
- [x] Root `quality:sandbox:class-contract` points at the correct package and passes.
- [ ] Sandbox app build passes from the app package and the root `profile:sandbox` build.
- [ ] Playwright Sandbox smoke starts the correct app package and passes.
- [ ] Runtime doctor can check the Sandbox profile directly.
- [ ] Browser proof exists for both denied non-admin access and authorized admin access.
- [ ] Sandbox remains internal/admin-only unless a separate promotion checklist explicitly changes route policy.
