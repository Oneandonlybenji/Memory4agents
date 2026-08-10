# Launchpad Core App Launch Checklist - 2026-07-01

Goal: make Chat, CRM, Projects, Finance, Creative, Customer Success, Product, Legal, Tech, and Game load from the App Shell launchpad with canonical registry routes and current checkout proof.

## Scope

- Apps: `chat`, `crm`, `projects`, `finance`, `creative`, `success`, `product`, `legal`, `tech`, `game`.
- Shell surfaces: launchpad registry cards, direct route proxy access, static launch gate, focused route tests.
- Non-goal: promoting all app data surfaces to GA.
- Security boundary: `tech` remains platform-admin gated; `sandbox` remains hidden from launchpad.

## Live Checklist

- [x] Confirm the launchpad/registry source of truth and current disabled or denied state.
  Evidence: `services/App-Shell/platform/app-registry/apps.yml`, `feature-flags.yml`, `apps/app-shell-app/src/lib/workspaceRegistry.ts`, `apps/app-shell-app/src/app/components/LaunchpadPage.tsx`, and `apps/app-shell-app/src/app/proxy.test.ts` show launchpad cards are driven by registry `effectiveEnabled`, permissions, and canonical direct app route hrefs.
- [x] Enable Customer Success, Product, Legal, and Game as launchable workspace apps without changing canonical route ids; keep Tech enabled but platform-admin gated.
  Evidence: `services/App-Shell/platform/app-registry/apps.yml` has `success`, `product`, `legal`, and `game` enabled as workspace apps with `/success?dataSource=backend`, `/product?dataSource=backend`, `/legal?dataSource=backend`, and `/game?dataSource=backend`; `tech` remains `category: ops` and requires `platform.admin` with `/tech?dataSource=backend`.
- [x] Extend baseline workspace app access so normal tenant users with an active workspace can open Customer Success, Product, Legal, and Game from launchpad.
  Evidence: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/access/AccessModels.kt` includes `app.success.access`, `app.product.access`, `app.legal.access`, and `app.game.access` in `baselineWorkspaceAppAccessPermissions`; `services/App-Shell/platform/app-registry/authorization-policy.json` includes those app access defaults.
- [x] Update launchpad ordering to use registry order for the widened app set.
  Evidence: `apps/app-shell-app/src/app/components/LaunchpadPage.tsx` now sorts by registry `navOrder` before fallback order; route-generation guard no longer reports a LaunchpadPage violation.
- [x] Update the launchpad dev profile so `profile:launchpad` starts the requested launchpad app set.
  Evidence: `scripts/dev/dev-stack-config.mjs` and `apps/app-shell-app/platform-ops/scripts/dev/dev-stack-config.mjs` resolve `profile:launchpad` to `shell`, `chat`, `crm`, `projects`, `success`, `finance`, `creative`, `product`, `legal`, `tech`, `game`, and `backend`; direct `bun -e` probes confirmed both root and mirrored profile/start-artifact outputs.
- [x] Update App Shell registry/proxy/readiness tests for the widened launch set and keep admin-only app denials intact.
  Evidence: `apps/app-shell-app/src/lib/workspaceRegistry.test.ts`, `apps/app-shell-app/src/app/proxy.test.ts`, `apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.mjs`, and `apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.test.mjs` now expect `chat`, `crm`, `success`, `finance`, `projects`, `creative`, `product`, `legal`, and `game` as launchpad-visible workspace apps, with `tech` still admin-gated.
- [x] Run focused source checks for registry/proxy/readiness changes.
  Evidence: `bun test apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.test.mjs`, `bun apps/app-shell-app/platform-ops/scripts/quality/check-app-shell-data-readiness.mjs`, `node apps/app-shell-app/platform-ops/scripts/quality/check-role-bundle-permissions.mjs`, `bun run check:app-loaders`, and `bun test apps/app-shell-app/src/lib/workspaceRegistry.test.ts` passed. `node services/App-Shell/app-shell-guards/check-route-generation.mjs` cleared LaunchpadPage and only reports the pre-existing CRM next-config violation.
- [x] Verify live route behavior for launchpad and direct app routes in this checkout, or record the exact runtime blocker.
  Evidence: `curl http://127.0.0.1:3000/launchpad` returned `307` to `/login?returnTo=%2Flaunchpad&proxyAlert=no_session`, proving the shell route is live. Direct routes for `success`, `product`, `legal`, `tech`, and `game` rewrite to app route state with the correct `__wa_aas_proxy_app` ids, but return `502 App proxy unavailable` / `x-wa-aas-app-route-state: backend_unavailable` because those subapp backends are not running in the current stack.
