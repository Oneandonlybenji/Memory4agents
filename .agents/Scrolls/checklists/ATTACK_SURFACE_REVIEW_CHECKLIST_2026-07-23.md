---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/attack-surface-review.md
source-basename: attack-surface-review.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/ATTACK_SURFACE_REVIEW_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# ATTACK_SURFACE_REVIEW — execution checklist

Source report: `attack-surface-review.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/attack-surface-review.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** WA-AAS Attack Surface Review — sections: System Map; Controls Already Present; Highest-Risk Attack Paths; Near-Term Priority.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/attack-surface-review.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — System Map

- [ ] Assess & close: `apps/app-shell-app`: Next.js app shell, login proxy, checkout routes, CSP headers, chat-plugin API routes.
- [ ] Assess & close: Next.js subapps under `apps/*`: CRM, chat, finance, creative, project management, sandbox, tech, legal, product, and customer success.
- [ ] Assess & close: `services/chat/chat-gateway`: Micronaut/Kotlin backend under `/backend/**`.
- [ ] Assess & close: External integrations: Twilio, WhatsApp, Mailgun, Slack, Telegram, Teams, Discord, Square, Authorize.net, Paddle, Sezzle, Google Calendar, Cloudflare for SaaS, conversion APIs.
- [ ] Assess & close: Data stores: Postgres, Redis/hot store, local attachment storage, generated schema packs and imported snapshots.

### Phase 3 — Controls Already Present

- [ ] Assess & close: Backend unsafe methods under `/backend/**` have CSRF and origin validation when a session cookie is present. See `services/chat/chat-gateway/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`.
- [ ] Assess & close: Session cookies are host-scoped with `__Host-session`; CSRF cookies are `__Host-wa_aas_csrf`. See `SessionCookieService.kt`.
- [ ] Assess & close: CSRF tokens are signed and bound to the session token, with a versioned timestamp.
- [ ] Assess & close: API rate limiting is applied to `/backend/**`.
- [ ] Assess & close: Password storage uses Argon2id.
- [ ] Assess & close: Many webhook controllers validate provider signatures or shared webhook tokens.
- [ ] Assess & close: Next app shell sets CSP, HSTS in production, `nosniff`, referrer policy, and permissions policy.
- [ ] Assess & close: Public attachment download uses a separate bearer token that is hashed at rest; private authenticated downloads are scoped to uploader.

### Phase 4 — Highest-Risk Attack Paths

- [ ] Assess & close: `apps/sandbox/src/pages/core/BlogPostPage.tsx` renders `post.content` with `dangerouslySetInnerHTML`.
- [ ] Assess & close: `apps/sandbox/src/lib/pixelTracking.ts` injects runtime script content via `script.innerHTML`.
- [ ] Assess & close: The app shell CSP currently allows `'unsafe-inline'` in production.
- [ ] Assess & close: Replace unsafe HTML rendering with sanitized Markdown or a narrow HTML allowlist.
- [ ] Assess & close: Restrict tracking script injection to provider templates built from validated IDs, not arbitrary script strings.
- [ ] Assess & close: Move CSP toward nonces or hashes and remove production `'unsafe-inline'`.
- [ ] Assess & close: Add regression tests with harmless marker payloads that must render inert.
- [ ] Assess & close: Public auth mutations and tracking events are CSRF-exempt in `CsrfProtectionFilter.kt`.

### Phase 5 — Near-Term Priority

- [ ] Assess & close: Remove or constrain frontend script/HTML injection paths.
- [ ] Assess & close: Add public/token endpoint abuse controls and tests.
- [ ] Assess & close: Build the `/backend/**` route-permission matrix and negative authorization tests.
- [ ] Assess & close: Tighten upload serving and MIME validation.
- [ ] Assess & close: Add secret scanning and deployment configuration checks.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/security/attack-surface-review.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
