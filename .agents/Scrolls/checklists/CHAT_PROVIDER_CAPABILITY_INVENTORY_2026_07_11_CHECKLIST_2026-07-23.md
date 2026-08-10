---
status: active
source-report: .agents/reports/app-chat/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md
source-basename: CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026_07_11_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# CHAT_PROVIDER_CAPABILITY_INVENTORY_2026_07_11 — execution checklist

Source report: `CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md` (`.agents/reports/app-chat/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat App Provider-Capability Inventory (source-verified) — sections: Authoritative source files; Fully-wired chat channels (catalog + runtime default + controller + bridge + directory sync + frontend allow); KEY FINDING — infobip is backend-complete but frontend-unreachable; Secondary findings; Tail (~133 other catalog IDs).
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Authoritative source files

- [ ] Assess & close: Catalog: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt` (155 provider IDs in `providerIds`, lines 45–201)
- [ ] Assess & close: Runtime defaults: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationRuntimeCredentialsService.kt` (`defaultsFor`, lines 100–281)
- [ ] Assess & close: Backend production-visible source of truth: `ChatIntegrationProviderCatalog.kt:307` (`productionVisibleProviderIds = outboundBridgeProviderIds + "ably"`)
- [ ] Assess & close: Frontend production allowlist: `apps/chat-app/src/app/chat-config.ts:53-66` (`CHAT_PRODUCTION_BRIDGE_PROVIDER_IDS`)
- [ ] Assess & close: Frontend facade route allowlist: `apps/chat-app/src/app/api/backend/route-policy.ts:58` (`chat-outbound-message`)
- [ ] Assess & close: Owning module: `chat-gateway-service` (`module-catalog.yml:197-202`, owner `messaging-team`)

### Phase 3 — KEY FINDING — infobip is backend-complete but frontend-unreachable

- [ ] Assess & close: `apps/chat-app/src/app/chat-config.ts` — 0 matches for `infobip`.
- [ ] Assess & close: `apps/chat-app/src/app/api/backend/route-policy.ts` — 0 matches for `infobip`.

### Phase 4 — Secondary findings

- [ ] Assess & close: **gmail / microsoft-mail internal inconsistency:** `defaultsFor` has real branches for both (`RuntimeCredentialsService.kt:166-175`), but the catalog's own `runtimeDefaultsProviderIds` set (what `capabilitiesFor()` reads) omits them — the capability flag disagrees with the function it describes. Both are manual-sync-only providers (`ChatIntegrationManualSyncCatalog.kt:29-30`), no chat bridge.
- [ ] Assess & close: **whop (by design, not a bug):** has `WhopWebhookController.kt` but is NOT a catalog provider ID — it appears only in the comment at `Catalog.kt:245` listing payment/commerce webhooks (square, paddle, sezzle, authorizenet, whop) that are *intentionally excluded* from `inboundWebhookProviderIds` because they are not chat-channel ingestion. So `supportsProvider("whop")=false` is correct.
- [ ] Assess & close: **Payment/voice piggybackers:** `bland-ai` (voice), `square`/`authorizenet`/`paddle`/`sezzle`/`stripe` (payments), `plaid` (finance) sit in the catalog with real runtime defaults/controllers but are not chat channels. Confirms the catalog is a general integration registry, not chat-only.
- [ ] Assess & close: **`instagram`/`facebook`** are explicitly in `unsupportedPlannedProviderIds` (`Catalog.kt:316-319`) — planned, credential storage excluded.

### Phase 5 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/CHAT_PROVIDER_CAPABILITY_INVENTORY_2026-07-11.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
