---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/client-dns-onboarding-runbook.md
source-basename: client-dns-onboarding-runbook.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4
queued-from: .agents/Scrolls/checklists-queue/CLIENT_DNS_ONBOARDING_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# CLIENT_DNS_ONBOARDING_RUNBOOK — execution checklist

Source report: `client-dns-onboarding-runbook.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/client-dns-onboarding-runbook.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Client DNS Onboarding Runbook — sections: Phases; Activation.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md` — 0/40 done (0%), name-overlap score 3
- ⚠️ **Possible existing coverage:** the top related checklist overlaps strongly. Triage may conclude this queue item should merge into it instead of running standalone.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/client-dns-onboarding-runbook.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track (strong overlap — consider merging instead)
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Phases

- [ ] Assess & close: Subdomain onboarding is the default.
- [ ] Assess & close: Customer points `app.client.com` or `go.client.com` to `CLOUDFLARE_SAAS_CNAME_TARGET`.
- [ ] Assess & close: App-Shell provisions the Cloudflare custom hostname and shows ownership / SSL validation records.
- [ ] Assess & close: App-Shell binds the verified hostname to one published front-end preview.
- [ ] Assess & close: Apex onboarding is gated.
- [ ] Assess & close: Require the apex/full-DNS checklist before provisioning.
- [ ] Assess & close: Customer uses ALIAS, ANAME, flattened CNAME, or Cloudflare CNAME flattening to target the same SaaS hostname.
- [ ] Assess & close: Full DNS delegation is managed service only.

### Phase 3 — Activation

- [ ] Assess & close: Confirm `company_custom_domains.status = active` and `ssl_status = active`.
- [ ] Assess & close: Confirm `purpose = landing_page`.
- [ ] Assess & close: Bind `front_end_preview_id` or `share_token` to a published preview.
- [ ] Assess & close: Verify the public hostname returns the preview through `/backend/front-end/public/custom-domain`.

### Phase 4 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/client-dns-onboarding-runbook.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
