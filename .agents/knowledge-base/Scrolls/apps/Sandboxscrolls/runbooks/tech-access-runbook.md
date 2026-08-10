# Sandbox/Tech Route Access Runbook

## Scope

This runbook covers Full GA access behavior for `apps/sandbox` and `apps/tech`.

Promotion and deferred-tool decisions are recorded in [STABLE_TOOL_PROMOTION_INVENTORY.md](STABLE_TOOL_PROMOTION_INVENTORY.md).

## Normal access policy

- Standard users must not see Sandbox or Tech in primary workspace navigation.
- Registry access requires `platform.admin` plus the app-specific operation permission (`app.sandbox.access` or `app.tech.access`).
- Direct `/sandbox/*` and `/tech/*` requests require an authenticated admin or owner session before proxying to the subapp runtime.
- Sandbox and Tech feature flags (`sandbox.enabled`, `tech.enabled`) must remain explicit controls for operations exposure.

## Denied access behavior

- Unauthenticated direct route requests redirect to login with the original route in `returnTo`.
- Authenticated non-admin direct route requests redirect to `/workspace/sandbox` or `/workspace/tech` with `deniedPath`.
- The workspace access-denied surface emits `shell.route.access_denied` with `target_app_id=sandbox` or `target_app_id=tech`.
- The denied path is shown on the access-denied surface so operators can identify unsupported entrypoints.

## Triage steps

1. Confirm whether the user is meant to have platform-admin access.
2. Confirm the session exposes an admin or owner role, or includes `platform.admin`.
3. Confirm the app-specific permission remains registered in `services/App-Shell/platform/app-registry/permissions.yml`.
4. Confirm `sandbox.enabled` or `tech.enabled` is still enabled only for the intended rollout cohort.
5. Review `shell.route.access_denied` events filtered by `target_app_id` and `route_path`.

## Rollback

- To remove all shell exposure, set the relevant feature flag override to `false`.
- To keep workspace access denied while preserving docs and route contracts, remove the app-specific permission from affected users.
- Do not move Sandbox or Tech back into primary customer navigation during rollback.
