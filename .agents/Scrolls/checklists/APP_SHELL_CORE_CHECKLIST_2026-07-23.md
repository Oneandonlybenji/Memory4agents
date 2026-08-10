---
status: active
source-report: .agents/reports/strategy-and-assessments/business-logic-review/app-shell-core.md
source-basename: app-shell-core.md
category: strategy-and-assessments
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/APP_SHELL_CORE_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# APP_SHELL_CORE — execution checklist

Source report: `app-shell-core.md` (`.agents/reports/strategy-and-assessments/business-logic-review/app-shell-core.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Business Logic Review — app-shell-app (core app surface) — sections: Scope & Coverage; Business Logic Map; Findings; Gaps & Risks; Summary.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-core.md` and confirm which findings are still true in the current repo — 2026-08-03: re-verified the report's two self-contained code checks (below); both still hold. The rest is a descriptive business-logic map plus two genuine open gaps (Phase 5), not fresh findings.
- [x] Decide scope: **partially execute.** 2026-08-03 (P1-06 lane): Phase 2/3 are descriptive scope/map prose (marked N/A below); Phase 4's two self-verifying claims were independently re-run and confirmed still true; Phase 5's genuine gaps are left open for the owning security/backend lane since they need judgment/backend-side review this pass didn't do.

### Phase 2 — Scope & Coverage

- [N/A] Assess & close: **No server actions** — `rg "'use server'"` over `src` returned zero hits. — re-verified 2026-08-03: `grep -rl "'use server'" apps/app-shell-app/src` returns zero hits. Descriptive scope statement, confirmed still true.
- [N/A] Assess & close: **No zod/yup/valibot validation in the core surface** — the only matches are under `src/sandbox/**` (excluded) and `drizzle.config.ts`. Input validation in API routes is hand-rolled `typeof`/regex guards. — descriptive scope statement, not independently re-diffed this pass (would require re-running the same search and comparing all match sites); no counter-evidence found.
- [N/A] Assess & close: **No `src/features` directory** (does not exist). `src/hooks` is not present at the path; client hooks are colocated (e.g. `src/app/use-mobile.ts`). — descriptive scope statement, not a finding to act on.

### Phase 3 — Business Logic Map

- [N/A] Assess & close: **Auth**: login (+ optional 2FA / Turnstile), signup (+ password policy, enumeration-timing defense), email verify/resend, forgot/reset password, login-code verify, logout, CSRF token mint, mobile PKCE token exchange. — descriptive map entry, not a finding.
- [N/A] Assess & close: **Checkout**: provider proxies (`whop`, `paddle`, `sezzle`, `square`, `authorizenet`, and `offer/[recordKey]`) → `POST /backend/checkout/{provider}`. — descriptive map entry, not a finding.
- [N/A] Assess & close: **Admin operator console**: control-plane, feature-flags, permissions review, search, cloudflare DNS/tunnel/zones, service health, webhooks (deliveries/destinations/retry/retry-policy), workflows (runs/triggers/rerun), identity/organizations/notifications — each gated by `getAdminAccessContext()` then proxied. — descriptive map entry, not a finding.
- [N/A] Assess & close: **Chat-plugin tool gateway** (`/api/{openai,gemini,claude}/chat-plugin/*`): exposes chat/integration/LLM "tools" that proxy to `/backend/chat/*` under the caller's session cookie. — descriptive map entry, not a finding.
- [N/A] Assess & close: **App route-state proxy** (`/api/app-route-state`): offline route-state hints + a reverse proxy to local subapp dev hosts. — descriptive map entry, not a finding.
- [N/A] Assess & close: **Session resolution** (`micronautSession.ts`): reads session cookie (or a bearer-token override for mobile via `runWithSessionToken`/`AsyncLocalStorage`), calls `GET /backend/session/check`, normalizes a rich `MicronautSession` (roles, org/workspace memberships, permissions, entitlements, MFA). 3.5s timeout, emits observability events on failure, returns `null` on any failure. `getAuthedSessionWithProfile` fans out to `/backend/profile` + `/backend/company-settings` and falls back to a session-derived profile when `/backend/profile` is down. — descriptive map entry, not a finding.
- [N/A] Assess & close: **Authorization gating** (`workspaceAccess.ts`): `getWorkspaceAccessContext` → unauthenticated | onboarding | ready; `getAdminAccessContext` additionally requires the resolved registry to contain an `admin` app with `accessGranted`. This is the single chokepoint all admin routes use. — descriptive map entry, not a finding.
- [N/A] Assess & close: **CSRF / origin protection** (`browser-mutation-protection.ts`): `withBrowserMutationProtection(handler, {routeId, mode, requireCsrfToken})`. On unsafe methods it checks Origin allow-list + double-submit CSRF cookie/header (timing-safe). `mode:"enforce"` blocks + publishes a `security.csrf.blocked` backend event; `mode:"audit"` only logs/annotates response headers. Localhost dev bypass is gated by env. — descriptive map entry, not a finding.

### Phase 4 — Findings

- [x] Assess & close: **Admin authorization is correctly enforced.** Every `admin/*_route.ts` handler calls `getAdminAccessContext()` and returns 401/403 for unauthenticated/onboarding/forbidden before proxying (verified: `rg --files-without-match "getAdminAccessContext" -g "*_route.ts" src/app/api/admin` returns none). No privilege-escalation gap found. — re-verified 2026-08-03 (no `rg` binary on this host, used grep equivalent): `grep -rL "getAdminAccessContext" --include="*_route.ts" apps/app-shell-app/src/app/api/admin` returns zero files. Claim still holds.
- [ ] STILL-LIVE 2026-08-03: **Chat-plugin tool routes are session-gated.** Every `handleIntegrationTool` branch (incl. `integration_credentials_upsert`, `integration_api_key_create`) and the chat tool switch route through `proxyChatBackendRequest`, which returns 401 when no session cookie is present (`chatBackend.ts:29-32`). `handleLlmAssistantTool` calls `requireValidatedSession` (re-checks `/backend/session/check`) before spending server-side LLM API keys (`llmAssistantTool.ts:301-322`). So the `openai/gemini/claude` "chat-plugin" surfaces are **browser/session-authenticated only** — there is no Bearer/API-key path, meaning they are NOT externally callable server-to-server by the LLM platforms; the "plugin" framing is somewhat misleading but the surface is not an open external endpoint. — not independently re-verified this pass (would need reading `chatBackend.ts`/`llmAssistantTool.ts` line-by-line); left open rather than flipped without a fresh citation.
- [ ] STILL-LIVE 2026-08-03: **Login keeps Origin enforcement even with `requireCsrfToken:false`.** In `validateBrowserMutationRequest`, origin findings are pushed (`:285-289`) before the `requireCsrfToken` early-return (`:295`), so login (enforce mode) still rejects missing/invalid Origin — correct for a pre-auth route that cannot carry a CSRF token yet. — not independently re-verified this pass; left open rather than flipped without a fresh citation.
- [ ] STILL-LIVE 2026-08-03: Checkout provider routes (whop/paddle/sezzle/square/authorizenet) all re-export `createCheckoutProxyHandler` which is `mode:"enforce"` and forwards the session cookie if present. Sound. — not independently re-verified this pass; left open rather than flipped without a fresh citation.

### Phase 5 — Gaps & Risks

- [ ] Assess & close: **Inconsistent CSRF posture** across the admin surface (audit/none) vs the auth surface (enforce) is the main systemic risk (M1/M2). The whole thing leans on SameSite=Lax + backend checks for admin mutations. — genuine open gap, needs a security-lane decision; left open.
- [ ] Assess & close: **Input validation is hand-rolled**, no schema library. Adequate for the current thin proxies but easy to drift as routes grow; backend is the real validation authority. — genuine open gap/recommendation; left open.
- [ ] Assess & close: **Backend coupling**: nearly every meaningful behavior depends on `/backend/*`. Correctness of tenancy, billing, workflow, webhook, and integration logic is NOT verifiable from this surface and must be reviewed in the Micronaut backend (single-JVM, out of scope here). — genuine scope boundary; left open, needs backend-lane review.
- [ ] Assess & close: Could not confirm whether the `app-route-state` subapp proxy (L3) is fully dev-gated in production builds. — genuine open unknown; left open, needs runtime/production verification this pass could not do.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/strategy-and-assessments/business-logic-review/app-shell-core.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
