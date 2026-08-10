## Verdicts

1. FLIP `APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md:52` — CONFIRMED.
   Read route.ts in full: `resolveAdminAccessContext()` (lines 15-18) gates both `export const GET`/`POST = createResendProxyHandler()` (lines 161-162) via `operatorError("authentication_required",401)`/`onboarding_required,403`/`admin_access_required,403` (lines 103,107,111). `ALLOWED_RESOURCE_METHODS` (26-29) + `isAllowedResendCall`/`normalizeResendPath` (41-54) allowlist only emails GET/POST, domains GET; `..`/`.`/empty rejected -> 404. All 3 catch blocks (97-99,129-131,154-156) return fixed generic messages, never `error.message`. Confirmed `access.kind` values ("unauthenticated"/"onboarding"/"forbidden"/"ready") match `workspaceAccess.ts` exactly. Independently re-ran the test: `cd apps/app-shell-app/src/app && bun test sandbox/api/resend` -> 8 pass, 0 fail, 30 expect() calls. Test file imports only real exports (`GET`,`POST`,`createResendProxyHandler`) and each test asserts a real security property (no key in body, forwarded===false on deny, allowlist enforcement, traversal rejection, generic error bodies). No `middleware.ts` under apps/app-shell-app (find confirms empty). Only GET/POST exported — no extra unguarded verbs.

2. DO-NOT-FLIP `APP_SHELL_CORE_CHECKLIST_2026-07-23.md:65` — CONFIRMED (correct not to flip).
   Independently grepped all 5 cited files: `webhook_retry_policy_route.ts`, `workflow_triggers_route.ts`, `webhook_destinations_route.ts`, `workflow_runs_route.ts`, `cloudflare_route.ts` — zero `withBrowserMutationProtection` hits in any of them; mutation-verb exports (POST/PUT/PATCH/DELETE at claimed lines) confirmed present via `rg`. Read `workflow_triggers_route.ts` in full: it calls `getAdminAccessContext()` (auth) but has no CSRF/origin wrapper at all, confirming the "none" half of the audit/none split genuinely remains open. Row 65 text ("audit/none... vs auth surface enforce") stays accurate.

3. DO-NOT-FLIP `APP_SHELL_CORE_CHECKLIST_2026-07-23.md:54` — CONFIRMED (correct not to flip).
   Row assesses the whole `browser-mutation-protection.ts` mechanism (Origin allowlist, CSRF cookie/header, audit vs enforce, localhost bypass) as a Phase-3 architecture description, not scoped to 4 routes. The implementer's diff only moved 4 admin routes from audit->enforce; the mechanism-wide assessment (including the still-open no-wrapper routes from item 2, and the localhost-bypass/env-gating claims) is not fully closed by that change. No evidence in-repo that this broader row's underlying items are all resolved.

## Rows flipped

- `.agents/Scrolls/checklists/APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md:52` — `- [ ]` -> `- [x]`, evidence line appended (dated 2026-07-27, cites `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts` line numbers + independently-rerun test command/output).

## Implementer errors found

None. All citations resolved exactly as claimed; line numbers matched; `access.kind` values matched the real `workspaceAccess.ts` union; test suite genuinely covers the security properties (not vacuous assertions); the two DO-NOT-FLIP claims were independently re-verified via direct grep of the 5 named files and hold.

## Deferred

- `.agents/Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md:65` and `:54` remain open — correctly, per above. Follow-up work (wrapping the 5 unwrapped admin mutation routes with `withBrowserMutationProtection`) is outside this wave's scope and was already flagged by the implementer as belonging to a future agent.
- Did not touch `user-preferences` (LOW, line 53) or `sandbox-apps/` (INFO, line 54 of sandbox checklist) — not proposed for flip this wave, out of scope.
