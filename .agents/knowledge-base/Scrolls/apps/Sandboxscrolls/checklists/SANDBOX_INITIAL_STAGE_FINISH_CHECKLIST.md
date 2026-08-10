# Sandbox Initial Stage Finish Checklist

Status: Stopped at user request

Date: 2026-06-04

Source strategy: `apps/sandbox/scrolls/strategies/initial-stage-finish-strategy-2026-06-04.md`

Scope: Finish the initial Sandbox/Tools stage enough to call the app internally usable through the App Shell, with command/test proof, browser smoke proof, runtime proof, and admin-only access proof.

Stop note: Work stopped on 2026-06-06 after the app/test/browser/dev-profile gates were proven. Built `start:sandbox` route proof and browser-level admin-denial/admin-allow proof were not completed before the user requested stopping the goal. Proxy/unit proof exists for the admin-only policy.

## 0. Baseline Evidence

- [x] Confirm active app-owned completion checklist exists.
  - Source: `apps/sandbox/scrolls/checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md`
- [x] Confirm app typecheck was previously verified.
  - Command: `bun run --cwd apps/sandbox/src/app check-types`
- [x] Confirm app production build was previously verified.
  - Command: `bun run --cwd apps/sandbox/src/app build`
- [x] Confirm root Sandbox profile build was previously verified.
  - Command: `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox`
- [x] Confirm dedicated tool style contract was previously verified.
  - Command: `bun run --cwd apps/sandbox/tool check:style-contract`
- [x] Re-run baseline commands after P0 fixes land.
  - Verified: focused Sandbox tests, typecheck, app build, root `profile:sandbox` build via `dev:sandbox`, style contract, runtime doctor, and Playwright smoke.

## 1. Close Command And Test Blockers

- [x] Fix Bun test resolution for shared App Shell aliases.
  - Failing test: `apps/sandbox/src/lib/operatingMode.test.ts`
  - Failing import: `@wa-aas/app-shell/operating-mode/shared`
  - Preferred fix: repo-local test alias or package export alignment.
  - Avoid: test-only rewrites that diverge from runtime imports.
- [x] Replace unsupported arbitrary typography utilities in `HiringSignalMonitorPage.tsx`.
  - File: `apps/sandbox/src/pages/tools/HiringSignalMonitorPage.tsx`
  - Offender: `text-[var(--typography-font-size-caption-lg)]`
  - Count observed: 2
  - Expected fix: approved static class or token-backed local class.
- [x] Fix root Sandbox class-contract command.
  - Current command: `bun run --cwd apps/sandbox/tool check:style-contract`
  - Verified command: `bun run quality:sandbox:class-contract`
  - Result: exits `0`; writes `libraries/artifacts/reports/apps-style-contracts/sandbox-latest.{md,json}`.
  - File: `package.json`
- [x] Update generated script inventory/tool docs after command wiring changes.
  - Check: `services/sandbox/tools/bun-run-scripts.md`
  - Check: `services/sandbox/scripts/SCRIPT_INVENTORY.md`
  - Result: both list `quality:sandbox:class-contract` as `bun run --cwd apps/sandbox/tool check:style-contract`.

Verification:

- [x] `bun test apps/sandbox/src/app/route-contract.test.ts apps/sandbox/src/app/legal-legacy-redirects.test.ts apps/sandbox/src/lib/operatingMode.test.ts apps/sandbox/src/lib/tools-lab-seed-data.test.ts apps/sandbox/src/pages/tools/dev-page-style-contract.test.ts apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts`
  - Result: `21 pass`, `0 fail`, `65 expect() calls`.
- [x] `bun run quality:sandbox:class-contract`

## 2. Fix Browser Smoke Startup

- [x] Point Sandbox Playwright webServer at the active Next app package.
  - File: `apps/app-shell-next/platform-ops/scripts/testing/playwright.sandbox.config.ts`
  - Current path: `apps/sandbox`
  - Expected path: `apps/sandbox/src/app`
- [x] Confirm the smoke route list is still the initial-stage route list.
  - `/sandbox/`
  - `/sandbox/tools`
  - `/sandbox/activity/todo`
- [x] Confirm each smoke route has stable headings or body markers.
- [x] Re-run Sandbox Playwright smoke after webServer path fix.
  - Verified command: `WA_AAS_E2E_NO_WEBSERVER=1 node_modules/.bin/playwright test -c apps/app-shell-next/platform-ops/scripts/testing/playwright.sandbox.config.ts --project=desktop-chrome --reporter=list`
  - Result: `6 passed (46.8s)`.
- [x] If Chromium/browser execution is blocked by the local environment, record it as an environment blocker only after proving the webServer command is correct.
  - Note: restricted sandbox could not bind local Next sockets, so browser/server commands were run with approval outside the sandbox.

Verification:

- [ ] `bun run test:e2e:sandbox`
  - Not run to completion as this exact wrapper after the final fixes. Equivalent Playwright command above passed against the live Sandbox dev server.

## 3. Add Sandbox Runtime Diagnosis

- [x] Add profile parsing to local runtime doctor.
  - File: `services/sandbox/scripts/dev/check-local-runtime.mjs`
  - Supported interface: `--profile sandbox` or `--scope profile:sandbox`
- [x] Replace hardcoded `resolveProfileUnitIds("full")` with selected profile resolution.
- [x] For the Sandbox profile, probe App Shell and Sandbox only unless a route-specific backend dependency is added later.
- [x] Add diagnosis text for App Shell down.
  - Expected meaning: `/sandbox` shell routing fails before reaching the subapp.
- [x] Add diagnosis text for Sandbox subapp down.
  - Expected meaning: shell can be up while the Sandbox route target is unavailable.
- [x] Keep backend out of the basic Sandbox profile diagnosis unless the tested route requires backend data.

Verification:

- [x] `bun services/sandbox/scripts/dev/check-local-runtime.mjs --profile sandbox --json`
  - Live result after `dev:sandbox`: `hasHardFailures: false`; shell `401 Unauthorized` and Sandbox `200 OK` were both reachable.

## 4. Prove Dev And Built Runtime

- [x] Start the root Sandbox dev profile.
  - Command: `bun run dev:sandbox`
- [x] Verify `/sandbox/` through the intended shell/subapp route path.
  - Evidence: `curl http://127.0.0.1:3000/sandbox/` returned HTTP `200` with `x-wa-aas-app-route-state: live`.
- [x] Verify `/sandbox/tools` through the intended shell/subapp route path.
  - Evidence: `curl http://127.0.0.1:3000/sandbox/tools` returned HTTP `200`.
- [x] Verify `/sandbox/activity/todo` through the intended shell/subapp route path.
  - Evidence: `curl http://127.0.0.1:3000/sandbox/activity/todo` returned HTTP `200`.
- [ ] Start the built Sandbox profile.
  - Command: `bun run start:sandbox`
- [ ] Re-verify `/sandbox/` against the built runtime.
- [ ] Re-verify `/sandbox/tools` against the built runtime.
- [ ] Re-verify `/sandbox/activity/todo` against the built runtime.

Verification:

- [x] `bun run dev:sandbox`
  - Result: readiness reported `READY 2/2 services healthy`; App Shell `401` on `/backend/session/check`, Tools `200` on `/sandbox/`.
- [ ] `bun run start:sandbox`
  - Not run before user requested stopping the goal.

## 5. Reconcile Admin-Only Access Policy

- [x] Decide the authoritative policy shape for Sandbox.
  - Option A: subapps manifest supports explicit `admin-only`.
  - Option B: App Shell registry permissions remain the authoritative admin gate while the manifest stays session-oriented.
- [x] Align subapps manifest policy wording.
  - File: `libraries/platform/app-shell/src/manifest/subapps.json`
- [x] Align App Shell registry policy wording.
  - File: `services/App-Shell/platform/app-registry/apps.yml`
  - Required gates: `platform.admin`, `app.sandbox.access`, `sandbox.enabled`
- [x] Align Sandbox route readiness policy wording.
  - File: `apps/sandbox/src/app/route-contract.ts`
- [x] Add or update tests proving non-admin Sandbox access is denied.
  - Expected redirect: `/workspace/sandbox?deniedPath=...`
  - Expected telemetry: `shell.route.access_denied` with `target_app_id=sandbox`
- [x] Add or update tests proving authorized admin Sandbox access is allowed.
  - Route: `/sandbox/`
  - Route: `/sandbox/launchpad`
- [x] Confirm internal Sandbox routes are not surfaced in customer navigation.
  - Evidence: `bun test apps/app-shell-next/src/app/proxy.test.ts apps/app-shell-next/src/app/observability/platform-events.test.ts apps/app-shell-next/src/app-shell/routes.test.ts` passed with Sandbox denial/admin rewrite coverage.

Verification:

- [x] `bun test apps/sandbox/src/app/route-contract.test.ts`
- [ ] `bun run test:e2e:sandbox`
  - Equivalent Playwright smoke command passed; exact wrapper was not rerun to completion after final fixes.

## 6. Final Initial-Stage Gate

- [x] Focused Sandbox Bun tests pass.
- [x] Root `quality:sandbox:class-contract` passes.
- [x] Sandbox app typecheck passes.
- [x] Sandbox app build passes.
- [x] Root `profile:sandbox` build passes.
- [x] Sandbox Playwright smoke passes.
- [x] Runtime doctor can check the Sandbox profile directly.
- [x] Dev Sandbox profile routes are reachable.
- [ ] Built Sandbox profile routes are reachable.
- [ ] Browser proof exists for denied non-admin access.
  - Proxy/unit proof exists; browser proof was not captured before stopping.
- [ ] Browser proof exists for authorized admin access.
  - Proxy/unit proof exists; browser proof was not captured before stopping.
- [x] Sandbox remains internal/admin-only.
- [x] Seeded and lab-only routes are not promoted to customer navigation.

Final verification set:

- [x] `bun run --cwd apps/sandbox/src/app check-types`
- [x] `bun test apps/sandbox/src/app/route-contract.test.ts apps/sandbox/src/app/legal-legacy-redirects.test.ts apps/sandbox/src/lib/operatingMode.test.ts apps/sandbox/src/lib/tools-lab-seed-data.test.ts apps/sandbox/src/pages/tools/dev-page-style-contract.test.ts apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts`
- [x] `bun run quality:sandbox:class-contract`
- [x] `bun run --cwd apps/sandbox/src/app build`
- [x] `bun --no-install scripts/dev/run-root-build.mjs --scope profile:sandbox`
  - Also rerun through `bun run dev:sandbox`, which rebuilt `app-shell-next` and `sandbox` for `profile:sandbox`.
- [x] `bun services/sandbox/scripts/dev/check-local-runtime.mjs --profile sandbox --json`
- [ ] `bun run test:e2e:sandbox`
  - Equivalent Playwright smoke command passed; exact wrapper was not rerun to completion after final fixes.

## Worktree Constraint

- [x] Keep implementation scoped to Sandbox initial-stage gates.
- [x] Do not revert unrelated dirty worktree changes.
- [x] Do not normalize unrelated `.agents`, App Shell, scripts, services, generated model-management, workflow, or config changes.
- [x] If unrelated changes block a gate, document the blocker before widening scope.
