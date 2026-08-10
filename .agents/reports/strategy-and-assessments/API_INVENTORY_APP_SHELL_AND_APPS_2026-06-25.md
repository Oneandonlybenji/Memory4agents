# API Inventory — App Shell & All Apps

**Date:** 2026-06-25
**Scope:** Every HTTP API surface across the WA-AAS monorepo — the Next.js app-shell BFF layer and the Micronaut backend controllers behind all product apps (chat, CRM, projects, product, finance, game, tech, legal, creative, customer-success).
**Method:** Static inventory via 5 parallel exploration passes over `apps/**/api/**/route.ts` and every `@Controller` under `services/**`. Counts are source-derived (excludes `.next/` build artifacts and test fixtures).
**Supersedes/extends:** `API_ARCHITECTURE_AND_INVENTORY_REPORT_2026-06-18.md` (same lane).

---

## 0. Corrections & deployment addendum (post-verification, 2026-06-25)

After the initial static pass, follow-up verification corrected three claims below. **These corrections take precedence over the body where they conflict.**

1. **Rate limiting EXISTS (was "unconfirmed / edge-only").** `services/App-Shell/.../http/ratelimit/` provides `ApiRateLimitFilter`, an `@ServerFilter("/backend/**")` that fronts the entire backend surface (incl. anonymous routes), plus `ApiRateLimiter`, `RateLimitStore`, and `ApiRateLimitAlertService`. §7's "no visible rate-limiting" is wrong; the open question is *coverage by deploy topology*, not existence.

2. **`platform-events` is partially open — and `/recent` is the real concern.** `GET /strategy`, `GET /health`, and `GET /recent` carry **no** `@SessionTokenValue` (only `POST` does). `getRecentEvents(limit)` passes **no org/workspace scope** to the service → it returns platform-wide recent events to unauthenticated callers. Confirm `PlatformEventRecentEventsResponse` carries no tenant-identifying data; if it does, this is a real cross-tenant exposure, not a hypothetical.

3. **Deployment ≠ "real code." ~230 endpoints are built but NOT deployed.** The only web entrypoint (`fun main`) is `services/chat/chat-gateway/.../Application.kt`. Its `settings.gradle.kts` includes `app-shell`, `customer-success-service`, `legal-service`, `product-service`, `tech-service`, `game-service` — but **not** `crm-service` (`services/crm`) nor `project-management-service` (`services/project-management`). Those two modules have no `main`, are in no `include`, and are not a dependency of anything deployed. Therefore:
   - The **CRM invoicing/outreach/notes/sending-domains/telephony/email** controllers (~95 endpoints, `services/crm`) and the **entire Project-Management write surface** (~135 endpoints, `services/project-management`) are **compiled in isolation but unreachable in the running backend** (extracted-but-not-wired refactor state — see settings.gradle comment "modules extracted from app-shell").
   - The **live** CRM/Projects surface is a *different* set of controllers that live **inside chat-gateway** (`AirtableCrmFrontendController`/`...ResourceController` = contacts/companies/deals CRUD; `AirtableProjectsFrontendController` = read-only projects/tasks). Those **are** deployed.
   - Net: §3.3's "All Real" verdict is true at the *code* level but misleading at the *deployment* level for CRM-service and Project-Management. Treat their endpoint counts as **build-only until wired**.

---

## 1. Executive summary

The platform exposes **~870 HTTP endpoints** across two tiers:

| Tier | What | Endpoints |
| --- | --- | --- |
| **Edge / BFF** | Next.js route handlers in `apps/app-shell-app` (+2 in customer-success-app) | **~64** |
| **Backend** | Micronaut `@Controller` endpoints across `services/**` | **~805** (114 controllers; raw `@Get/@Post/...` annotation count is 974 incl. test/helper code) |

**Architecture in one line:** The app-shell is a **Backend-for-Frontend (BFF)**. The browser talks to Next.js routes (`/api/*`), which apply CSRF + bot protection and proxy to the Micronaut backend at `/backend/*` via `apps/app-shell-app/src/lib/api/micronaut.ts`. The product apps (`chat-app`, `crm-app`, `finance-app`, etc.) ship **zero route handlers of their own** — they are rendered surfaces hosted by the shell and reach data through the shell's proxy + the `/backend/*` controllers.

**Maturity:** The surface is overwhelmingly **real and DB-backed**, not mocked. Across ~805 backend endpoints only a handful are stubs (see §6). The biggest domains by endpoint count are **Finance** (~49, in the App-Shell service), **CRM** (~95 in `services/crm` + more in chat-gateway), **Project-Management** (~135), and **Creative** (~100).

**Top risks (detail in §7):**
1. **Hardcoded admin identity** — `CrmPermissionsAdminController` (App-Shell backend) gates admin actions on a literal email `benjilee94@gmail.com` instead of role-based auth.
2. **No visible rate-limiting** on public/anonymous endpoints (booking, lead-capture, payments config, chat widget) beyond login throttling.
3. **Several fully-open backend endpoints** (`/backend/platform-events/*`, public Lead-Caravan surfaces) — by design, but worth confirming they leak no tenant data.

---

## 2. Edge / BFF layer — `apps/app-shell-app` (Next.js, ~64 endpoints)

The shell's `/api/*` handlers are the only HTTP surface the browser hits directly. Almost all are thin proxies to `/backend/*` with auth/CSRF guards added.

| Area | Endpoints | Backing | Auth |
| --- | --- | --- | --- |
| **Auth & session** | 11 (`login`, `signup`, `logout`, `csrf`, `verify-email`, `forgot/reset-password`, `resend-confirmation`, `verify-login-code`, `mobile-token`, `identity/session`) | Proxy → `/backend/auth/*`; control-plane lib | CSRF double-submit on mutations; Turnstile bot-check on login/signup; signup enumeration-resistance timing |
| **Checkout & payments** | 6 (`authorizenet`/`paddle`/`square`/`sezzle`/`whop`/`offer/[recordKey]` checkout) | Proxy → backend checkout | Session optional (anonymous checkout allowed); CSRF guard |
| **Workspace & registry** | 4 (`registry`, `dashboards/export`, `dashboards/events`, `app-route-state`) | control-plane-services lib | Session cookie **or** Bearer token override (mobile) |
| **Admin & control plane** | 8 (`control-plane`, `feature-flags`, `permissions`, `search`, `services/*`) | control-plane lib | `getAdminAccessContext()` → 403 |
| **Cloudflare infra (admin)** | 6 (`status`, `zones`, `tunnel`, `dns-records`, `site-domains`, `sync-core`) | Cloudflare API w/ stored creds | Admin; remote tunnel writes env-gated |
| **Webhooks & workflows (admin)** | 7 (`webhooks/retry`, `workflows/rerun`, `workflows/runs|triggers`, `webhooks/retry-policy|deliveries|destinations`) | control-plane lib | Admin |
| **Chat plugins** (Claude / Gemini / OpenAI) | ~15 (manifests, OpenAPI spec, tools, chats, integrations) | Static manifests + proxy → `/backend/chat/*` | Manifests public; tool calls session-gated |
| **Infra/observability** | 1 (`csp-report`) | Logs only (redacts secrets) | Open (CSP report-uri) |
| **customer-success-app** | 2 (`auth/[...path]` catch-all proxies → app-shell origin) | Proxy | Forwards cookies/origin |

**Notable BFF security properties (good):** `withBrowserMutationProtection` (CSRF) on all mutations; Turnstile gating; PKCE for mobile token exchange; CSP-report parameter redaction; Bearer-token override path for non-browser clients.

---

## 3. Backend layer — Micronaut controllers (`services/**`, ~805 endpoints)

All backend routes are namespaced under **`/backend/*`** and (with documented exceptions) authenticate via the `@SessionTokenValue` annotation → `AuthenticatedSessionResolver.requireSession(...)`. Per-resource read/write/manage authorization is enforced in the service layer (e.g. `AirtableCrmFrontendAccessService`, `ProjectsAccessPolicy`, `CreativeAccessPolicy`).

### 3.1 App-Shell service — `services/App-Shell/app-shell` (39 controllers, ~173 endpoints)

The platform core. Hosts identity, billing, **finance**, platform eventing, artifacts, service-runs, and the public Lead-Caravan/booking surface.

| Domain | Base path(s) | ~Count | Notes |
| --- | --- | --- | --- |
| Auth & identity | `/backend/auth/*` | 12 | login, signup, password, email/phone verification, account delete |
| Session & MFA | `/backend/session/*` | 10 | device list, logout-others, TOTP setup/enable, recovery codes |
| Profile & onboarding | `/backend/profile/*`, `/backend/user-preferences/*` | 16 | onboarding draft/progress/survey, GDPR data export, security prefs |
| Team & org | `/backend/team/*` | 6 | invitations, role updates (imperative role checks in service) |
| Agency (multi-tenant) | `/backend/agency/*` | 5 | parent/child orgs, "act-as" audit trails |
| Billing | `/backend/organization-billing/*` | 3 | plan/usage; `repair` op |
| **Finance** | `/backend/finance/*` | **~49** | accounting (close, roll-forward, reconciliation, statements), tax workspaces & docs, planning/budgets, **issued cards** (freeze/activate/terminate/spend-controls), expense approvals, report exports. Ingestion/webhooks are **token-gated** (`X-Finance-Ingest-Token`), not session. `private, no-store` cache headers. |
| Org settings & domains | `/backend/company-settings/*`, `/backend/domain-management/*` | 13 | email-domain DNS (SPF/DKIM), custom-domain provisioning + landing-page bind |
| Assets & artifacts | `/backend/assets/*`, `/backend/artifacts/*` | 9 | signed-URL uploads, lifecycle review→published, ref-resolution w/ scope check |
| Service runs & ops | `/backend/service-runs/*`, `/backend/crm/review-queue/*` | 7 | run orchestration, retries, CRM review queue |
| CRM forms & workflow outbox | `/backend/crm/forms`, `/backend/crm/admin/permissions`, `/backend/workflows/outbox/*` | 13 | ⚠️ permissions admin hardcodes an email (see §7) |
| App domains / integration health / platform events | `/backend/app-domains`, `/backend/integrations/health`, `/backend/platform-events/*` | 6 | `platform-events` strategy/health/recent are **open** |
| Memory / AI context | `/backend/memory/*` | 6 | short/long-term memory, fact promotion/retraction |
| **Front-end & booking (PUBLIC)** | `/backend/front-end/public/*`, `/backend/square/webhook` | ~21 | Lead-Caravan niches/availability/**bookings**/inquiries/quiz/estimate/payments. Open by design; bookings race-safe via DB unique index; Square webhook HMAC-verified |
| Sandbox & org-admin | `/backend/sandbox/*`, `/backend/organization-admin/*` | 13 | security-events, telemetry, support-lookup, dead-letter, scheduled-jobs |
| Tracking & dev | `/backend/tracking/*`, `/backend/dev/mail` | 6 | dev-mail guarded by `@Requires(env=["dev"])` |

### 3.2 Chat service — `services/chat/chat-gateway` (33 controllers, ~180 endpoints)

Despite the name, this service **also hosts the live CRM and Projects read/write surface** (data loaded from Postgres snapshots, not live Airtable — Airtable sync is disabled/410).

| Domain | Base path(s) | ~Count | Notes |
| --- | --- | --- | --- |
| Core chat & messaging | `/backend/chat/*`, `/backend/ably` | ~45 | rooms/chats/messages/comments, conversation-control approval workflow, Ably realtime tokens |
| SMS & voice (Twilio) | `/backend/twilio/*`, `/backend/whatsapp/*` | ~35 | calls, voice tokens, call supervision, webhooks (HMAC-verified) |
| Messaging platforms | `/backend/slack|messenger|telegram|discord|teams/*` | ~20 | owner-scoped inbound webhooks; ⚠️ Discord/Teams inbound have no signature check |
| Email channels | `/backend/mailgun/*`, `/backend/infobip/*` | ~14 | inbound threading, delivery tracking (signature/secret-verified) |
| Social | `/backend/x`, `/backend/linkedin`, `/backend/imessage/*` | ~6 | LinkedIn posting; iMessage relay |
| Payments (webhook-only) | `/backend/authorizenet|paddle|square|sezzle|whop/webhook` | 5 | all HMAC/signature-verified → OrderService + billing sync |
| Integrations | `/backend/google-calendar/*`, `/backend/bland-ai`, `/backend/airtable/*` | ~12 | Google Calendar OAuth; **Airtable disabled (410)** |
| **CRM frontend** | `/backend/crm/*`, `/backend/chat-app` | ~120 | full entity CRUD (contacts/companies/properties/locations/sources/offers/deals), pipeline board, forecast, leaderboard, automations builder, enrichment, webhook management — role-gated |
| **Projects frontend** | `/backend/projects/*` | (read surface) | task model; full write surface lives in `services/project-management` |
| Public webchat | `/backend/front-end/public/lead-caravan/chat/*` | 3 | **no session auth**; visitor-ID re-derivation |

### 3.3 Domain services

| Service | Path | Controllers | ~Endpoints | Verdict |
| --- | --- | --- | --- | --- |
| **CRM** | `services/crm/crm-service` | 9 | ~95 | **Real.** Invoices (send/remind/mark-paid/void/refund/payment-link), outreach dispatch (live email/SMS), notes/tasks, sending-domains (SPF/DKIM/DMARC verify), tags/lists/segments/suppression, accounts, custom fields, telephony (WebRTC tokens, trunks, routes). Public email view/unsubscribe via token. |
| **Project-Management** | `services/project-management` | 10 | ~135 | **Real.** Projects/tasks/sprints/subtasks/dependencies/time-entries, templates, saved views, collaboration (approvals, whiteboards, mind-maps), SLA engine (some endpoints static stubs), workflow builder (versioned, optimistic-lock, dry-run/test-run/publish), RBAC, GitHub integration (PRs/Actions/worktrees), Slack/Jira/Figma OAuth, agent-run telemetry. Optimistic locking → 409 on conflict. |
| **Product** | `services/product/product-service` | 4 | ~30 | **Real.** ERP-grade: checkout (offer-aware + provider-agnostic), orders, inventory ledger/valuation/movements, procure-to-pay (POs, goods receipts), planning (MRP/ATP/suggestions), returns/RMA, backorders, allocations. |
| **Game** | `services/game/game-service` | 3 | ~47 | **Real.** Engine generate/simulate, live server-held sessions (step/save/restore), assets + bundles (system-sync via `X-Game-Ingest-Token`), economy (items, inventory, wallet, loadouts, guilds, auctions), leaderboards. |
| **Creative** | `services/creative/creative-service` | 2 | ~100 | **Real.** Campaigns, creatives (review/approval), assets/uploads, AI generation jobs (+workflows), landing-page projects (domains/verify/publish/analytics + public review tokens), video editor + render jobs, live-streaming (OAuth, RTMP, go-live/stop, metrics), audiences, conversion events. Fine-grained `CreativeAccessPolicy`. Airtable sync disabled. |
| **Customer-Success** | `services/customer-success` | 1 | ~22 | **Real.** Accounts, activity, owner transfer, onboarding milestones/templates, renewals + stage events, stakeholders, escalations, QBRs + action items, portal workspaces, feedback. |
| **Legal** | `services/legal/legal-service` | 2 | ~14 | **Real.** Contract actions; CRM documents (create/send/export/compare) + **public signing sessions** (token-gated challenge/verify/events). |
| **Tech** | `services/tech/tech-service` | 3 | ~9 | **Mixed.** TechController + ServerController (servers list/specs/caps/actions/audit) real; **`AgentWorkflowController` is a 501 stub** awaiting agent-runtime integration. |
| **Finance** | `services/finance` | 0 | 0 | **No Micronaut controllers.** A Node.js/CLI utility suite (bill-boy, token-manager, spreadsheet_2_Logic, personal-db). The user-facing finance API surface is the ~49 `FinanceController` endpoints in the **App-Shell service** (§3.1). |

---

## 4. Endpoint count by area

| Tier / Service | Controllers | ~Endpoints |
| --- | --- | --- |
| App-shell BFF (Next.js) | — | 64 |
| App-Shell backend | 39 | 173 |
| Chat-gateway (incl. CRM/Projects frontend) | 33 | 180 |
| Project-Management | 10 | 135 |
| Creative | 2 | 100 |
| CRM | 9 | 95 |
| Game | 3 | 47 |
| Product | 4 | 30 |
| Customer-Success | 1 | 22 |
| Legal | 2 | 14 |
| Tech | 3 | 9 |
| Finance (service) | 0 | 0 |
| **Total** | **~114 + BFF** | **~870** |

---

## 5. Authentication & authorization model

1. **Session (default):** `@SessionTokenValue` on backend; shell reads the session cookie and forwards it. Covers the vast majority of endpoints.
2. **Bearer-token override:** `/api/registry`, `/api/dashboards/export` accept a Bearer token for mobile/non-browser clients.
3. **Admin gating:** shell `getAdminAccessContext()` (403); backend mixes service-layer role checks and (problematically) one hardcoded email.
4. **Token-gated machine endpoints:** finance ingestion (`X-Finance-Ingest-Token`), game asset sync (`X-Game-Ingest-Token`), telephony edge (`X-WA-Telephony-Edge-Token`) — constant-time comparison observed.
5. **Webhook signatures:** payment providers + Twilio/Slack/Mailgun/Infobip/Meta verify HMAC/signature/timestamp. **Gaps:** Discord & Teams inbound rely only on owner-scoped path params.
6. **Public-by-design:** Lead-Caravan booking/inquiry/quiz/estimate/payments-config, public webchat (visitor-ID re-derivation), email view/unsubscribe + signing-session tokens, chat-plugin manifests, CSP report, `platform-events` health/strategy/recent.
7. **Resource-scoped policies:** `AirtableCrmFrontendAccessService` (CRM), `ProjectsAccessPolicy` (read/write/manage), `CreativeAccessPolicy` (read/write/publish/lifecycle/render/repair), `OperatorAccessService` (artifacts org/workspace isolation).

---

## 6. Stubs / disabled / incomplete

| Endpoint | State |
| --- | --- |
| `POST /backend/tech/agent-workflows/run` | **501 stub** — Phase-1 placeholder, no auth, awaiting agent runtime |
| `services/project-management` SLA endpoints (`/slas/assignments`, `/clocks/*`, `/breach-events`, `/reports`) | Static/stub responses inside an otherwise-real controller |
| `/backend/airtable/*` (chat) and `/backend/creative/sync-airtable` | **Disabled (410)** — data now from Postgres snapshots |
| `services/finance` | No HTTP layer (Node.js/CLI only); real finance API is in App-Shell |

Everything else inventoried is backed by real repositories/services.

---

## 7. Findings & recommendations

**High**
- **Replace the hardcoded admin email** in `services/App-Shell/.../CrmPermissionsAdminController` (`benjilee94@gmail.com`) with role/permission-based authorization. This is a single point of privileged access that bypasses the platform's own RBAC and will break for any other admin. (Note: this same email is the repo owner's — see user memory.)

**Medium**
- **Confirm rate-limiting** on anonymous endpoints: Lead-Caravan booking/inquiry/quiz/estimate, `/payments/config`, public webchat, and the chat-plugin tool endpoints. Login has throttling; the public lead-capture funnel appears to rely on upstream/edge limits only — verify those exist (Cloudflare WAF) and are tuned.
- **Add inbound signature verification for Discord & Teams** webhooks (currently owner-scoped path only) to match the Slack/Twilio/Mailgun standard.
- **Audit the open `platform-events` endpoints** (`strategy`/`health`/`recent`) to ensure `recent` cannot expose cross-tenant event payloads to unauthenticated callers.

**Low / hygiene**
- The `services/finance` directory name implies an HTTP service that doesn't exist; consider a README pointer to the App-Shell `FinanceController` to prevent the recurring "where are the finance APIs?" confusion (this report hit it too).
- Finish or clearly flag the PM SLA stub endpoints and the tech `AgentWorkflowController` so consumers don't build against 501/static responses.
- The product apps (`chat-app`, `crm-app`, …) have no local API routes by design; document this BFF pattern in each app's README so contributors don't add per-app handlers that bypass the shell's CSRF/auth guards.

---

## 8. Method & caveats

- Counts are **static, source-derived approximations**: controllers using generic `/{featureKey}` catch-alls (e.g. PM collaboration) collapse many logical resources into one route, so the true logical-endpoint count is higher than the literal annotation count in places. Raw backend `@Get/@Post/@Put/@Delete/@Patch` annotations = 974 (includes test fixtures/helpers); de-duplicated live endpoints ≈ 805.
- Not verified at runtime — no requests were issued. "Real vs stub" is judged from repository/service injection and return logic.
- `.next/` build artifacts and generated types were excluded.
