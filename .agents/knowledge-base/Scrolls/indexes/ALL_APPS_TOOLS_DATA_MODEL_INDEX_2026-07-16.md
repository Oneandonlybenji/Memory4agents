# All apps and tools data-model index

Last verified: 2026-07-17 EDT  
Checkout: `/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/15a6000949ce1ab2a2c46176783abcc633657ecbaa7b70e9816c1b143a3b0f00`

## Purpose

This is the ownership and authority index for data models used by current WA-AAS app and tool surfaces. It answers four questions for each surface:

1. Where is durable data actually stored?
2. Which migration or schema is authoritative?
3. Which API, wire, or frontend model describes that data?
4. Is the surface production-backed, delegated, local-only, or only a prototype/static view?

This is not a column-by-column database dictionary. The SQL inventory remains in `sql-file-index.md`; this index connects app/tool surfaces to the correct persistence, contract, and view-model sources so a frontend type or schema pack is not mistaken for production storage.

## Inventory summary

- `module-catalog.yml` has 16 `type: app` entries representing 15 unique code roots. `crm-tool` and `crm` are aliases for the same `apps/crm-app` owner and are indexed once below.
- The refreshed tool ownership inventory has 90 raw route registrations and 63 normalized logical routes. Six formerly catalog-only Sandbox implementations are now registered, and the catalog/route comparison has zero unexplained differences.
- `apps/app-shell-app/src/app/components/tools/tool-catalog.ts` is the one canonical typed catalog: 125 placements across 13 categories. Both rendered and workbench projections consume it; the former competing `tools-catalog.ts` source is absent. Every entry now derives data posture, target domain, storage/API or fixture source, and promotion state.
- A fresh `audit:data-sources` run in this checkout found 76 app/package entries, 165 route-source files, 31 data roots, 5,558 declarations, and 3 warnings. That package-level scan is broader than the 15 logical app roots in this index because it also inventories contract, content, platform, plugin, and embedded packages.
- Production relational authority is concentrated in executable Flyway migrations under `services/chat/chat-gateway/src/main/resources/db/migration/**` and `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/**`.
- Native non-Flyway persistence exists in two important places: Projects has an app-local Drizzle core plus backend compatibility tables, and Desktop Media Organizer owns a local SQLite/Drizzle database.
- Most Sandbox tool pages have typed React view models and seeded/in-memory state only. Those types are useful UI models, but they are not persistent domain authority.

## Authority legend

| Code | Meaning | What counts as authority |
| --- | --- | --- |
| `P` | Production persistent | Executable backend Flyway migration, backend repository/model, and API/wire contract. |
| `N` | Native local persistent | An owning app/process database such as Projects Drizzle or Desktop SQLite. |
| `H` | Hybrid or split | More than one intentional authority during migration, with the split named explicitly. |
| `D` | Delegated/remote | The surface stores no domain data locally and consumes another app/service's contract. |
| `L` | Local ephemeral | Browser/process state, media blobs, secure token storage, or local preferences only. |
| `V` | View/prototype/static | Seed arrays, fixtures, route metadata, or presentation types with no durable data owner. |

When sources disagree, use this precedence:

1. Executable migrations or the explicitly owning native database.
2. Backend repository/domain models and runtime API behavior.
3. `data-ownership.json` and shared contracts.
4. App-local schema packs and Drizzle mirrors.
5. Frontend view models, fixtures, and seed data.

The validated ownership registry now covers 15 authority records: platform, Chat, CRM, Creative, Finance, Projects, Legal, Product, Customer Success, Sandbox, Tech, Experience, Game, Desktop, and delegated platform clients. Its `P/N/H/D/L/V` mapping and distinct domain/executable/migration/contract/mirror roles are documented in `apps/app-shell-app/contracts/DATA_AUTHORITY.md`. `runtimeOwner` now means only the primary executable host.

## App data-model index

| App / module ids | Status | Authority | Canonical persistence | Contract and model sources | Core model families | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| App Shell (`app-shell-app`) | promoted | `P` | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/**`; platform/shared migrations under `services/chat/chat-gateway/src/main/resources/db/migration/**` | `apps/app-shell-app/contracts/platform/src/**`; Kotlin `*Models.kt` under `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/**` | users, sessions, organizations, workspaces, memberships, profile/onboarding, preferences, company settings, billing, agencies, access policy, service runs/artifacts, workflows, memory, assets | `apps/app-shell-app/src/lib/db/schema.ts` contains only local ops/Cloudflare helper tables; it is not the global App Shell production schema. |
| Compatibility public front end (`front-end`) | promoted | `D` | No local data root; delegates auth/public content/publishing to App Shell and the canonical WA-AAS site | `apps/front-end/src/app/**`; `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/*Models.kt` | public route props, auth/session results, preview/custom-domain responses | The fresh data audit found zero routes/data roots/declarations at the compatibility package root because the catch-all delegates rendering. |
| WA-AAS public site (`front-end-astro`, `sites/wa-aas/src`) | experimental | `D` + `V` | Backend `front_end_preview_drafts` and public front-end endpoints for published previews; static route/content matrices for marketing pages | `sites/wa-aas/src/lib/backend.ts`; `sites/wa-aas/src/app/publicContent.ts`; `sites/wa-aas/src/app/publicResearchCatalog.ts`; frontend Kotlin models above | public content entries, integration/research packets, auth forms, site preview/custom-hostname payloads | Theme preference in `localStorage` is presentation state, not domain persistence. |
| Mobile companion (`mobile-app`) | transitional | `D` + `L` | App Shell registry/session APIs; Expo SecureStore holds only the mobile session token | `apps/app-shell-app/mobile-app/src/app/src/data/workspaces.ts`; `src/lib/shellRegistry.ts`; `src/lib/auth.ts` | mobile workspaces/actions, registry apps, auth status/token | No app-owned product database. Workspace data remains remote. |
| Desktop Media Organizer (`desktop-media-organizer`) | experimental | `N` | `apps/desktop/src/database/schema.ts` and migrations/bootstrap in `apps/desktop/src/database/**` | Desktop IPC and database types under `apps/desktop/src/**` | workspaces, assets, folders/watchers, naming profiles/fields, organization rules, saved views, tags, duplicates, file operations/items, scan jobs/errors, settings, asset relationships | Local-first SQLite authority. The App Shell `/tools/media-organizer` page is an entry/launcher, not the database owner. |
| Chat (`chat-app`, `chat-gateway-service`) | transitional | `P` + local mirror | `services/chat/chat-gateway/src/main/resources/db/migration/chat/**`; shared integration/storage migrations as used by the gateway | `apps/app-shell-app/contracts/chat/src/data-models.ts`; `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatModels.kt`; `apps/chat-app/src/lib/db/schema.ts` | inboxes, channels/accounts, contacts, conversations, participants/assignments/tags, messages/drafts/comments/attachments, notifications/push, integrations, directory snapshots | The app-local Drizzle schema is active for local workflows, while production chat writes remain gateway-owned. |
| Creative (`creative-app`) | transitional | `P` | `services/chat/chat-gateway/src/main/resources/db/migration/creative/**` | `apps/app-shell-app/contracts/creative/src/data-models.ts`; `api-contract.ts`; models under `services/creative/creative-service/creative/**` | assets, campaigns, audiences, templates, approvals/reviews, reporting, landing projects, video projects/renders, AI jobs/workflows, live platforms/accounts/events/streams/chat/metrics | `apps/creative-app/src/lib/db/schema.ts` and app schema packs are mirrors/transition inputs, not production authority. |
| CRM (`crm-tool`, `crm`) | promoted | `P` | `services/chat/chat-gateway/src/main/resources/db/migration/crm/**` plus shared/provider migrations | `apps/app-shell-app/contracts/crm/src/data-models.ts`; `api-contract.ts`; `services/crm/crm-service/**Models.kt` | contacts, companies, properties, locations, sources, offers, research, accounts/deals/pipelines, tags/lists/segments, notes/tasks, forms, automations/runs, outreach/email, documents/signing, invoices, enrichment, webhooks, forecasts/leaderboards | `apps/crm-app/src/lib/db/schema.ts` is a generated/schema-pack mirror and is not a production fallback store. |
| Customer Success (`customer-success`, `customer-success-service`) | transitional | `P` | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/customer-success/**` | `apps/app-shell-app/contracts/customer-success/src/index.ts`; Kotlin models under `services/customer-success/customer-success-service/**` | accounts, stakeholders, lifecycle/activity, onboarding plans/milestones, renewals/stage events, health, escalations, QBRs, feedback, portal state, append-only audit events | Contract is hand-written and the `libraries/contracts/customer-success` path is a symlinked view of the same source. |
| Finance (`finance-app`) | transitional | `P` + transition mirrors | `services/chat/chat-gateway/src/main/resources/db/migration/finance/**` and finance migrations under the App Shell migration root | `apps/app-shell-app/contracts/finance/src/data-models.ts`; `api-contract.ts`; `api-schema.ts`; `services/App-Shell/app-shell/**/finance/*Models.kt` | accounts, transactions, income/expenses, vendors/invoices/contracts, cards, budgets, forecasts, tax, reconciliation/close, reports/snapshots/exports, alerts, finance workflows | Raw Airtable/provider JSON is transitional/opaque data, not primary authority. |
| Legal (`legal-app`, `legal-service`) | transitional | `P` | `services/chat/chat-gateway/src/main/resources/db/migration/legal/**` | `apps/app-shell-app/contracts/legal/src/index.ts`; `apps/legal-app/src/app/models/legal.ts`; models under `services/legal/legal-service/**` | matters, requests, contracts, versions/clauses/parties/recipients/reviews/approval steps, obligations, compliance controls, IP assets, litigation matters/dockets/documents/hearings/settlements, operations records | Executable Legal migrations V112, V190, V195-V198, V203, V205, and V243 supersede the older ownership manifest's `schema-pack-candidate` description. |
| Product (`product-app`, `product-service`) | transitional | `P` | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/product/**` plus applicable shared/RLS migrations | `apps/app-shell-app/contracts/product/src/**`; Kotlin models under `services/product/product-service/**` | catalogs, SKUs, products/variants, pricing, inventory, warehouses/locations, suppliers/factories, fulfillment orders/shipments, reviews, seasonal offers, ERP/supply-chain records | Executable Product migrations such as V113 and V241 supersede the older ownership manifest's candidate-only description. |
| Project Management (`project-management`) | transitional | `H` | Native core: `apps/project-management-app/src/app/drizzle/**` and `src/lib/db/schema.ts`; backend/compatibility: `services/chat/chat-gateway/src/main/resources/db/migration/project-management/**` | `apps/app-shell-app/contracts/projects/src/index.ts`; `api-contract.ts`; `task-workflows.ts`; app Drizzle schema | projects, tasks/subtasks/comments/dependencies, team members, schedule/time/activity, sprints/custom fields/RBAC, attachments/saved views/recurrence, approvals/collaboration docs/whiteboards/mind maps/integrations, workflow definitions/versions/runs | `projects_state` is a compatibility bridge; native entity tables are the long-term app-owned core. |
| Tech (`tech`, `tech-service`) | transitional | `P` | `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/tech/**` plus applicable shared/RLS migrations | `apps/app-shell-app/contracts/tech/src/**`; executable JSON Schemas in `contracts/tech/schemas/**`; models under `services/tech/tech-service/**` | servers, resource caps, action events, hosts, artifacts, catalogs, event definitions, automation payloads | Executable Tech migrations such as V126 supersede the older ownership manifest's candidate-only description. |
| Game (`game`, `game-service`, `game-contracts`) | experimental | `P` | `services/chat/chat-gateway/src/main/resources/db/migration/game/**` | `libraries/contracts/game/src/index.ts`; `economy.ts`; `asset-catalog.ts`; Kotlin models/repositories under `services/game/game-service/**` | engine definitions/scenes/bodies/commands, items/inventory/wallets, loadouts/slots, guilds/members, auctions/bids, session saves/checkpoints/leaderboards, asset definitions/bundles/manifests | Backend and contracts are live; frontend app promotion/readiness remains experimental. |

## Native App Shell tool routes

These 11 logical routes are grouped by shared authority where a tool has subroutes.

| Route(s) | Authority | Model source | Model families / behavior |
| --- | --- | --- | --- |
| `/tools` | `V` + optional `L` | `apps/app-shell-app/src/app/components/tools-catalog.ts`; expanded workbench model in `components/tools/toolWorkbenchModel.ts` | Catalog/category/item metadata. The alternate `ToolWorkbenchPage.tsx` persists only `ToolWorkbenchSelection` stage choices in `localStorage`. |
| `/tools/data-operations/airtable` | `D` | `components/tools/AirtableDataOperations.tsx`; `/backend/creative/airtable-tables/**` | `AirtableTableEntry`, `AirtableRecord`, paged table/record responses. Backend/remote Airtable remains authority. |
| `/tools/design-system` | `V` | App Shell route and design-system registries/tokens | Component, token, icon, color, and motion metadata; no business persistence. |
| `/tools/driver-license-renewal` | `L` | `components/tools/driver-license-renewal/DriverLicenseRenewalTool.tsx` | `PaRenewalAnswers`, `RenewalPlan`, checklist sections/options in React state; no durable store. |
| `/tools/front-end`, `/tools/front-end/imports`, `/tools/front-end/previews/:id`, `/tools/front-end/templates` | `P` + filesystem/import workflow | frontend builder components plus `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/FrontEndPreviewModels.kt`; platform migration `front_end_preview_drafts` | preview drafts, import candidates/results, templates, published preview/custom-domain responses. Backend preview state is authoritative. |
| `/tools/media-organizer` | `D` to `N` | App Shell media-organizer components; `apps/desktop/src/database/schema.ts` | Launcher/readiness model in App Shell; all asset/folder/operation/scan persistence belongs to Desktop SQLite. |
| `/tools/routes` | `V` | route contracts, generated route inventory, and route-catalog components | route path/state/auth/data-policy metadata; no separate product database. |
| `/tools/workflow-builder` | `P` | `components/tools/WorkflowBuilderRuntimePage.tsx`; CRM contracts/migrations | `WorkflowAutomation`, version/run/step records, typed node/edge graph, Zod graph schemas. Draft/save/publish/history use `/backend/crm/automations/**`; browser storage is explicitly not used for workflow persistence. |

## Finance tool redirects

| Canonical/compat route | Implementation/model source | Authority | Model posture |
| --- | --- | --- | --- |
| `/finance/tools/crypto-analyzer` -> `/sandbox/tools/crypto-analyzer` | `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/CryptoMarketAnalyzerPage.tsx` | `V` | Seeded `CryptoAsset` and `Alert` view models; no durable market-data store. |
| `/finance/tools/currency-commodities` -> Sandbox market radar | `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/CurrencyAndCommoditiesPage.tsx` | `V` | Presentation/watchlist state only. |
| `/finance/tools/housing-analyzer` -> `/sandbox/tools/housing-analyzer` | `apps/app-shell-app/src/sandbox/src/pages/tools/market-radars/HousingMarketAnalyzerPage.tsx` | `V` | Seeded `HousingMarket` and `Alert` view models. |

The Finance domain contract is not authority for these demo market feeds unless the tools are promoted and wired to a documented finance/provider endpoint.

## Product tool redirects and Sandbox implementations

All nine Product routes are compatibility redirects to internal Sandbox implementations. The pages have product/workflow view models, but durable Product records remain governed by the Product migrations/contracts in the app table.

| Product route | Sandbox implementation | View-model families | Authority |
| --- | --- | --- | --- |
| `/product/tools/ads-manager` | `pages/manager/AdsManagerPage.tsx` | ad/campaign management presentation state | `V` |
| `/product/tools/agentic-builder` | `pages/automation/AgenticWorkflowBuilderPage.tsx` | agentic workflow graph/config state | `V` |
| `/product/tools/automations-manager` | `pages/automation/AutomationsManagerPage.tsx` | automation summaries/status state | `V` |
| `/product/tools/lander-manager` | `pages/manager/LanderManagerPage.tsx` | landing-page management state | `V` |
| `/product/tools/list-manager` | `pages/manager/ListManagerPage.tsx` | list/audience management state | `V` |
| `/product/tools/post-manager` | `pages/manager/PostManagerPage.tsx` | post/content management state | `V` |
| `/product/tools/workflow-builder` | `pages/automation/WorkflowBuilderPage.tsx` | workflow nodes/edges/editor state | `V` |
| `/product/tools/workflow-logs` | `pages/automation/WorkflowLogsPage.tsx` | workflow run/log rows | `V` |
| `/product/tools/workflows` | `pages/automation/WorkflowsOverviewPage.tsx` | workflow summaries/statuses | `V` |

All implementation paths above are relative to `apps/app-shell-app/src/sandbox/src/`. Their corresponding `/sandbox/product/tools/**` routes account for nine of the 34 Sandbox logical tool routes.

## Sandbox tool data-model index

These are the 24 individually routed Sandbox tools. Unless a row names a backend, file, or browser API, its state is seeded/in-memory React state.

The additional Sandbox hub route `/sandbox/tools` is implemented by `pages/tools/Tools.tsx`. Its `MigrationGroupDefinition`/`MigrationGroup` and route-catalog rows are `V`/delegated registry metadata; the hub does not own product persistence.

| Sandbox route | Implementation | Main declared models | Authority / persistence |
| --- | --- | --- | --- |
| `/sandbox/tools/agent-builder` | `features/agent-workflows/AgentWorkflowBuilderPage.tsx` and `features/agent-workflows/types.ts` | agent workflow definitions, nodes, validation/codegen payloads | `V`; typed Sandbox workflow artifacts, not the CRM production workflow store. |
| `/sandbox/tools/ai-studio` | `pages/tools/AIStudioPage.tsx` | page props/tool presentation | `V`; static/props. |
| `/sandbox/tools/camera` | `pages/tools/CameraPage.tsx` | `CameraSettings`, `CapturedMedia` | `L`; browser media APIs and in-memory captured blobs. |
| `/sandbox/tools/characters` | `pages/tools/CharactersPage.tsx` | page props/character presentation | `V`. |
| `/sandbox/tools/creative-builder` | `pages/tools/CreativeBuilderPage.tsx` | `Node`, `Connection` | `L`; in-memory graph. Creative production data remains Creative-owned. |
| `/sandbox/tools/crypto-analyzer` | `pages/tools/market-radars/CryptoMarketAnalyzerPage.tsx` | `CryptoAsset`, `Alert` | `V`; seeded market view. |
| `/sandbox/tools/dev` | `pages/tools/DevPage.tsx` | `Message`, `DomainConnection`, `A2PConnection`, `SocialConnection` | `L`; seeded/in-memory studio state. |
| `/sandbox/tools/hiring-signal-monitor` | `pages/tools/HiringSignalMonitorPage.tsx` | `SourceProfile`, `CompanySignal`, `JobSignal`, `AlertSignal` | `V`; seeded signals, no connector/runtime persistence. |
| `/sandbox/tools/housing-analyzer` | `pages/tools/market-radars/HousingMarketAnalyzerPage.tsx` | `HousingMarket`, `Alert` | `V`; seeded market view. |
| `/sandbox/tools/lead-scoring` | `pages/tools/LeadScoring.tsx` | `ScoringRule`, `Lead` | `L`; seeded/in-memory. CRM lead scoring tables/contracts are separate production authority. |
| `/sandbox/tools/macro-recorder` | `pages/tools/MacroRecorderPage.tsx` | `MacroAction`, `MacroScript` | `L`; in-memory recorder/editor state. |
| `/sandbox/tools/metahuman-studio` | `pages/tools/MetaHumanStudioPage.tsx` | page props/avatar presentation | `V`. |
| `/sandbox/tools/micro-app-template` | `pages/tools/MicroAppTemplatePage.tsx` | `ToolMode`, template/reference content | `V`. |
| `/sandbox/tools/screen-recording` | `pages/tools/ScreenRecordingPage.tsx` | `Recording` | `L`; browser `MediaRecorder`/display media plus in-memory recordings. |
| `/sandbox/tools/short-key` | `pages/tools/ShortKeyPage.tsx` | `Shortcut` | `L`; in-memory shortcut editor/recorded keys. |
| `/sandbox/tools/social-accounts` | `pages/tools/SocialAccountsPage.tsx` | `SocialAccount`, `MultiloginProfile`, `AccountMetrics` | `V`; seeded account/metrics data, no provider authority. |
| `/sandbox/tools/tokeneyesyou-com` | `pages/tools/TokenEyesYouPage.tsx` | `FindingQueueRow`, audit/report state and WCAG filters | `D` + `L`; reads a static `wcag/latest-report.json`, then filters locally. |
| `/sandbox/tools/trigger-links` | `pages/tools/TriggerLinks.tsx` | `TriggerLink` | `L`; in-memory links. |
| `/sandbox/tools/ubuntu-server-access` | `pages/tools/UbuntuServerAccessPage.tsx` | `ServerNode`, terminal history | `L`; demo/session state, not Tech server-registry authority. |
| `/sandbox/tools/utilities-status` | `pages/tools/UtilitiesStatusDemoPage.tsx` | `UtilityTool` | `V`; seeded status view. |
| `/sandbox/tools/video-editor` | `pages/tools/VideoEditorPage.tsx` | `MediaItem`, `TimelineClip`, `Track` | `L`; in-memory editor state. Creative video migrations/contracts are separate production authority. |
| `/sandbox/tools/voice-assistant` | `pages/tools/VoiceAssistantPage.tsx` | page props/voice presentation | `V`. |
| `/sandbox/tools/workflow-builder` | `pages/automation/WorkflowBuilderPage.tsx` | workflow editor graph/state | `V`; Sandbox implementation. Canonical persistent workflow builder is `/tools/workflow-builder`. |
| `/sandbox/tools/world-builder` | `pages/tools/WorldBuilderPage.tsx` | `World`, `Character`, `Set`, `Prop`, `Storyline` | `L`; seeded/in-memory world state. |

## Resolved catalog-to-route implementations

These six pages were catalog-only in the 2026-07-16 snapshot. They are now registered in both the Sandbox application router and route contract, and route/catalog tests require them to remain indexed.

| Intended destination | Implementation | Main models | Authority |
| --- | --- | --- | --- |
| `/sandbox/tools/airtable-crm-sync` | `pages/tools/AirtableCrmSyncPage.tsx` | `EntityMapping`, `FieldMapping` | `V`; mapping demo, not CRM/Airtable persistence. |
| `/sandbox/tools/airtable-intake` | `pages/tools/AirtableIntakePage.tsx` | `IntakeArtifact`, `IntakeRun`, `PipelineStage` | `V`; planned/done pipeline presentation. |
| `/sandbox/tools/currency-commodities-desk` | `pages/tools/CurrencyCommoditiesDeskPage.tsx` | `WatchlistEntry`, filters, triage status | `L`; seeded/in-memory watchlist. |
| `/sandbox/tools/event-management` | `pages/tools/EventManagementPage.tsx` | `EventTable` | `V`; presentation model. |
| `/sandbox/tools/prototype-library` | `pages/tools/PrototypeLibraryPage.tsx` | prototype/app filters and registry rows | `V`; source/registry metadata. |
| `/sandbox/tools/responsive-qa-lab` | `pages/tools/ResponsiveQaLabPage.tsx` | `QaDevice`, `BreakpointCheck` | `L`; in-memory QA checklist state. |

`pages/tools/DirectMailPage.tsx` is retained as an explicitly unrouted historical fixture/view-model page. The canonical catalog and route redirect point to Creative (`/creative/direct-mail`), whose migrations/contracts remain the data owner.

## Cataloged repo/service tools and their data artifacts

This appendix covers module-catalog tools that process repository or service data but are not user-facing `/tools/**` pages. Generic Bun scripts are not individual product data surfaces; they remain indexed by the repo-operational Tools index.

| Module/tool | Path | Data/artifact model | Persistence posture |
| --- | --- | --- | --- |
| Chat LLM plugin | `services/chat/chat-service/llm-plugin` | provider request/response and service-run artifact | Reviewable service artifact; no independent product DB. |
| Chat communication matrix | `services/chat/chat-service/communication-matrix` | transcript/conversation analysis artifact | Service-run artifact; Chat remains domain authority. |
| Chat external MCP handler | `services/chat/chat-service/external-mcp-handler` | external API/MCP plan artifact | Planning/review artifact; no direct product persistence authority. |
| Sandbox agent evals | `services/App-Shell/agent-evals-local` | evaluation cases/results | Local evaluation artifacts only. |
| Memory refresh | `services/project-management/memory-refresh` | generated `.agents/MEMORY.md` structure/ownership facts | Repo Markdown artifact, not product data. |
| Checklist refresh | `services/project-management/checklist-refresh` | checklist RYG Markdown/JSON indexes | Repo workflow artifact, not product data. |
| Spreadsheet to Logic | `services/finance/spreadsheet_2_Logic` | `logic_module` and multi-port workflow-node contracts | Compiler artifact; Finance/workflow services own runtime execution. |
| CRM data pipeline | `services/crm/data-pipeline` | input/provider/enriched-record manifests and artifacts | JSON artifacts handed to CRM service-run/write paths. |
| CRM sales pipeline | `services/crm/sales-pipeline` | MEDDPICC/PANT/CLOSER suggestions, rep queues, review artifacts | Reviewable artifacts; CRM backend owns writes. |
| CRM external API handler | `services/crm/external-api-handler` | API plans, probes, scaffolds, improvement artifacts | Operational artifacts; no independent CRM table authority. |
| CRM review queue | `services/crm/review-queue` | review decisions/actions | Documentation/client boundary over backend-owned CRM writes. |
| CRM signal connectors | `services/crm/signal-connectors` | normalized external signals and job-listener manifests | Connector artifacts handed to the CRM job/write path. |
| Model inventory | `apps/app-shell-app/model-inventory` | model/app/route/entity inventories, per-app contracts, schema overlay, prune candidates | Generated audit artifacts. Never use prune candidates as deletion authority without deeper evidence. |

## Resolved authority drift and remaining gaps

1. Resolved 2026-07-17: Legal now points to the executable chat-gateway Legal migration directory and distinguishes `legal-service`, chat-gateway host, contract, and candidate mirror ownership.
2. Resolved 2026-07-17: Product and Tech now point to their executable App Shell migration directories. Product diagnostics no longer open a direct app-owned database connection; they use the Product backend status/overview contracts.
3. Resolved 2026-07-17: Sandbox now points to its embedded App Shell source/schema roots and is posture `L`; its SQL/tool models remain lab candidates without a promoted migration owner.
4. Resolved 2026-07-17: platform/shared Flyway persistence, Game, Desktop SQLite, and delegated public/site/mobile clients now have explicit adapter records. Projects remains explicitly `H` with native Drizzle and backend compatibility owners.
5. Resolved 2026-07-17: one typed 125-placement tool catalog now feeds both projections; all entries carry enforced data posture/promotion metadata.
6. Resolved 2026-07-17: the six catalog-only routes are registered; Direct Mail delegates to Creative and the historical Sandbox page is labeled unrouted fixture/view-model state.
7. The reviewed schema-pack matrix intentionally retains shared generated packs only for named consumers. Other domains use executable migrations, native schemas, or candidate-only packs with owner, review date, and exit condition.
8. Resolved 2026-07-17: full AST generation published 74 contracts with 27 domain-backed and 47 excluded surfaces, zero unresolved, 38 drifted, and 511 unbacked declarations. Per-domain ceilings now block increases.
9. `app-data-inventory.json` and the full contract index are current-checkout generated artifacts. Prune output remains review-only and cannot authorize deletion.
10. Resolved 2026-07-17: Product discovery maps to executable backend migrations and no app-local production database was invented.

## Maintenance and verification commands

Run the cheap/current discovery first:

```bash
bun run --cwd apps/app-shell-app/model-inventory audit:data-sources
bun run --cwd apps/app-shell-app/model-inventory contract:gate
```

Run these when model sources or ownership change:

```bash
bun run --cwd apps/app-shell-app/model-inventory inventory:models
bun run --cwd apps/app-shell-app/model-inventory contract:generate
bun run --cwd apps/app-shell-app/model-inventory contract:gate
bun run db:migrations:check-duplicates
node apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs
node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs
```

`inventory:models` and `contract:generate` are full AST passes and can be Long. After adding or moving this index, refresh the `.agents` master index with:

```bash
bun run index:check:write
```

## Verification record

- `bun run --cwd apps/app-shell-app/model-inventory audit:data-sources` passed and wrote a current checkout-specific `app-data-inventory.json`.
- `node apps/app-shell-app/platform-ops/scripts/db/check-schema-model-contracts.mjs` passed for the guarded Chat, CRM, Finance, Creative, and Projects record/table mappings.
- `node apps/app-shell-app/platform-ops/scripts/db/check-data-authority.mjs --json` passed on 2026-07-17 for all 15 registered postures with zero failures; negative tests cover missing/non-canonical paths, stale aliases, embedded Sandbox roots, split owners, SQLite, and delegated adapters.
- `bun run db:migrations:check-duplicates` passed: no duplicate Flyway versions across the two executable migration roots.
- `bun run index:check:write` passed after the required write permission was granted; this index is registered in `.agents/INDEX.md` at green/100% link integrity.
- `bun run --cwd apps/app-shell-app/model-inventory contract:gate` failed on the pre-existing generated bundle: 1 stale-contract error and 167 unresolved-domain warnings. Full regeneration was intentionally not used to mask the unresolved ownership configuration.
- Final full generation passed with AST status `ok`: 74 contracts, 27 domain-backed surfaces, 47 reviewed exclusions, and zero unresolved. The canonical overlay was published only by the full lane.
- The canonical tool catalog and route tests passed for 125/125 rendered/workbench placements, 90 raw/63 logical routes, and zero catalog-only-unindexed destinations.
- V259-V263 passed duplicate/compatibility checks, disposable fresh V1→V263 and upgrade V258→V263 applies, 12/12 append-only runtime protection, zero P0 unindexed foreign keys, and restricted-role same/cross-tenant enforcement proof.

## Primary sources

- `module-catalog.yml`
- `apps/app-shell-app/src/app/components/tools-catalog.ts`
- `apps/app-shell-app/src/app/components/tools/tool-catalog.ts`
- `.agents/knowledge-base/Scrolls/indexes/TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md`
- `.agents/reports/data-exports/all-apps-tools-sites-route-asset-index-2026-07-15.csv`
- `apps/app-shell-app/contracts/*/data-ownership.json`
- `services/chat/chat-gateway/src/main/resources/db/migration/**`
- `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/**`
- `apps/project-management-app/src/app/drizzle/**`
- `apps/desktop/src/database/schema.ts`
- `apps/app-shell-app/model-inventory/out/app-data-inventory.json`
