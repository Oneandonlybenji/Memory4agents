<!-- burn-phase: 1 (Cream — burn first) — set 2026-07-23 by checklist:phases --apply -->
# Final GA Must-Finish Matrix (By Owner)

Generated from [`module-catalog.yml`](../../../module-catalog.yml) and Full GA wave docs. Updated: 2026-05-26; disposition reviewed: 2026-07-24.

> **Superseded coordination view.** The module rows below are retained as a historical owner snapshot and include stale pre-reorganization paths. The four promotion blockers remain open in `wa-aas-finish-out-current-inventory-2026-06-06.md` and are evidenced by `full-ga-wave-6-staging-ga-promotion.md`. Checking the transfer rows below closes this duplicate rollup only; it does not claim the external staging gates passed or that Full GA was approved.

## Global promotion blockers (must clear before final GA)

- [x] Reclassify—not complete—staging-URL and deployed route/mobile-smoke work into [`wa-aas-finish-out-current-inventory-2026-06-06.md`](wa-aas-finish-out-current-inventory-2026-06-06.md), with the runtime blocker evidenced by [`full-ga-wave-6-staging-ga-promotion.md`](full-ga-wave-6-staging-ga-promotion.md).
- [x] Reclassify—not complete—production-like credential work into [`wa-aas-finish-out-current-inventory-2026-06-06.md`](wa-aas-finish-out-current-inventory-2026-06-06.md); credentials and live provider validation remain externally blocked in Wave 6.
- [x] Reclassify—not complete—staging migration-status work into [`wa-aas-finish-out-current-inventory-2026-06-06.md`](wa-aas-finish-out-current-inventory-2026-06-06.md); Wave 6 records that no staging database target was provided.
- [x] Reclassify—not complete—alert/telemetry sink proof into [`wa-aas-finish-out-current-inventory-2026-06-06.md`](wa-aas-finish-out-current-inventory-2026-06-06.md); [`full-ga-wave-5-operations-observability.md`](full-ga-wave-5-operations-observability.md) keeps deployed sink validation in the Wave 6 staging lane.

## messaging-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/chat-app](../../../apps/chat-app) | `transitional` | - [ ] [Complete Wave 2 parity items](full-ga-wave-2-tier-2.md)<br>- [ ] [Finalize provider fallback and staged validation](../../../apps/chat-app/PROVIDER_FALLBACK_RUNBOOK.md)<br>- [ ] [Reconfirm app README + route ownership notes](../../../apps/chat-app/README.md)<br>- [ ] [Promote module status in `module-catalog.yml`](../../../module-catalog.yml) |
| [services/chat-app/llm-plugin](../../../services/chat/llm-plugin) | `transitional` | - [ ] [Complete service decisions and run-mode handling](../../../services/chat/llm-plugin/README.md)<br>- [ ] [Align with Chat Wave 2 provider requirements](full-ga-wave-2-tier-2.md)<br>- [ ] [Verify contract/test evidence](../../../services/chat/llm-plugin/README.md) |
| [services/chat-app/communication-matrix](../../../services/chat/communication-matrix) | `transitional` | - [ ] [Complete service contract and operation checklist](../../../services/chat/communication-matrix/README.md)<br>- [ ] [Validate against Chat service-run ownership](full-ga-wave-2-tier-2.md)<br>- [ ] [Confirm production readiness evidence path](../../../services/chat/communication-matrix/README.md) |
| [services/chat-app/external-mcp-handler](../../../services/chat/external-mcp-handler) | `transitional` | - [ ] [Complete service operation checklist](../../../services/chat/external-mcp-handler/README.md)<br>- [ ] [Validate external planning tool handoff behavior](full-ga-wave-2-tier-2.md)<br>- [ ] [Confirm service status promotion criteria](../../../services/chat/external-mcp-handler/README.md) |

## product-growth

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/creative-app](../../../apps/creative-app) | `transitional` | - [ ] [Lock GA route and product surface decisions](../../../apps/creative-app/PRODUCTION_SCOPE.md)<br>- [ ] [Confirm architecture and migration alignment](../../../apps/creative-app/ARCHITECTURE.md)<br>- [ ] [Track completion against Wave 2](full-ga-wave-2-tier-2.md)<br>- [ ] [Promote when contract + smoke evidence exists](../../../apps/creative-app/README.md) |

## crm-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/subapps/crm](../apps/subapps/crm) | `transitional` | - [ ] [Resolve subapp boundary ownership and bridge exit criteria](../../../services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md)<br>- [ ] [Validate route/access ownership in app registry](../../../services/App-Shell/platform/app-registry/README.md)<br>- [ ] [Cross-check with Full GA production route matrix](full-ga-production-waves.md)<br>- [ ] [Update module status when production logic exits subapp shell](../../../module-catalog.yml) |
| [services/crm-tool/data-pipeline](../../../services/crm/data-pipeline) | `staging` | - [ ] [Finish CRM staging module readiness](../../../services/crm/data-pipeline/README.md)<br>- [ ] [Reference CRM completion and staging controls](../../../services/crm/COMPLETION_CHECKLIST.md)<br>- [ ] [Update and verify against staging signoff](../../../services/crm/STAGING_SIGNOFF.md)<br>- [ ] [Promote when stability and handoff are proven](../../../module-catalog.yml) |
| [services/crm-tool/sales-pipeline](../../../services/crm/sales-pipeline) | `staging` | - [ ] [Finish CRM sales service readiness](../../../services/crm/sales-pipeline/README.md)<br>- [ ] [Reference CRM completion and staging controls](../../../services/crm/COMPLETION_CHECKLIST.md)<br>- [ ] [Verify with staging signoff](../../../services/crm/STAGING_SIGNOFF.md)<br>- [ ] [Promote when stability and handoff are proven](../../../module-catalog.yml) |
| [services/crm-tool/external-api-handler](../../../services/crm/external-api-handler) | `staging` | - [ ] [Finish external API handler staging checks](../../../services/crm/external-api-handler/README.md)<br>- [ ] [Track CRM service acceptance in completion checklist](../../../services/crm/COMPLETION_CHECKLIST.md)<br>- [ ] [Verify with CRM staging signoff](../../../services/crm/STAGING_SIGNOFF.md)<br>- [ ] [Promote when ready](../../../module-catalog.yml) |
| [services/crm-tool/crm-review-queue](../../../services/crm/crm-review-queue) | `staging` | - [ ] [Complete review-queue operational and ownership checks](../../../services/crm/crm-review-queue/README.md)<br>- [ ] [Match service output to CRM completion requirements](../../../services/crm/COMPLETION_CHECKLIST.md)<br>- [ ] [Verify through staging signoff](../../../services/crm/STAGING_SIGNOFF.md)<br>- [ ] [Promote when reviewed flows pass](../../../module-catalog.yml) |

## customer-success-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/customer-success](../../../apps/customer-success) | `transitional` | - [ ] [Execute production readiness requirements](../../../apps/customer-success/PRODUCTION_READINESS.md)<br>- [ ] [Close backend ownership and lifecycle handoff gaps](full-ga-wave-3-tier-3.md)<br>- [ ] [Refresh app docs and service handoff links](../../../apps/customer-success/README.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## finance-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/finance-app](../../../apps/finance-app) | `transitional` | - [ ] [Finish finance production checklist](../../../apps/finance-app/PRODUCTION_CHECKLIST.md)<br>- [ ] [Confirm ingestion runbook and alerts](../../../apps/finance-app/FINANCE_INGESTION_RUNBOOK.md)<br>- [ ] [Close remaining Wave 2 finance gating items](full-ga-wave-2-tier-2.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## legal-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/legal-app](../../../apps/legal-app) | `transitional` | - [ ] [Complete legal completion checklist](../../../apps/legal-app/COMPLETION_CHECKLIST.md)<br>- [ ] [Complete document/signing handoff runbook](../../../apps/legal-app/LEGAL_DOCUMENT_SIGNING_RUNBOOK.md)<br>- [ ] [Close outstanding Wave 3 ownership actions](full-ga-wave-3-tier-3.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## product-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/product-app](../../../apps/product-app) | `transitional` | - [ ] [Execute production readiness](../../../apps/product-app/PRODUCTION_READINESS.md)<br>- [ ] [Finalize canonical route and ownership behavior](full-ga-wave-3-tier-3.md)<br>- [ ] [Verify backend ownership/call paths](../../../apps/product-app/README.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## operations-team

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/project-management](../../../apps/project-management) | `transitional` | - [ ] [Execute project production checklist](../../../apps/project-management/PRODUCTION_CHECKLIST.md)<br>- [ ] [Verify rollback/runback safety](../../../apps/project-management/ROLLBACK_RUNBOOK.md)<br>- [ ] [Close remaining Wave 1 gate items](full-ga-production-waves.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## platform-ui

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/sandbox](../../../apps/sandbox) | `transitional` | - [ ] [Complete sandbox production readiness gate](../../../apps/sandbox/PRODUCTION_READINESS.md)<br>- [ ] [Resolve sandbox access policy and route model](../../../apps/sandbox/SANDBOX_TECH_ACCESS_RUNBOOK.md)<br>- [ ] [Execute Wave 4 surfacing/access reductions](full-ga-wave-4-tech-sandbox.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## platform-automation

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [services/sandbox/agents](../../../services/sandbox/agents) | `transitional` | - [ ] [Finish service ownership handoff checklist](../../../services/sandbox/agents/README.md)<br>- [ ] [Close workflow integration and route references](../../../services/sandbox/agents/README.md)<br>- [ ] [Confirm observability and handoff expectations](full-ga-wave-5-operations-observability.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## platform-engineering

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [apps/tech](../../../apps/tech) | `transitional` | - [ ] [Complete tech production readiness](../../../apps/tech/PRODUCTION_READINESS.md)<br>- [ ] [Execute Wave 4 internal-access verification](full-ga-wave-4-tech-sandbox.md)<br>- [ ] [Close route visibility and tool ownership gaps](../../../apps/tech/README.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## platform-backend

| Module | Current status | Linked completion tasks |
| --- | --- | --- |
| [services/notifications](../../../services/App-Shell/notifications) | `mvp` | - [ ] [Align service with GA-level readiness expectations](../../../services/App-Shell/notifications/README.md)<br>- [ ] [Confirm alerting and auth telemetry parity](../../../services/App-Shell/notifications/README.md)<br>- [ ] [Move status from mvp when GA gates pass](../../../module-catalog.yml)<br>- [ ] [Validate against Full GA staging evidence](full-ga-wave-6-staging-ga-promotion.md) |
| [services/App-Shell/app-shell](../../../services/App-Shell/app-shell) | `transitional` | - [ ] [Complete blocked gap items](../../../services/App-Shell/app-shell/BLOCKED_GAP_COMPLETION_CHECKLIST.md)<br>- [ ] [Resolve transitional backend ownership decisions](../../../services/App-Shell/platform/app-registry/README.md)<br>- [ ] [Verify app registry, route ownership and migration handoffs](../../../services/App-Shell/app-shell/README.md)<br>- [ ] [Update module status only after evidence complete](../../../module-catalog.yml) |
| [services/App-Shell/memory](../../../services/App-Shell/memory) | `transitional` | - [ ] [Complete App-Shell memory production plan](../../../services/App-Shell/memory/README.md)<br>- [ ] [Align memory outputs with owning runtime](../../../services/App-Shell/app-shell/README.md)<br>- [ ] [Link observability and access behavior](full-ga-wave-5-operations-observability.md)<br>- [ ] [Promote module status](../../../module-catalog.yml) |

## Suggested usage

- Use this file as assignment-ready ownership view.
- Keep `MUST_FINISH_MATRIX.md` and this owner view in sync.
- Update checkboxes as items complete and promote modules in [module-catalog.yml](../../../module-catalog.yml).

## Verification Follow-Up - Yellow Still

<!-- checklist-refresh:verification-follow-up:start -->
These open rows were added by `bun run checklists:refresh` because checked checklist rows or required transition policies could not be verified.

- [ ] Recheck verifier Missing for line header: Adopt the permanent surface architecture guideline by referencing `.agents/knowledge-base/Scrolls/strategies/shell-app-tool-separation-of-concerns-... (surface signals: apps/, tool/, app shell, surface architecture; missing: permanent adoption marker, guideline path, machine contract path)
<!-- checklist-refresh:verification-follow-up:end -->
