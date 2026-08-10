# Sandbox Initial Stage Finish Strategy

Status: Active

Date: 2026-06-04

Scope: Finish the initial Sandbox/Tools stage enough to call the app internally usable through the App Shell, with command/test proof, browser smoke proof, and admin-only access proof. This strategy extends the active completion checklist in `apps/sandbox/scrolls/checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md`.

## Current Evidence

- App-owned checklist is current and already marks app typecheck, app production build, root `profile:sandbox` build, and the dedicated tool style contract as previously verified.
- Focused Sandbox test run still fails on two P0 blockers:
  - `apps/sandbox/src/lib/operatingMode.test.ts` cannot resolve `@wa-aas/app-shell/operating-mode/shared` through Bun test resolution.
  - `apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts` reports two arbitrary typography utilities in `HiringSignalMonitorPage.tsx`.
- Root `bun run quality:sandbox:class-contract` still fails because it runs `bun run --cwd apps/sandbox check:style-contract`, while the actual script lives in `apps/sandbox/tool`.
- Playwright Sandbox config still points the webServer at `apps/sandbox`, but the active Next app package is `apps/sandbox/src/app`.
- Runtime doctor currently probes `resolveProfileUnitIds("full")`; it does not accept a Sandbox profile argument even though the dev stack profile map already includes `sandbox`.
- Access policy remains split: app registry gates Sandbox with `platform.admin`, `app.sandbox.access`, and `sandbox.enabled`, route readiness says `admin-only`, but the subapps manifest still says `session-required`.

## Finish Order

### 1. Close Command And Test Blockers

Goal: make the focused Sandbox test command and root class-contract command pass.

Tasks:

- Add Bun test resolution for the App Shell aliases used by Sandbox runtime code. Prefer a repo-local test alias mechanism or package export alignment over test-only import rewrites.
- Replace the two `text-[var(--typography-font-size-caption-lg)]` utilities in `HiringSignalMonitorPage.tsx` with an approved static class/token pattern.
- Change root `quality:sandbox:class-contract` to run `bun run --cwd apps/sandbox/tool check:style-contract`.
- Regenerate or patch the generated script inventory surfaces that currently advertise the stale root style-contract path.

Gate:

```bash
bun test apps/sandbox/src/app/route-contract.test.ts apps/sandbox/src/app/legal-legacy-redirects.test.ts apps/sandbox/src/lib/operatingMode.test.ts apps/sandbox/src/lib/tools-lab-seed-data.test.ts apps/sandbox/src/pages/tools/dev-page-style-contract.test.ts apps/sandbox/src/pages/tools/micro-tool-style-contract.test.ts
bun run quality:sandbox:class-contract
```

### 2. Fix Browser Smoke Startup

Goal: make `bun run test:e2e:sandbox` start the correct app and prove the smoke routes.

Tasks:

- Change `sandboxAppDir` in the Playwright Sandbox config from `apps/sandbox` to `apps/sandbox/src/app`.
- Keep the smoke route list tight: `/sandbox/`, `/sandbox/tools`, and `/sandbox/activity/todo` are enough for the initial internal stage.
- Re-run the Playwright command after the path fix. If Chromium is blocked by local sandbox/browser restrictions, record that as an environment blocker only after proving the webServer command is correct.

Gate:

```bash
bun run test:e2e:sandbox
```

### 3. Add Sandbox Runtime Diagnosis

Goal: let the local doctor answer "is the Sandbox profile up?" directly.

Tasks:

- Add `--profile <name>` or `--scope profile:<name>` parsing to `services/sandbox/scripts/dev/check-local-runtime.mjs`.
- Route the selected value into `resolveProfileUnitIds(profile)` instead of hardcoding `full`.
- For `sandbox`, probe only App Shell and Sandbox unless a route-specific backend dependency is added later.
- Add diagnosis text that distinguishes shell-down from Sandbox subapp-down.

Gate:

```bash
bun services/sandbox/scripts/dev/check-local-runtime.mjs --profile sandbox --json
```

### 4. Prove Dev And Built Runtime

Goal: prove the app is reachable through the intended root profile commands, not just package-local build commands.

Tasks:

- Start `bun run dev:sandbox`.
- Verify `/sandbox/`, `/sandbox/tools`, and `/sandbox/activity/todo` through the shell/subapp route path.
- Build and start `bun run start:sandbox`.
- Repeat the same smoke probes against the built runtime.

Gate:

```bash
bun run dev:sandbox
bun run start:sandbox
```

### 5. Reconcile Admin-Only Access Policy

Goal: make all policy surfaces say the same thing before promoting the initial stage.

Tasks:

- Decide whether the subapps manifest should support an explicit `admin-only` auth policy or whether App Shell registry permissions remain the authoritative admin gate.
- Align `libraries/platform/app-shell/src/manifest/subapps.json`, `services/App-Shell/platform/app-registry/apps.yml`, and `apps/sandbox/src/app/route-contract.ts`.
- Add browser proof that a non-admin session is denied and an authorized admin session can load `/sandbox/` and `/sandbox/launchpad`.
- Confirm Sandbox remains hidden from customer navigation.

Gate:

```bash
bun test apps/sandbox/src/app/route-contract.test.ts
bun run test:e2e:sandbox
```

## Initial Stage Done Criteria

- Focused Sandbox Bun tests pass.
- `bun run quality:sandbox:class-contract` passes from the root.
- Sandbox app build and root `profile:sandbox` build pass.
- Playwright Sandbox smoke starts `apps/sandbox/src/app` and passes.
- Runtime doctor can check the Sandbox profile directly.
- Dev and built Sandbox profile routes are reachable through the App Shell path.
- Access behavior is proven for denied non-admin and authorized admin sessions.
- Sandbox remains internal/admin-only; seeded/lab routes are not promoted to customer navigation.

## Worktree Constraint

The current checkout has broad unrelated changes across `.agents`, App Shell, scripts, services, generated model-management files, and workflow/config surfaces. Finish work should be scoped to the files needed for the Sandbox gates above, and should not clean, revert, or normalize unrelated changes.
