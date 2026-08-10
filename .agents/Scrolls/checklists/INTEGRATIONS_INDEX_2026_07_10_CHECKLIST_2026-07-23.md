---
status: active
source-report: .agents/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md
source-basename: INTEGRATIONS_INDEX_2026-07-10.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3
queued-from: .agents/Scrolls/checklists-queue/INTEGRATIONS_INDEX_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# INTEGRATIONS_INDEX_2026_07_10 — execution checklist

Source report: `INTEGRATIONS_INDEX_2026-07-10.md` (`.agents/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Integrations Index — WA-AAS — sections: 1. Payments & billing; 2. Realtime & messaging channels (chat); 3. Email; 4. CRM sync, scheduling & enrichment; 5. Data / Finance sourcing; 6. AI / LLM; 7. Analytics & server-side conversions; 8. Infrastructure & storage.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 10. App-level integration surfaces (unique to one app)

- [ ] Assess & close: **Live buyer payments:** Square (default) + Authorize.Net + NMI, one active per site via `LEADCARAVAN_PAYMENT_PROVIDER` / `site_payment_provider_settings`, consumed by the leadcarvan site; wallets ride on Square.
- [ ] Assess & close: **Stripe** = merchant payfac for finance-app (gated on creds).
- [ ] Assess & close: **Chat channels** (Ably + ~12 messaging providers), **email** (Mailgun/Gmail), **CRM sync** (7 BETA CRMs + Calendar + enrichment), **LLM** (OpenAI/Gemini/Claude), and **conversions** (Meta/GA4/TikTok) are all PRODUCTION-tier backend integrations in `services/chat` and `services/App-Shell`.
- [ ] Assess & close: **Shell-shared UI** = department-chat, hotkeys, realtime, notifications, global search.

### Phase 3 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/INTEGRATIONS_INDEX_2026-07-10.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
