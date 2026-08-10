---
status: active
source-report: .agents/reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md
source-basename: INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5
queued-from: .agents/Scrolls/checklists-queue/INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_QUEUE_CHECKLIST.md
burn-phase: 1
burn-phase-label: Cream — burn first
burn-phase-set: 2026-07-23
---


# INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10 — execution checklist

Source report: `INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md` (`.agents/reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Integrations: API vs MCP — Completion Assessment — sections: TL;DR; MCP — detail; API — completion matrix; Readiness tiers (canonical — IntegrationHealthController.kt); Bottom line.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md` and confirm which findings are still true in the current repo.
  - Evidence 2026-07-26: compared the report against `IntegrationHealthController.kt`, `ChatIntegrationProviderCatalog.kt`, `ChatIntegrationRuntimeCredentialsService.kt`, `ChatIntegrationManualSyncRegistry.kt`, `external-api-handler`, `external-mcp-handler`, `ChatToolRunService.kt`, `ServiceRunHandlers.kt`, App Shell integration contracts, CRM ops planner logic, CRM automation MCP step validation, signal connector registry, DaVinci Resolve MCP tooling, and current object-storage source.
- [x] Decide scope: execute / partially execute / retire the report (record the decision here).
  - Decision 2026-07-26: partially execute as a source-backed status refresh. Created `.agents/knowledge-base/Scrolls/indexes/INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md`; live API/provider/MCP runtime proof remains out of scope for this pass.

### Phase 2 — TL;DR

- [x] Assess & close: **API integrations: broad and genuinely deep.** ~30 live integrations, all **hand-rolled REST/HTTP clients** (no official vendor SDKs anywhere). Messaging/comms are the most mature (full two-way bridges); payments are the thinnest (single-charge clients).
  - Evidence 2026-07-26: current chat catalog has 155 provider IDs, 153 credential-enabled providers, 19 runtime-default providers, 13 production-visible chat/realtime providers, 12 outbound bridges, 10 inbound chat webhooks, 5 delivery-status providers, and 12 manual-sync providers. The broad API finding remains directionally true, but R2/S3 is no longer policy-only because `AssetObjectStorage.kt` now contains local-dev and S3-compatible adapters.
- [x] Assess & close: **MCP integrations: none in product code.** Nothing implements or consumes Model Context Protocol. The `@modelcontextprotocol/sdk` in the lockfile is transitive-only (via `openclaw` dev tool + `@google/genai` optional peer). The name `external-mcp-handler` is **aspirational** — it's a planner CLI that *generates MCP-shaped design artifacts* but runs no server. The chat-gateway `ChatToolRunService` is a bespoke function-calling runner, explicitly **not** MCP.
  - Evidence 2026-07-26: refined, not accepted verbatim. Product-provider MCP remains planned/scaffolded rather than live; `external-mcp-handler` is still a planner/scaffolder and `ChatToolRunService` is still not MCP. However, a repo-owned local Codex DaVinci Resolve MCP stdio bridge now exists under `services/App-Shell/scripts/tools`, so the blanket "none anywhere" wording is stale.

### Phase 3 — Readiness tiers (canonical — IntegrationHealthController.kt)

- [x] Assess & close: **PRODUCTION (13):** ably, twilio, bland-ai, mailgun, slack, telegram, discord, teams, google-calendar, square, sezzle, paddle, authorize-net.
  - Evidence 2026-07-26: `IntegrationHealthController.kt` still declares these 13 production providers.
- [x] Assess & close: **BETA (8):** hubspot, salesforce, pipedrive, plaid, shopify, zendesk, intercom, gohighlevel.
  - Evidence 2026-07-26: `IntegrationHealthController.kt` still declares these 8 beta providers.
- [x] Assess & close: **STUB (1 catch-all):** `generic-provider-catalog` — every provider without dedicated runtime.
  - Evidence 2026-07-26: `IntegrationHealthController.kt` still declares the catch-all stub provider.

### Phase 4 — Bottom line

- [x] Assess & close: **API depth ranking:** comms/messaging (full two-way) > enrichment/conversions/calendar/Cloudflare (full) > CRM (one-way pull) > payments (single-charge/webhook-only) > Airtable-runtime/R2 (disabled/policy).
  - Evidence 2026-07-26: ranking remains mostly useful, with one correction: R2/S3 asset storage now has source-backed object-store adapter code, but no live bucket proof was run.
- [x] Assess & close: **Biggest API gaps to close:** payment refund/void/capture (Square/Authnet/NMI), Authnet+NMI webhook verifiers, Stripe payout/dispute-close ingestion (logic already written), Plaid Link onboarding, CRM pagination (Pipedrive/GHL/Shopify) and two-way write-back, R2/S3 object-store client.
  - Evidence 2026-07-26: retained payment/CRM/live-proof gaps, removed "R2/S3 object-store client" as a current source gap, and added stale `external-mcp-handler` invocation-path drift as a new source gap.
- [x] Assess & close: **MCP:** nonexistent as a wired integration; only a planner CLI and a non-MCP tool-runner exist today.
  - Evidence 2026-07-26: product-provider MCP remains unwired; local DaVinci Resolve MCP is now tracked separately as a repo tool, and CRM/App Shell MCP references are planned or dry-run planner surfaces.

### Phase 5 — Wrap-up

- [x] Verify the executed changes with the smallest relevant checks.
  - Evidence 2026-07-26: `git diff --check -- .agents/knowledge-base/Scrolls/indexes/INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md .agents/reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md .agents/Scrolls/checklists/INTEGRATIONS_API_VS_MCP_COMPLETION_2026_07_10_CHECKLIST_2026-07-23.md` passed; `bun run --cwd services/chat/chat-service/external-mcp-handler test:unit` passed; `bun run --cwd services/chat/chat-service/external-mcp-handler smoke` passed; `bun run index:check:write` passed after escalated rerun and registered `INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md` as green 16/16 in `.agents/INDEX.md`.
- [x] Update `.agents/reports/platform-and-devops/INTEGRATIONS_API_VS_MCP_COMPLETION_2026-07-10.md` so it reflects reality (or mark it retired).
  - Evidence 2026-07-26: added a supersession note pointing to `.agents/knowledge-base/Scrolls/indexes/INTEGRATION_API_MCP_STATUS_INDEX_2026-07-26.md` and documenting current source corrections.
- [x] Run `bun run report:master-chief` and confirm this report is no longer ⚪.
  - Evidence 2026-07-26: `bun run report:master-chief` passed after escalated rerun and refreshed `.agents/Scrolls/indexes/REPORT_DOC_INDEX.md`; the report moved from untracked/white to yellow. After the final refresh, it is yellow at 13/16 because the generated verifier follow-up rows below remain intentionally open.

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line 59: Assess & close: **API depth ranking:** comms/messaging (full two-way) > enrichment/conversions/calendar/Cloudflare (full) > CRM (one-way pull) > pa... (missing path: single-charge/webhook-only)
- [ ] Recheck verifier Unknown for line 63: Assess & close: **MCP:** nonexistent as a wired integration; only a planner CLI and a non-MCP tool-runner exist today. (no static path or code token evidence)
- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: app shell, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
