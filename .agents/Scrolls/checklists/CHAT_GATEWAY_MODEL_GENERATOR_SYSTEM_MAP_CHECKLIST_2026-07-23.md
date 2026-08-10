---
status: active
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md
source-basename: chat-gateway-model-generator-system-map.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/CHAT_GATEWAY_MODEL_GENERATOR_SYSTEM_MAP_QUEUE_CHECKLIST.md
burn-phase: 4
burn-phase-label: Deep book
burn-phase-set: 2026-07-23
---


# CHAT_GATEWAY_MODEL_GENERATOR_SYSTEM_MAP — execution checklist

Source report: `chat-gateway-model-generator-system-map.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Chat Gateway and Model Generator System Map — sections: Summary; Boundary Map; Flow Map; Generator Task Inventory; Chat-Gateway Consumption Points; Expected vs Actual; Verification Findings; Recommended Next Actions.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/archive/checklists/app-shell-chat-gateway-separation-checklist.md` — 63/63 done (100%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/chat-gateway-cleanup-checklist.md` — 10/15 done (67%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/legacy/chat-gateway/chat-gateway-cleanup-checklist.md` — 4/10 done (40%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Summary

- [ ] Assess & close: Chat-gateway has 23 checked-in Airtable CRM client model files under `chat.gateway.integrations.airtable.client.crm`.
- [ ] Assess & close: Chat-gateway does not currently have a committed `chat.gateway.generated` tree.
- [ ] Assess & close: The backend CRUD generator expects `services/sandbox/model-management/generator/src/main/kotlin/generated/models`, but that input tree is currently absent.
- [ ] Assess & close: `tools/model-inventory/out/inventory.json`, the default input for the TypeScript-inventory-to-Kotlin generator, is also absent.

### Phase 3 — Boundary Map

- [ ] Assess & close: Apps must not import services directly.
- [ ] Assess & close: Subapps must not import each other directly.
- [ ] Assess & close: Generated clients/contracts should be preferred over duplicated hand-written shapes.
- [ ] Assess & close: Chat-gateway-specific runtime code should stay in chat-gateway; app-shell shared surfaces should stay in app-shell.
- [ ] Assess & close: The sandbox model-management workspace should not become a runtime dependency of chat-gateway.

### Phase 4 — Chat-Gateway Consumption Points

- [ ] Assess & close: `chat.gateway.integrations.airtable.client.crm.*` contains 23 model/client files.
- [ ] Assess & close: `AirtableFrontendModels.kt` imports `Inbox` from that package.
- [ ] Assess & close: `PostgresChatAppFrontendRepository.kt` imports `CommunicationMatrix` from that package.
- [ ] Assess & close: `chat.gateway.generated.support.GeneratedCrudSupport.kt`
- [ ] Assess & close: `chat.gateway.generated.<domain>.models.*`
- [ ] Assess & close: `chat.gateway.generated.<domain>.repositories.*`
- [ ] Assess & close: `chat.gateway.generated.<domain>.services.*`
- [ ] Assess & close: `chat.gateway.generated.<domain>.controllers.*`

### Phase 5 — Verification Findings

- [ ] Assess & close: `bun run --cwd services/chat/chat-gateway check-types`
- [ ] Assess & close: Result: success.
- [ ] Assess & close: Duration: about 3 minutes 24 seconds.
- [ ] Assess & close: Notes: Kotlin emitted existing unchecked-cast and annotation-target warnings in enrichment, Mailgun, and Pipedrive code.
- [ ] Assess & close: `./gradlew :generator:generateBackendCrudFromGeneratedModels -PappArgs="--dry-run"` from `services/sandbox/model-management`
- [ ] Assess & close: Result: failed before planning.
- [ ] Assess & close: Reason: `Backend CRUD config not found: services/sandbox/model-management/generator/src/main/resources/backendcrud/core-domains-config.json`.
- [ ] Assess & close: Interpretation: the Gradle task sets `workingDir = rootDir.parentFile.parentFile`, which resolves to the repo `services` directory for this workspace, while the CLI defaults appear to assume repo-root-relative paths.

### Phase 6 — Recommended Next Actions

- [ ] Assess & close: Decide whether `generateBackendCrudFromGeneratedModels` is an active path or a parked experiment. If active, fix the Gradle task working directory or CLI default paths before asking engineers to run it.
- [ ] Assess & close: Restore or generate the TypeScript model inventory input, then run `generateKotlinModelsFromTsInventory` to create `generated.models`.
- [ ] Assess & close: Re-run backend CRUD generation in dry-run mode and review the planned `chat.gateway.generated` routes, auth policy, and migration before allowing writes.
- [ ] Assess & close: Document the Airtable CRM client regeneration command and source snapshot. The checked-in files are consumed by chat-gateway, but their current provenance is not obvious from local docs.
- [ ] Assess & close: Keep chat tool route contracts in `@wa-aas/chat-contracts` as planned by the accepted Node-tools ADR, instead of duplicating tool-run envelopes in frontend code.

### Phase 7 — Open Questions

- [ ] Assess & close: Is backend CRUD generation intended to become production chat-gateway code, or should it remain a sandbox planning aid?
- [ ] Assess & close: Which process is supposed to create `tools/model-inventory/out/inventory.json`?
- [ ] Assess & close: Are the checked-in Airtable CRM client models generated from live Airtable metadata, a stored schema snapshot, or a local checked-in source pack?
- [ ] Assess & close: Should generated CRUD endpoints live under `/backend/generated/...` long term, or should each promoted domain own explicit route contracts before production exposure?

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/chat-gateway-model-generator-system-map.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
