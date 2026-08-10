# Business Logic Review — app-shell-app (core app surface)

Reviewer: research-navigator agent. Date: 2026-06-26.
Scope target: `apps/app-shell-app` CORE surface — `src/app` (page routes + `src/app/api`), `src/lib` (incl. `src/lib/api`), `src/features`, `src/hooks`, server actions. Excludes platform/, platform-ops/, contracts/, shell_pages/, shell_components/, sandbox-apps/, model-inventory/ (other agents).

## Scope & Coverage

**Headline: this surface is a thin BFF / proxy shell over a single Micronaut backend (`/backend/*`).** Almost no business/domain logic is computed locally. The shell's real responsibilities are: (1) auth/session brokering, (2) CSRF/origin mutation protection, (3) cookie normalization, (4) request proxying to the backend or to local subapps, and (5) authorization *gating of admin surfaces* (the actual authz decision is re-derived from the backend session). Tenancy, billing, workflow, webhook, and integration domain logic all live behind `/backend/*` (the single-JVM Micronaut app) — out of this scope.

Notable absences confirmed by search:
- **No server actions** — `rg "'use server'"` over `src` returned zero hits.
- **No zod/yup/valibot validation in the core surface** — the only matches are under `src/sandbox/**` (excluded) and `drizzle.config.ts`. Input validation in API routes is hand-rolled `typeof`/regex guards.
- **No `src/features` directory** (does not exist). `src/hooks` is not present at the path; client hooks are colocated (e.g. `src/app/use-mobile.ts`).

**Files read in full (~22):** auth routes `login`, `signup`, `verify-login-code`, `reset-password`, `mobile-token`; `_lib/authProxy.ts`, `_lib/csrf.ts`; `lib/api/micronaut.ts`; `lib/security/browser-mutation-protection.ts`; `lib/auth/micronautSession.ts`, `sessionAccess.ts`, `sessionCookies.ts`, `mobileAuthCode.ts`; `lib/workspaceAccess.ts`; `api/app-route-state/route.ts`; `api/_lib/checkoutProxy.ts` + `admin/checkoutProxy.ts`; `api/offer/[recordKey]/checkout/route.ts`; `api/dashboards/export/route.ts` + `events/route.ts`; chat-plugin `_lib/chatBackend.ts`, `openai/chat-plugin/tools/route.ts`, `_lib/integrationTools.ts`, `_lib/llmAssistantTool.ts` (partial). **Verified by targeted grep (not full read):** all 16 `admin/*_route.ts` handlers (authz + CSRF mode), the checkout provider routes (whop/paddle/sezzle/square/authorizenet — all re-export the gated `createCheckoutProxyHandler`), and the admin/cloudflare sub-routes (re-export the gated `cloudflare_route.ts`).

**Did NOT reach (out of budget / lower value):** the ~70 page route `page.tsx` server components, `lib/dashboardHub.ts` / `lib/workspaceRegistry.ts` internals (registry resolution math), the full gemini/claude chat-plugin route bodies (structurally mirror openai), `lib/observability/*`, `lib/db/*` (drizzle config for managed site domains), onboarding/profile/team page logic. Coverage of the *security- and flow-critical* paths (auth, CSRF, proxy, admin authz) is high; coverage of presentational/registry plumbing is low.

## Business Logic Map

### Core domain operations (all delegate to `/backend/*`)
- **Auth**: login (+ optional 2FA / Turnstile), signup (+ password policy, enumeration-timing defense), email verify/resend, forgot/reset password, login-code verify, logout, CSRF token mint, mobile PKCE token exchange.
- **Checkout**: provider proxies (`whop`, `paddle`, `sezzle`, `square`, `authorizenet`, and `offer/[recordKey]`) → `POST /backend/checkout/{provider}`.
- **Admin operator console**: control-plane, feature-flags, permissions review, search, cloudflare DNS/tunnel/zones, service health, webhooks (deliveries/destinations/retry/retry-policy), workflows (runs/triggers/rerun), identity/organizations/notifications — each gated by `getAdminAccessContext()` then proxied.
- **Chat-plugin tool gateway** (`/api/{openai,gemini,claude}/chat-plugin/*`): exposes chat/integration/LLM "tools" that proxy to `/backend/chat/*` under the caller's session cookie.
- **App route-state proxy** (`/api/app-route-state`): offline route-state hints + a reverse proxy to local subapp dev hosts.

### Key flows
- **Session resolution** (`micronautSession.ts`): reads session cookie (or a bearer-token override for mobile via `runWithSessionToken`/`AsyncLocalStorage`), calls `GET /backend/session/check`, normalizes a rich `MicronautSession` (roles, org/workspace memberships, permissions, entitlements, MFA). 3.5s timeout, emits observability events on failure, returns `null` on any failure. `getAuthedSessionWithProfile` fans out to `/backend/profile` + `/backend/company-settings` and falls back to a session-derived profile when `/backend/profile` is down.
- **Authorization gating** (`workspaceAccess.ts`): `getWorkspaceAccessContext` → unauthenticated | onboarding | ready; `getAdminAccessContext` additionally requires the resolved registry to contain an `admin` app with `accessGranted`. This is the single chokepoint all admin routes use.
- **CSRF / origin protection** (`browser-mutation-protection.ts`): `withBrowserMutationProtection(handler, {routeId, mode, requireCsrfToken})`. On unsafe methods it checks Origin allow-list + double-submit CSRF cookie/header (timing-safe). `mode:"enforce"` blocks + publishes a `security.csrf.blocked` backend event; `mode:"audit"` only logs/annotates response headers. Localhost dev bypass is gated by env.

### State management
Server-side, cookie-backed. CSRF cookie (double-submit, non-HttpOnly, `__Host-`/local fallback, 12h), session cookie (HttpOnly, normalized on copy), permission-review cookie (HttpOnly), app-route-state cookie (5min), feature-flag override cookie. No Redux/Zustand store in core scope.

### Validation / business rules
Hand-rolled in `signupPasswordPolicy` (`validateAuthPassword`), email regex (`isValidSignupEmail`), Turnstile config-mismatch fail-closed, UUID/limit/owner-scope guards in chat-plugin `tools.ts`. No schema library.

### Multi-tenancy / auth
**Tenancy is entirely backend-owned.** The shell never computes tenant scoping; it forwards the session cookie and the backend resolves org/workspace. The shell only *reads* org/workspace IDs from the session-check payload for cache keys and gating booleans (`hasActiveOrganizationWorkspaceContext` cross-checks `organizationId`/`workspaceId` against the membership arrays).

### External integrations
Turnstile (bot-check, fail-closed on config drift), server-side LLM keys (OPENAI/ANTHROPIC/GEMINI) in `llmAssistantTool`, Cloudflare admin API (via backend), payment providers (via backend), mobile deep-link (AES-256-GCM + PKCE).

## Findings

### Medium

**M1 — Shell CSRF/origin enforcement is report-only (`mode:"audit"`) on real admin mutations.**
`src/app/api/admin/workflow_rerun_route.ts`, `webhooks_retry_route.ts`, `feature_flags_route.ts`, `permissions_route.ts` all wrap the handler with `withBrowserMutationProtection(..., { mode: "audit", requireCsrfToken: false })`. In `audit` mode the protection *never blocks* — it only logs and adds `X-WA-AAS-CSRF-Audit-*` headers (`browser-mutation-protection.ts:343-350`). Unlike `workflow_rerun`/`webhooks_retry`/`feature_flags`, which trigger backend state changes, the auth routes (login/signup/etc.) correctly use `mode:"enforce"`. So for these admin mutations the shell-level CSRF + Origin defense is effectively disabled; protection rests solely on SameSite=Lax session cookies and any backend-side CSRF check. Impact: cross-site forgery of admin operations is not defended-in-depth at the shell as the auth routes are. These ARE auth-gated (see below), so it is a defense-in-depth gap, not an open door. Recommend `mode:"enforce"` + `requireCsrfToken:true` for state-changing admin routes.

**M2 — `admin/control_plane_route.ts` has no `withBrowserMutationProtection` wrapper at all.**
`src/app/api/admin/control-plane/route.ts:1-3` re-exports `control_plane_route.ts`, whose `POST` calls `getAdminAccessContext()` but is not wrapped in browser-mutation protection (grep for `mode:`/`withBrowserMutationProtection` returns nothing). Same defense-in-depth gap as M1 but with *zero* shell CSRF/origin layer. Auth-gated, so impact is bounded; still inconsistent with the rest of the admin surface.

### Low

**L1 — Mobile auth code is not cryptographically single-use.**
`src/lib/auth/mobileAuthCode.ts:22-25` and `src/app/api/auth/mobile-token/route.ts:11-19` both document it: replay is bounded only by the 60s TTL + PKCE `code_verifier` binding, with no server-side nonce store. A holder of the verifier (the legitimate app) could redeem the same code multiple times within 60s. Real-world risk is low (verifier never leaves the originating app; AES-256-GCM sealed; TTL short), and it is explicitly flagged as future hardening. Verified the design is otherwise sound (timing-safe PKCE compare, GCM tag, re-validation against `/backend/session/check`).

**L2 — `reset-password` skips the local password policy that `signup` enforces.**
`src/app/api/auth/reset-password/route.ts:49-65` forwards `newPassword` to `/backend/auth/reset-password` with only a non-empty check; `signup/route.ts:162-165` runs `validateAuthPassword`. If the backend reset path does not re-apply the policy, weak passwords could be set on reset. Likely backend-enforced; flagged as an inconsistency, not a confirmed hole.

**L3 — `/api/app-route-state` mutation methods are an unauthenticated, unprotected reverse proxy.**
`src/app/api/app-route-state/route.ts:328-332` exports `POST/PUT/PATCH/DELETE/OPTIONS = proxyAppRoute` with no `withBrowserMutationProtection` and no auth. SSRF is mitigated because `buildUpstreamTarget` (`:159-193`) only resolves to registered shell apps via `getShellAppById` and a path that must start with the app's `basePath`, and the origin is built from `getLocalSubAppProxyHost()` (a local dev proxy host). So targets are constrained to known local subapps, not arbitrary URLs. Risk is real only if `getLocalSubAppProxyHost` resolves to something reachable in a deployed environment — worth confirming this path is dev/local-only.

**L4 — `enforce`-mode CSRF blocks fire an outbound backend event per blocked request.**
`browser-mutation-protection.ts:347` calls `publishBlockedBrowserMutationEvent` (a `fetch` to `/backend/platform-events`) on every blocked mutation. An unauthenticated attacker spraying invalid-origin mutations can amplify load onto the backend events endpoint. Minor DoS/amplification vector; low because the backend event write is cheap and the shell swallows errors.

### Informational / verified-NOT-issues
- **Admin authorization is correctly enforced.** Every `admin/*_route.ts` handler calls `getAdminAccessContext()` and returns 401/403 for unauthenticated/onboarding/forbidden before proxying (verified: `rg --files-without-match "getAdminAccessContext" -g "*_route.ts" src/app/api/admin` returns none). No privilege-escalation gap found.
- **Chat-plugin tool routes are session-gated.** Every `handleIntegrationTool` branch (incl. `integration_credentials_upsert`, `integration_api_key_create`) and the chat tool switch route through `proxyChatBackendRequest`, which returns 401 when no session cookie is present (`chatBackend.ts:29-32`). `handleLlmAssistantTool` calls `requireValidatedSession` (re-checks `/backend/session/check`) before spending server-side LLM API keys (`llmAssistantTool.ts:301-322`). So the `openai/gemini/claude` "chat-plugin" surfaces are **browser/session-authenticated only** — there is no Bearer/API-key path, meaning they are NOT externally callable server-to-server by the LLM platforms; the "plugin" framing is somewhat misleading but the surface is not an open external endpoint.
- **Login keeps Origin enforcement even with `requireCsrfToken:false`.** In `validateBrowserMutationRequest`, origin findings are pushed (`:285-289`) before the `requireCsrfToken` early-return (`:295`), so login (enforce mode) still rejects missing/invalid Origin — correct for a pre-auth route that cannot carry a CSRF token yet.
- Checkout provider routes (whop/paddle/sezzle/square/authorizenet) all re-export `createCheckoutProxyHandler` which is `mode:"enforce"` and forwards the session cookie if present. Sound.

## Gaps & Risks
- **Inconsistent CSRF posture** across the admin surface (audit/none) vs the auth surface (enforce) is the main systemic risk (M1/M2). The whole thing leans on SameSite=Lax + backend checks for admin mutations.
- **Input validation is hand-rolled**, no schema library. Adequate for the current thin proxies but easy to drift as routes grow; backend is the real validation authority.
- **Backend coupling**: nearly every meaningful behavior depends on `/backend/*`. Correctness of tenancy, billing, workflow, webhook, and integration logic is NOT verifiable from this surface and must be reviewed in the Micronaut backend (single-JVM, out of scope here).
- Could not confirm whether the `app-route-state` subapp proxy (L3) is fully dev-gated in production builds.

## Summary

`apps/app-shell-app`'s core surface is a well-built, well-tested **thin BFF/proxy over a single Micronaut backend** — auth/session brokering, CSRF/origin protection, cookie normalization, and admin-surface gating are the only real local logic, and the auth paths in particular are robust (PKCE mobile exchange, enumeration-timing defense, fail-closed Turnstile, timing-safe CSRF). There are **no critical or high findings**: admin routes are properly authorization-gated and chat-plugin tools are session-gated. The defects are defense-in-depth inconsistencies and documented hardening TODOs. Multi-tenancy, billing, and domain logic live in the backend and are out of scope. Top 3: **(M1)** real admin mutations (workflow rerun, webhook retry, feature-flag changes) run shell CSRF/origin protection in report-only `audit` mode with `requireCsrfToken:false`, unlike the `enforce` auth routes; **(M2)** `admin/control_plane_route.ts` has no shell CSRF/origin wrapper at all; **(L1)** the mobile auth code is single-use only by 60s-TTL + PKCE, not a server-side nonce (self-documented).
