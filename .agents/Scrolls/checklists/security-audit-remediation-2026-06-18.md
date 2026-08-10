<!-- burn-phase: 2 (Core value) — set 2026-07-23 by checklist:phases --apply -->
# Security Audit — Remediation Checklist (2026-06-18)

Code-level security audit of the WA-AAS monorepo (5 domains: auth/authz, injection/SSRF,
secrets/crypto, web/XSS/headers, infra/CI/RLS). Findings below are ordered by priority.
Items marked **[verified]** were traced to source during the audit; **[agent-reported]**
need a quick confirm read before patching.

Mark each `- [x]` as completed. Verify fixes with the smallest relevant checks
(`bun run check-types`, app-local `test`, `bun run security:rls` for SQL, `bun run lint`).

---

## 🔴 CRITICAL

- [ ] **1. Unauthenticated arbitrary-host SSRF in app-route-state proxy** **[verified]**
  - File: `apps/app-shell-app/src/app/api/app-route-state/route.ts` (`proxyAppRoute` :246; exports :307-339)
  - Root cause: middleware `proxy()` returns `NextResponse.next()` for `/api/*` (no auth, `src/app/proxy.ts:868-870`); `__wa_aas_proxy_app=front-end` hits the `{ basePath:"/" }` fallback (route.ts:172-176); only guard `proxyPath.startsWith("/")` (route.ts:184) passes for `//evil.com/x`; `getUpstreamAppPath` returns it verbatim (route.ts:57-63); `new URL("//evil.com/x", "http://127.0.0.1:3013/")` → `http://evil.com/x`. `buildForwardHeaders` keeps `cookie`/`authorization` (route.ts:202-222).
  - Impact: anonymous server-side read-SSRF to internal network (e.g. `169.254.169.254` metadata); secondary victim-cookie exfil via GET CSRF link.
  - Fix:
    - [ ] Reject protocol-relative / backslash authority: `if (/^[/\\]{2,}/.test(proxyPath) || proxyPath.includes("\\")) return null;`
    - [ ] Assert origin unchanged after building `upstreamUrl`: `if (upstreamUrl.origin !== new URL(getSubAppOrigin(appId, { host: LOCAL_SUBAPP_PROXY_HOST, includeBasePath: true })).origin) return null;`
    - [ ] Strip `cookie`/`authorization` in `buildForwardHeaders` unless required for the local hop
    - [ ] Add a session gate so the internal proxy isn't reachable by external clients
    - [ ] Add regression test in `route.test.ts` (assert `//evil.com` and `/\evil.com` are rejected)

## 🟠 HIGH

- [ ] **2. Permissive RLS policy on `creative_ai_workflows` defeats tenant isolation** **[agent-reported]**
  - File: `services/chat/chat-gateway/src/main/resources/db/migration/V165__create_creative_ai_workflows.sql:34-36`
  - Root cause: only policy is `FOR ALL USING (true) WITH CHECK (true)` — RLS no-op; any tenant reads/writes every org's rows. Static scanner can't catch a permissive policy.
  - Fix:
    - [ ] Confirm the broken policy (2-min read)
    - [ ] New migration `V166` (Flyway migrations are immutable) dropping + recreating the policy with V164's predicate (`is_platform_admin() OR organization_id = current_organization_id() OR workspace_id = ... OR created_by_user_id = ...`)
    - [ ] `bun run security:rls` passes

## 🟡 MEDIUM

- [ ] **3. Resend API proxy: authenticated but no authz/CSRF, forwards shared server key** **[verified gated]**
  - Files: `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts`; duplicate `apps/tech-app/src/app/api/resend/[...path]/route.next.ts` (likely dormant — `.next.ts` may not be an active route)
  - Root cause: middleware gates unauthenticated `/sandbox/*` → login, but handler has no per-user/admin/ownership check, no CSRF, and attaches `Authorization: Bearer ${RESEND_API_KEY}` to any caller path. Any authed shell user can drive the org's Resend account.
  - Fix:
    - [ ] Add explicit admin/session check in handler (`getAdminAccessContext()` → 401/403)
    - [ ] Allowlist the specific Resend sub-paths/methods needed
    - [ ] Wrap with `withBrowserMutationProtection`
    - [ ] Verify whether `tech-app` `route.next.ts` is an active/reachable route; remove or gate it

- [ ] **4. Latent header-trusting identity path (privilege-escalation foot-gun)** **[verified latent]**
  - Files: `apps/app-shell-app/platform/control-plane-services/src/identity.ts:30-37` → `src/lib/workspaceRegistry.ts:281-287`; echoed by `src/app/api/identity/session/route.ts`
  - Root cause: `resolveIdentitySession()` derives subject/permissions from spoofable `x-wa-aas-user-id` / `x-wa-aas-permissions` headers (defaults to privileged `local-operator`). No live authz caller today, but any future wiring grants instant admin via header spoof.
  - Fix:
    - [ ] Make this path ignore client-supplied identity headers (only a trusted internal hop may set them)
    - [ ] Never default to a privileged subject in non-dev builds
    - [ ] Have `/api/identity/session` return backend-validated session (401 when absent) instead of echoing headers

- [ ] **5. Weak default credentials bake into the compose stack** **[verified]**
  - Files: `launch/compose.yaml` (`POSTGRES_PASSWORD:-postgres` :53, `cold_dev_password` :28, `MINIO_ROOT_USER/PASSWORD:-minioadmin` :118-119); `launch/docker-compose.yml:6` (`POSTGRES_PASSWORD: app`)
  - Root cause: `${VAR:-default}` fail-open fallbacks, allowlisted in both secret scanners → weak creds ship silently if used outside pure-local.
  - Fix:
    - [ ] Drop the `:-default` fallbacks so a missing env var fails closed
    - [ ] Delete or parameterize the legacy `launch/docker-compose.yml`

- [ ] **6. Security headers set on app-shell only; ~11 other Next apps unprotected** **[verified]**
  - Files: `apps/{crm,chat,finance,creative,product,project-management,tech,legal,game,front-end,customer-success}-app/src/app/next.config.ts`
  - Root cause: only app-shell defines `headers()` (CSP `frame-ancestors 'none'`, HSTS, nosniff); no nginx-level headers. Surfaces served on their own origin are framable + lack CSP/HSTS.
  - Fix:
    - [ ] Factor app-shell `securityHeaders`/CSP into a shared helper (e.g. `libraries/.../next-security-headers`)
    - [ ] Wire `headers()` into every app's `next.config.ts` (or enforce at shared nginx/edge)

- [ ] **7. Two third-party CI actions pinned to mutable tags, not SHAs** **[agent-reported]**
  - Files: `.github/workflows/ci.yml:378` & `build-images.yml:164` (`sigstore/cosign-installer@v3.9.2`); `security.yml:200` (`google/osv-scanner-action@v2.2.1`)
  - Root cause: violates repo SHA-pin + `# ratchet:` convention; `build-images.yml` has `packages: write` + `id-token: write` and signs/pushes prod images.
  - Fix:
    - [ ] Pin each to a full commit SHA with trailing `# ratchet:<ref>` comment

## 🟢 LOW

- [ ] **8. App-shell CSP allows `script-src 'unsafe-inline'` in non-strict policy** **[verified]**
  - File: `apps/app-shell-app/src/app/next.config.ts:102,134-136` (strict policy only `Report-Only`)
  - Fix: [ ] make strict nonce-based policy the enforced production default; [ ] remove `allowUnsafeInlineCsp` escape hatch from internet-facing deploys

- [ ] **9. Email builder injects raw block HTML via `dangerouslySetInnerHTML`** **[verified]**
  - File: `apps/app-shell-app/content/email-templates/src/builder/serialize.tsx:81,101,218` (`block.text`/`html`/`raw`)
  - Risk: low for generated email; stored-XSS if same output renders into in-app live preview
  - Fix: [ ] sanitize via allowlist (DOMPurify, email-safe tags/attrs) before any DOM preview

- [ ] **10. `vm.runInNewContext` exposes host `require` (no real sandbox)** **[agent-reported]**
  - File: `services/finance/spreadsheet_2_Logic/src/logic-module.js:504-513`
  - Risk: RCE if compiled formula source is ever attacker-influenced (operator-run pipeline today)
  - Fix: [ ] remove `require`/Node builtins from the VM context; run untrusted-derived code in an isolated worker with timeouts, or use a pure AST interpreter

---

## Cleared during audit (no action)
Middleware redirect targets (internal paths only); `normalizeAuthReturnTo` blocks open-redirect;
backend-proxy routes force `/backend/` prefix; mobile auth (AES-256-GCM, random IV, PKCE,
`timingSafeEqual`); admin routes gate via backend-validated `getAdminAccessContext()`; no
`pull_request_target`; non-root Dockerfiles; loopback-bound dev ports; no committed live secrets;
`Math.random()`/SHA-1/MD5 hits all non-security.

## Source
Parallel-agent audit + manual source verification of items 1, 5, 6, 8, 9 and the proxy/middleware
auth trace (`apps/app-shell-app/src/app/proxy.ts`, `.../api/app-route-state/route.ts`,
`platform/app-shell/src/manifest/subapps.json`).
