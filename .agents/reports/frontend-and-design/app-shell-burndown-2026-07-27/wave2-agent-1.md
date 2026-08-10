# Wave 2 / Implementer 1 — shell-final/wave2-security

Lock: `shell-final/wave2-security` claimed as `green-shell-2026-07-27-w2a1`.
No commits made. No checklist boxes flipped.

## Changed files

1. `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts`
   - **Was:** unauthenticated proxy. Every caller reaching the route got `RESEND_API_KEY`
     forwarded to `https://api.resend.com/<anything>` on their behalf. No middleware gates
     `/sandbox/**` (there is no `middleware.ts` anywhere under `apps/app-shell-app`), and
     route handlers do not run layouts, so the route was reachable by anyone who could
     reach the shell.
   - **Now:** admin-gated via the same `getAdminAccessContext()` used by every
     `apps/app-shell-app/src/app/api/admin/*_route.ts` (401 `authentication_required`,
     403 `onboarding_required`, 403 `admin_access_required`, via the shared
     `operatorError` envelope from `@/lib/operatorResponse`). No new auth mechanism.
   - Added a resource/method allowlist (`emails` GET+POST, `domains` GET). Everything
     else — notably `api-keys`, which could mint a durable credential off the shared
     Resend account — returns 404.
   - Added `..`/`.`/empty path-segment rejection and `encodeURIComponent` per segment
     before building the upstream URL.
   - **Key-leak fix:** the old catch returned `error.message` verbatim (old line 46-47).
     `getResendApiKey()` throws `"Missing RESEND_API_KEY."` from *inside* that try, so a
     misconfigured deploy leaked the credential env var name to any caller, and a fetch
     error carrying the request could leak more. All error paths now return fixed generic
     messages (503 unresolvable-access, 503 unconfigured, 502 upstream-failure).
   - Refactored into `createResendProxyHandler(deps)`; `export const GET`/`POST` are
     `createResendProxyHandler()` with real defaults — one code path, not a test-only twin.
   - The default admin-access resolver is a lazy `await import("@/lib/workspaceAccess")`
     inside `resolveAdminAccessContext()`, because that module statically pulls
     `next/headers`, which makes the whole module graph unloadable under `bun test`
     (see "Environment constraint" below). Import failure is caught and **fails closed**
     (503) — it can never fall through to proxying.

2. `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.test.ts`
   - **Was:** imported `createResendProxyHandler`, a symbol `route.ts` did not export.
     The file could not load, so the suite reported nothing and the missing auth gate was
     invisible. (`git log --all -S createResendProxyHandler` returns only `c76f526c4`, the
     squash commit that added the test — the handler it describes never existed in tree.)
   - **Now:** 8 passing tests against real exported symbols (`GET`, `POST`,
     `createResendProxyHandler`):
     - unauthenticated -> 401, `forwarded === false`, key absent from body
     - forbidden (non-admin) -> 403, `forwarded === false`, key absent from body
     - allowlist: `POST api-keys` -> 404 (no key in body); `POST emails` -> 200,
       forwarded URL `https://api.resend.com/emails`, `Authorization: Bearer <key>` present
       on the **upstream** request and absent from the response body
     - upstream `fetch` throwing `Error("fetch failed for Bearer <key>")` -> 502 with
       neither the key nor `"fetch failed"` in the body
     - `getResendApiKey()` throwing -> 503, no forward, `"RESEND_API_KEY"` absent from body
     - traversal `["emails","..","api-keys"]` -> 404, no forward
     - the shipped `POST` export fails closed (>=400) and leaks no key when admin access
       cannot be resolved
     - source guard pinning `GET`/`POST` to `createResendProxyHandler()`, the default
       resolver to `resolveAdminAccessContext`, the lazy `@/lib/workspaceAccess` import,
       and the shared `operatorError` import

3. `apps/app-shell-app/src/app/api/admin/feature_flags_route.ts` — `mode: "audit"` -> `"enforce"`
4. `apps/app-shell-app/src/app/api/admin/permissions_route.ts` — `mode: "audit"` -> `"enforce"`
5. `apps/app-shell-app/src/app/api/admin/webhooks_retry_route.ts` — `mode: "audit"` -> `"enforce"`
6. `apps/app-shell-app/src/app/api/admin/workflow_rerun_route.ts` — `mode: "audit"` -> `"enforce"`
   (each also gained a comment explaining why `requireCsrfToken` must stay `false`)

## Task 2 investigation: is "audit" a staged rollout or an unfinished TODO?

**Verdict: unfinished TODO. Nothing gates the flip.** Evidence:

- `.agents/Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md:65` — an **open**
  `- [ ]` row states: *"Assess & close: **Inconsistent CSRF posture** across the admin
  surface (audit/none) vs the auth surface (enforce) is the main systemic risk (M1/M2).
  The whole thing leans on SameSite=Lax + backend checks for admin mutations."*
  That is the repo naming this as a risk to close, not a rollout to wait out.
- `.agents/Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md:54` — the companion
  open row describing `withBrowserMutationProtection`. Neither row, nor any other file,
  names a flip date, a rollout window, or a gating condition.
- `rg -ni "browser-mutation|requireCsrfToken|audit mode|csrf" .agents/knowledge-base/guardrails`
  returns **zero hits** — the guardrails reference does not track this at all, so there is
  no 🟡/🔴 rollout flag to respect. (Note: guardrails should gain an entry; see Deferred.)
- No ADR or README mentions `browser-mutation-protection`.

**Why enforcing is safe here.** In
`apps/app-shell-app/src/lib/security/browser-mutation-protection.ts`, the Origin findings
are pushed at lines 307-311, **before** the `requireCsrfToken` early return at line 317.
So `mode: "enforce"` + `requireCsrfToken: false` yields real Origin enforcement without
requiring a token. Legitimate traffic still passes because:
- `allowedOrigins` always contains `requestOrigin` itself (line 274), so same-origin
  form POSTs pass regardless of env config;
- `getAllowedBrowserOrigins()`
  (`apps/app-shell-app/platform-ops/scripts/config/ports.mjs:213-227`) builds a frozen set
  and cannot throw when env is unset;
- `shouldSkipLocalhostMutationValidation` (line 294) keeps local dev working.

**Strongest safety argument:** `/api/auth/login` already runs this exact Origin path at
`mode: "enforce"` in production today
(`apps/app-shell-app/src/app/api/auth/login/route.ts:189`). If production origin
resolution were misconfigured, login would already be returning 403 for everyone. The four
admin routes now take the same path, so they inherit a posture that is empirically working.
(Behind a proxy, `nextUrl.host` may not equal the browser `Origin`, and
`reconcileBrowserMutationRequestOrigin` only reconciles http->https on an *identical* host —
so in the deployed case the flip does lean on `PUBLIC_APP_ORIGIN` being correct. The login
route is the evidence that it is.)

**Why `requireCsrfToken` must stay `false`.** These four endpoints are driven by plain
HTML `<form method="post">` navigations in
`apps/app-shell-app/src/app/workspace/[appId]/page.tsx` (lines 607, 732, 838, 858 —
`action="/api/admin/workflows/rerun"`, `action="/api/admin/webhooks/retry"`, and the two
via `route-contract.ts:29-30,41-42`). The validator reads the token only from the
`X-CSRF-Token` **header** (line 314); a plain form cannot send one, and `page.tsx` is
outside my file scope. `mode: "enforce", requireCsrfToken: false` is exactly the posture
already shipped on `/api/auth/login`, `/logout`, `/signup`, `/reset-password`,
`/forgot-password`, `/verify-email`, `/verify-login-code`, `/resend-confirmation`.

**Nothing asserted the old posture.** The only test touching audit mode is
`apps/app-shell-app/src/lib/security/browser-mutation-protection.test.ts:260,265`, which
uses its own `routeId: "wrapped-route"` — none of the four flipped route IDs
(`admin-feature-flags`, `admin-permissions-review`, `admin-webhooks-retry`,
`admin-workflows-rerun`) appear in any test.

## Environment constraint discovered (pre-existing, affects verification)

`next` is installed **only** at `apps/app-shell-app/src/app/node_modules/next` (verified:
no `next` in root, `apps/`, `apps/app-shell-app/`, or `apps/app-shell-app/src/`
node_modules). Bun resolves upward from the importing file, so any module under
`apps/app-shell-app/src/lib/**` that imports `next/server` or `next/headers` is
**unloadable under `bun test`**. Consequences:

- `apps/app-shell-app/src/lib/operatorResponse.ts` (uses `NextResponse`) and
  `apps/app-shell-app/src/lib/workspaceAccess.ts` (uses `next/headers`) cannot be loaded.
- This is why the sibling admin route tests (`logs_route.test.ts`,
  `control_plane_route.test.ts`) are source-text-only assertions.
- **Pre-existing failure, not caused by me:** `api/admin/cloudflare_route.test.ts` fails
  to load with `Cannot find module 'next/server' from .../src/lib/operatorResponse.ts`.
  I reproduced this **before** making any edit, and `git status` confirms I did not touch
  that file or `operatorResponse.ts`.
- `bun:test`'s `mock.module` cannot help for `next/headers` (bun cannot resolve the
  specifier at all, so there is nothing to substitute) but **does** work for
  `@/lib/operatorResponse` (resolvable via tsconfig `@/*` -> `src/*`). My test uses a
  faithful `mock.module("@/lib/operatorResponse", ...)` stand-in that preserves the
  `{ ok, error: { code, message, retryable } }` envelope and status, plus a source guard
  asserting the shipped route imports the real helper.

## Checks run

```
$ cd apps/app-shell-app/src/app && bun test sandbox/api/resend
bun test v1.3.14 (0d9b296a)

 8 pass
 0 fail
 30 expect() calls
Ran 8 tests across 1 file. [3.86s]
```

```
$ cd apps/app-shell-app/src/app && bun test ../lib/security/browser-mutation-protection.test.ts
bun test v1.3.14 (0d9b296a)
...
 12 pass
 0 fail
 19 expect() calls
Ran 12 tests across 1 file. [1.51s]
```

```
$ cd apps/app-shell-app/src/app && bun test api/admin
bun test v1.3.14 (0d9b296a)

api/admin/cloudflare_route.test.ts:

# Unhandled error between tests
-------------------------------
error: Cannot find module 'next/server' from '.../apps/app-shell-app/src/lib/operatorResponse.ts'
-------------------------------

 24 pass
 1 fail
 1 error
 83 expect() calls
Ran 25 tests across 6 files. [2.98s]
```
The 1 fail is the pre-existing `cloudflare_route.test.ts` load error described above —
reproduced identically before any edit of mine, on a file I did not touch.

```
$ cd apps/app-shell-app/src/app && bun run check-types      # tsc --noEmit --incremental false
EXIT=2   (450 error lines)
```
**The app-shell type baseline is already red — this is NOT caused by my change.** Proof:
```
$ grep -n "resend\|feature_flags_route\|permissions_route\|webhooks_retry_route\|workflow_rerun_route" <check-types output>
(no matches)
```
Zero of the 450 errors reference any of my six files. Sample of the pre-existing errors
(none mine): `[locale]/layout.tsx(17,31) TS7006`,
`components/LaunchpadPage.tsx(14,2) TS2305`, `dashboards/page.tsx(1,44) TS2307 Cannot find
module '@wa-aas/analytics'`, `launchpad/page.tsx(290,117) TS2339`.
`route.ts` **is** inside the checked set (`tsconfig.json` `include` is `["../**/*.ts", ...]`
rooted at `src/app`, i.e. all of `src/`), so its absence from the error list means it
type-checks clean. `*.test.ts` is in `exclude`, so the test file is intentionally not
type-checked (this is why `bun:test` has no types entry — not a defect I introduced).

```
$ cd apps/app-shell-app/src/app && ./node_modules/.bin/biome lint sandbox/api/resend api/admin/feature_flags_route.ts api/admin/permissions_route.ts api/admin/webhooks_retry_route.ts api/admin/workflow_rerun_route.ts
Checked 6 files in 1428ms. No fixes applied.
```

```
$ bun run quality:shell-cross-app
<v8 heap OOM stack trace>
error: script "quality:shell-cross-app" was terminated by signal SIGABRT (Abort)
```
Pre-existing infrastructure failure (node V8 heap exhaustion), not triggered by my diff —
my changes add no imports outside `apps/app-shell-app` (`route.ts` imports only
`next/server`, `@/lib/operatorResponse`, `@/lib/workspaceAccess`; the four admin routes
gained only comments and a string literal change). Needs `NODE_OPTIONS=--max-old-space-size`
or a fix by platform-ops.

```
$ bun run quality:app-service-boundaries
error: Script not found "quality:app-service-boundaries"
```
That script name does not exist in `package.json`. The nearest real ones are
`quality:shell-boundaries` and `quality:shell-cross-app`.

Not run (per instruction): `bun run build`, `bun run qa`.

## Proposed flips

A wave-3 verifier can confirm each of these from the repo alone.

- **File:** `.agents/Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md` line 65
  (`- [ ] Assess & close: **Inconsistent CSRF posture** across the admin surface (audit/none) ...`)
  **DO NOT FLIP.** My work closes the *audit* half only. The *none* half is still open:
  the following admin mutation handlers have **no** `withBrowserMutationProtection` wrapper
  at all (verified with
  `rg -n "^export (const|async function) (POST|PUT|PATCH|DELETE)" apps/app-shell-app/src/app/api/admin/`
  cross-referenced against `rg -n "withBrowserMutationProtection" apps/app-shell-app/src/app/api/admin/`):
  - `api/admin/webhook_retry_policy_route.ts:25` — `export async function POST`
  - `api/admin/workflow_triggers_route.ts:25` — `export async function POST`
  - `api/admin/webhook_destinations_route.ts:26,67` — `export async function POST` / `DELETE`
  - `api/admin/workflow_runs_route.ts:25` — `export async function POST`
  - `api/admin/cloudflare_route.ts:680-689` — `POST_SITE_DOMAIN_DNS`, `PUT_SITE_DOMAIN`,
    `DELETE_SITE_DOMAIN`, `POST_DNS_RECORD`, `PATCH_DNS_RECORD`, `DELETE_DNS_RECORD`,
    `PATCH_TUNNEL_CONFIG`, `POST_SYNC_CORE` (grep for `withBrowserMutationProtection` in
    that file returns nothing)
  All are **outside my exclusive file scope**. Route these to a follow-up implementer;
  line 65 should stay open until they are wrapped.

- **File:** `.agents/Scrolls/checklists/APP_SHELL_CORE_CHECKLIST_2026-07-23.md` line 54
  (`- [ ] Assess & close: **CSRF / origin protection** (browser-mutation-protection.ts) ...`)
  **DO NOT FLIP.** Assesses the whole mechanism (localhost bypass env gate, token path);
  my change only moves four routes to enforce.

- **File:** `.agents/Scrolls/checklists/APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md`
  **Row (line 52):** ``- [ ] Assess & close: **HIGH** — `resend/[...path]/route.ts:20-63`: unauthenticated Resend proxy leaks the shared API key (no auth, no path allowlist, no middleware); intended `createResendProxyHandler` admin-gate/allowlist was dropped while `route.test.ts` still requires it (broken test masking the regression).``
  **Citations** (all in `apps/app-shell-app/src/app/sandbox/api/resend/[...path]/route.ts`):
  - auth: `resolveAdminAccessContext()` -> `await import("@/lib/workspaceAccess")` ->
    `getAdminAccessContext()`; handler returns `operatorError("authentication_required", 401)`
    / `operatorError("onboarding_required", 403)` / `operatorError("admin_access_required", 403)`
  - path allowlist: `const ALLOWED_RESOURCE_METHODS` + `isAllowedResendCall()` +
    `normalizeResendPath()` (rejects `..`/`.`/empty)
  - key never in a response body: `getResendApiKey()` is only ever used to build the
    upstream `Authorization` header; all three catch blocks return fixed literal messages
  - the token `createResendProxyHandler` is now genuinely exported, and
    `export const GET = createResendProxyHandler();` /
    `export const POST = createResendProxyHandler();` are built from it
  - test repaired and green: `cd apps/app-shell-app/src/app && bun test sandbox/api/resend`
    -> `8 pass, 0 fail, 30 expect() calls`
  **Note for the verifier:** the row's "no auth, no path allowlist, no middleware" is the
  triage agent enumerating *why the route was exposed*, not prescribing three separate
  remedies. There is still no `middleware.ts` under `apps/app-shell-app` (verify:
  `find apps/app-shell-app -name middleware.ts -not -path "*/node_modules/*"` -> empty) —
  the route-level `getAdminAccessContext()` gate closes the exposure, and a middleware
  would be a second mechanism for the same thing. **This row is closed; flip it.**

## Deferred

- **`apps/app-shell-app/src/app/api/user-settings/route.ts:100-103`** still has
  `mode: "audit", requireCsrfToken: false`. Same class of finding, **outside my exclusive
  file scope** — not touched. Recommend a follow-up; it likely can flip to `enforce` the
  same way.
- **`apps/app-shell-app/src/lib/operatorResponse.ts` uses `NextResponse.json` where plain
  `Response.json` would do.** Outside my scope. Changing it would un-break
  `api/admin/cloudflare_route.test.ts` (currently unloadable) and let sibling admin routes
  have real behavioral tests instead of source-text ones. Strongly recommended follow-up —
  this resolution gap is the structural reason the Resend auth hole shipped untested.
- **Guardrails flag not updated.** `.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md`
  has no entry for `browser-mutation-protection` at all. Adding one (now 🟢 LIVE for the
  four admin mutation routes, 🔴 GAP for `user-settings`) is outside my file scope.
- **`apps/app-shell-app/src/app/proxy.ts`** not touched — owned by another agent this wave.
- **No runtime/browser proof.** The CSRF enforce flip is verified by source + the
  `browser-mutation-protection` unit suite, not by an actual cross-origin browser POST.
  If wave-3 wants runtime proof, a `curl -X POST -H 'Origin: https://evil.example.com'`
  against `/api/admin/feature-flags` on a running shell should now return 403 with
  `X-WA-AAS-CSRF-Audit-Result: blocked` — note `AUTH_CSRF_LOCALHOST_BYPASS_ENABLED` /
  `NODE_ENV!=production` disables validation for localhost request origins
  (`browser-mutation-protection.ts:70-72, 107-113`), so this must be probed with a
  non-localhost request origin or with the bypass off.
- **`GET`/`domains` allowlist entries are a judgement call.** I allowed `emails` GET+POST
  and `domains` GET because the route previously exported both `GET` and `POST`.
  `rg -n "sandbox/api/resend" apps/ --glob '!**/node_modules/**' --glob '!**/.next/**'`
  returns **only my own test file** — there is no in-repo caller to check the allowlist
  against. The allowlist keys on `segments[0]`, so `emails/<id>` and `domains/<id>`
  sub-paths still pass; only a consumer needing a different top-level resource would break,
  and it would fail closed with a 404.

- **Enforce mode now makes these four routes emit `security.csrf.blocked`** via
  `publishBlockedBrowserMutationEvent` (`browser-mutation-protection.ts:202-256`, called
  only on the enforce branch at :372). The event **is** declared —
  `libraries/content/tracking/src/data/platform-event-catalog.json:1081` (and the mirrored
  `apps/app-shell-app/content/tracking/src/data/platform-event-catalog.json:1081`) with
  `appIds: ["*"]`, `lane: "operational"`, `allowedOrigins: ["backend"]`,
  `metadataSchema: { ref: "tracking.metadata.security_audit" }`,
  `retentionClass: "audit_1y"`. Origin is satisfied because the publisher POSTs to
  `${INTERNAL_API_BASE_URL}/backend/platform-events`. No catalog change needed. The publish
  is wrapped in try/catch and fails soft, so this cannot break the request path.

- **User-visible failure mode change (not covered by the `/api/auth/*` precedent).** The
  auth routes are `mutationFetch`-driven, so their 403 is handled by JS. These four are
  plain `<form method="post">` navigations, so an enforced block renders the raw JSON
  error body (`{"error":"Browser mutation request failed CSRF/origin validation.", ...}`,
  `createBlockedResponse` at `browser-mutation-protection.ts:164-185`) directly in the
  admin's browser. Legitimate same-origin submissions are unaffected, but a
  misconfigured `PUBLIC_APP_ORIGIN` in prod would now be loudly visible rather than a
  silent audit-log line. That is the intended trade, but worth knowing before deploy.
