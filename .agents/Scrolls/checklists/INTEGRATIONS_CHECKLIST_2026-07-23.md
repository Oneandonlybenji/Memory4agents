---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/INTEGRATIONS.md
source-basename: INTEGRATIONS.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/INTEGRATIONS_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# INTEGRATIONS — execution checklist

Source report: `INTEGRATIONS.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/INTEGRATIONS.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat Gateway Integrations Inventory — sections: 1) Integration source of truth; 2) Current counts; 3) Generic integration controller surface; 4) Status and validation model; 5) Supported provider IDs (supportedIntegrationProviderIds); 6) Credential-enabled provider IDs (credentialEnabledProviderIds); 7) Channel directory provider IDs; 8) Dedicated integration controllers (provider-specific).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/INTEGRATIONS.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — 1) Integration source of truth

- [ ] Assess & close: `supportedIntegrationProviderIds`: canonical list of provider IDs returned by integration settings.
- [ ] Assess & close: `credentialEnabledProviderIds`: IDs that accept credentials via `/backend/chat/settings/integrations/{providerId}/credentials`.
- [ ] Assess & close: `channelDirectoryProviderIds`: provider IDs that participate in channel directory snapshot generation.
- [ ] Assess & close: `integrationStatuses(session)` composes the full integration status list by calling one status method per supported provider.

### Phase 3 — 2) Current counts

- [ ] Assess & close: Supported provider IDs: **150**
- [ ] Assess & close: Credential-enabled IDs: **150** (same set as supported)
- [ ] Assess & close: Channel directory IDs: **24**
- [ ] Assess & close: Status method coverage: **150** provider-status methods in `integrationStatuses(...)`
- [ ] Assess & close: Generic integration controller (`ChatController`): handles all provider-scoped settings/credential/runtime/manual-sync actions.
- [ ] Assess & close: Dedicated integration controllers: **14 supported providers**

### Phase 4 — 3) Generic integration controller surface

- [ ] Assess & close: `GET /backend/chat/settings/integrations`
- [ ] Assess & close: `GET /backend/chat/settings/integration-management`
- [ ] Assess & close: `POST /backend/chat/settings/integrations/{providerId}/credentials`
- [ ] Assess & close: `GET /backend/chat/settings/integrations/{providerId}/runtime`
- [ ] Assess & close: `POST /backend/chat/settings/integrations/{providerId}/credentials/delete`
- [ ] Assess & close: `POST /backend/chat/settings/permissions/{providerId}`
- [ ] Assess & close: `POST /backend/chat/settings/manual-sync`
- [ ] Assess & close: `POST /backend/chat/settings/custom-webhooks`

### Phase 5 — 4) Status and validation model

- [ ] Assess & close: Every supported provider has a status method and a defined status `id` used in UI/runtime payloads.
- [ ] Assess & close: Status payloads are based on credential presence (missing/ready), with provider-specific configured detail text.

### Phase 6 — 8) Dedicated integration controllers (provider-specific)

- [ ] Assess & close: base path: `/backend/ably`
- [ ] Assess & close: endpoint(s): `GET /token`
- [ ] Assess & close: base path: `/backend/airtable`
- [ ] Assess & close: endpoint(s): `GET /sync`, `GET /sync/{baseId}`, `POST /import-cache`
- [ ] Assess & close: base path: `/backend/crm`
- [ ] Assess & close: base path: `/backend/chat-app`
- [ ] Assess & close: base path: `/backend/projects`
- [ ] Assess & close: base path: `/backend/authorizenet`

### Phase 7 — 9) Coverage status summary

- [ ] Assess & close: `supportedIntegrationProviderIds` has **150** providers and all are represented by status methods in `ChatService`.
- [ ] Assess & close: Only **14** of those providers have dedicated integration controllers (`ably`, `airtable`, `authorizenet`, `discord`, `imessage`, `linkedin`, `mailgun`, `paddle`, `sezzle`, `slack`, `square`, `teams`, `telegram`, `twilio`, `whatsapp`, `x`).
- [ ] Assess & close: The remaining providers are **not** separately wired via dedicated controllers; they are still available through the generic settings/runtime/credential endpoints in `ChatController`.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/INTEGRATIONS.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
