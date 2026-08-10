---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/cloudflare-for-saas.md
source-basename: cloudflare-for-saas.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6
queued-from: .agents/Scrolls/checklists-queue/CLOUDFLARE_FOR_SAAS_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CLOUDFLARE_FOR_SAAS — execution checklist

Source report: `cloudflare-for-saas.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/cloudflare-for-saas.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Cloudflare For SaaS — sections: Cloudflare side; Recommended hostname model; Suggested API flow; App-specific caveats; Recommended next steps.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md` — 0/40 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/cloudflare-for-saas.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Cloudflare side

- [ ] Assess & close: Add the platform zone to Cloudflare and enable Cloudflare for SaaS.
- [ ] Assess & close: Create a proxied fallback origin in the zone.
- [ ] Assess & close: Point the fallback origin at the app-shell entrypoint that currently fronts `apps/app-shell-app`.
- [ ] Assess & close: Create custom hostnames per customer using the Custom Hostnames API or dashboard.
- [ ] Assess & close: Have each customer point their hostname at the Cloudflare-provided target.
- [ ] Assess & close: Getting started:
- [ ] Assess & close: Connection details:
- [ ] Assess & close: Custom metadata:

### Phase 3 — Suggested API flow

- [ ] Assess & close: `GET /backend/company-settings/custom-domains`
- [ ] Assess & close: `POST /backend/company-settings/custom-domains`
- [ ] Assess & close: `GET /backend/company-settings/custom-domains/{customHostnameId}`
- [ ] Assess & close: `POST /backend/company-settings/custom-domains/{customHostnameId}/landing-page`
- [ ] Assess & close: `GET /backend/front-end/public/custom-domain?hostname={hostname}`

### Phase 4 — App-specific caveats

- [ ] Assess & close: `PUBLIC_APP_ORIGIN` is still used in some platform-owned flows and defaults to `https://wa-aas.com`.
- [ ] Assess & close: Outbound/legal/support copy still references `wa-aas.com` and `@wa-aas.com`.
- [ ] Assess & close: `NEXT_PUBLIC_WHOP_REDIRECT_URL` remains platform-domain driven.
- [ ] Assess & close: Apex customer domains require the client DNS risk checklist, provider-supported flattening, lowered TTL, an explicit rollback record, and a documented `www` behavior before activation.

### Phase 5 — Recommended next steps

- [ ] Assess & close: Stand up a dedicated fallback hostname such as `edge.wa-aas.com`.
- [ ] Assess & close: Decide whether customer domains should only brand the app shell or also drive auth emails, checkout return URLs, and plugin manifests.
- [ ] Assess & close: Add delete / rotate flows for retired custom hostnames.
- [ ] Assess & close: Add background reconciliation if you want Cloudflare status updates without a UI page load.

### Phase 6 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/cloudflare-for-saas.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
