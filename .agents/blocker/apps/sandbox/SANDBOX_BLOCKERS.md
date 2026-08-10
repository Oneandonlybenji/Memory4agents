# Sandbox — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/app-shell-app/sandbox-apps`
Reference doc: [app-shell human blockers](../app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

> **Scope note.** Sandbox is a **sub-surface of App Shell**, not a top-level app directory. Its sources are the `Sandboxscrolls` lane and are **disjoint from App Shell's** (verified: zero shared source files with `shell.final.md`), so the two counts do not double-count each other.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 43 |
| Needs a deployed or public host | 4 |
| **Total candidate blockers** | **47** |
| Checklists scanned | 64 |

## Needs a human, credential, or provider (43)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Wire a live crypto market-data source (pick one provider shared with currency-commodities and housing-analyzer).
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/crypto-analyzer/market-checklist.md:5`</sub>
- [ ] Define stale-data/error states for provider outages.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/crypto-analyzer/market-checklist.md:8`</sub>
- [ ] Wire a live FX/commodities data source (shared provider decision with crypto-analyzer).
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/currency-commodities/market-checklist.md:5`</sub>
- [ ] Replace static market cards with a stable snapshot source or manual import path.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/currency-commodities-desk/market-checklist.md:4`</sub>
- [ ] If the Multilogin integration is still wanted: wire the API key to real endpoints in the creative studio (Creativescrolls checklist), with the key stored server-side, never client-side.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/social-accounts/market-checklist.md:8`</sub>
- [ ] API/manual fallback path is known.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/_template/market-checklist.md:21`</sub>
- [ ] Pricing or packaging assumption is written.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/_template/market-checklist.md:27`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/account-management/BrandManagementPage.tsx` — current: interactive-state (state) — PORT-CANDIDATE: creative-app — this is a campaign/marketing dashboard (budget, spend, reach, engagement, channels, manager, brand-awareness KPIs), not a theme editor; duplicates creative-app's `src/app/pages/CampaignsPage.tsx` + `src/app/features/reporting/page.tsx` (`useCreativeData` reporting feature), which are already the app's real hydration surface for this domain
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md:13`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/account-management/RoutesPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: same route-assignment endpoint as `RouteManagementPage.tsx` above (read-list variant of the same undefined domain)
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md:22`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/assets/DevicesAssetsPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: device/equipment asset-register endpoint (serial number, purchase price/date, current value, assignedTo, status) — same missing asset-register domain as above, no IT-asset-tracking surface exists in any app
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md:29`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/assets/MaterialsAssetsPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: materials/raw-stock asset-register endpoint (quantity on hand, reorder level, unit cost, supplier) — distinct from product-app's SKU/inventory-movements domain (no matching entity there); no owning surface
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md:30`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/assets/RealEstateAssetsPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: real-estate asset-register endpoint (property, purchase price/date, current value, monthly income, status) — no owning app or contract
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md:31`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/assets/VehiclesAssetsPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: fixed-asset/fleet inventory endpoint (vehicle purchase price, current value, mileage, VIN, assignment, maintenance status). `apps/app-shell-app/contracts/assets` only covers media/file assets (images, docs, delivery) per its README ("asset storage, upload intents, delivery records"), not physical company assets; no fleet/fixed-asset contract exists anywhere in `module-catalog.yml` or `apps/*/contracts`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md:9`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/booking/ServicePage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER: service-package/pricing catalog + booking-request endpoint. Checked `apps/app-shell-app/contracts` (crm, finance, experience) for booking/appointment/service-catalog contracts — none exist. The "Book Now" button is currently a no-op (no `onClick`, no navigation), so there is no working booking flow to wire even client-side; the 3 pricing tiers are hardcoded.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md:27`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dashboard/BizDashboardPage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER: cross-domain business-KPI aggregate (revenue, active clients, growth rate, market share, business-unit performance) has real metrics but no aggregating owner or endpoint anywhere in the repo (checked module-catalog, no "business dashboard" domain; the only other copy, `apps/app-shell-app/shell_pages/BizDashboardPage.tsx`, is an identical stray duplicate, not a wired native page). Needs e.g. `GET /backend/analytics/business-overview`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:16`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dashboard/ClientDashboardPage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER: client-facing self-service KPI aggregate (financial overview, offers/product/service/campaign/sales/billing/support tabs) spans many domains; customer-success-app's `PortalPage.tsx` is a different surface (CS team publishing portal *workspaces*, not this client billing/KPI view) so it is not a port target. Needs e.g. `GET /backend/analytics/client-overview`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:17`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dashboard/CounterSurveillanceDashboardPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: competitive-intelligence dashboard (competitor pricing/market-share/threat data) is a real concept but no owning domain/app or endpoint exists (grepped creative-app and crm-app for "competitor" — no matches). Needs e.g. `GET /backend/intel/competitors`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:19`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dashboard/DeviceMonitoringPage.tsx` — current: interactive-state (effects; state) — BACKEND-BLOCKER: physical device/fleet monitoring (servers, sensors, vehicles, cameras) is a real concept but no owning domain/app or endpoint exists (`contracts/assets` covers digital media-asset delivery only, not hardware fleets). Needs e.g. `GET /backend/assets/device-fleet-status`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:20`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomMetricsPage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER: document/compliance/storage-usage metrics are a real concept but no "data room" domain/app or endpoint exists anywhere in the repo (checked module-catalog and all apps — no match). Needs e.g. `GET /backend/data-room/metrics`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:28`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/dataroom/DataRoomPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: document/contract/compliance record management is a real concept but no "data room" domain/app or endpoint exists; currently backed only by the shared synthetic `tools-lab-seed-data.ts` fixture generator (confirms no real backing store). Needs e.g. `GET /backend/data-room/records`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md:29`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/editor/CommunicationMatrixEditorPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: `/backend/communications/rules` (or equivalent stakeholder-communication-rule endpoint). Full CRUD editor over hardcoded "communication rule" records (category/stakeholder/channel/frequency/priority/status); no contract or endpoint for this domain exists in `apps/app-shell-app/contracts/**` or any native app. Real data concept (a stakeholder communication-cadence matrix), but nothing to hydrate from today.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-10-app-shell-sandbox-tools-2026-07-21.md:13`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/manager/AdsManagerPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: no paid-ads-campaign management endpoint/contract exists anywhere in the repo. `mockAds` is a hardcoded fixture array (Facebook/Google/Instagram spend, impressions, CTR/CPC). Checked `module-catalog.yml` for an ads domain (none), and the only other paid-ads code in the tree (`apps/app-shell-app/platform/workspace-ui/src/PaidAdsManager.tsx`) is an orphaned, unimported component wired to Airtable, not a `/backend/` endpoint — not a real source either. Needs a dedicated ads-integration endpoint before this can hydrate.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md:26`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/marketing/CampaignsPage.tsx` — current: interactive-state (state) — PORT-CANDIDATE: creative-app. Duplicates `apps/creative-app/src/app/pages/CampaignsPage.tsx` (same page name and domain), which is already wired to real backend data via `useCreativeData()` + `useCampaignList`/`useCampaignActions` hooks. Consolidate in creative-app rather than wiring a second frontend here.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md:30`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/operations/people/AgentsPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: AI-agent-fleet-management endpoint (bot roster: content/data/support/sales/marketing/development/research/design agent types, skills, `tasksCompleted`, `successRate`, `learningProgress`) — no contract exists. This file is a truncated duplicate of `people/AgentsPage.tsx` below (identical `Agent`/`AgentSkill` interfaces and content, cut off mid-file with a literal "Due to length constraints, this is a partial export" placeholder comment) — **not** a match for `apps/project-management-app/.../OperationsAgentsPage.tsx`, which is a different domain entirely (human project contributors/collaborators via `useProjectContext`, `agent.status === "active"\|"watch"`), verified by reading both files. Folder path (`operations/`) is coincidental, not evidence of ownership.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:15`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/people/ActivityLogPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: cross-domain audit/activity-log endpoint (e.g. `/backend/platform/activity-log`) covering auth/user/finance/product/system/crm/marketing categories with IP-address/status metadata — `contracts/platform/src/notifications.ts` covers per-user notification delivery/preferences (`NotificationEnvelope`, `NotificationListRequest`), a different concept from a system-wide audit trail; no match. Sandbox index: `/sandbox/activity-log` is only an `ambiguous-semantic-match` (similarity 0.50) to Finance `/finance/log`, not a real duplicate.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:19`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/people/AgentAvailabilityPage.tsx` — current: interactive-state (state) — PORT-CANDIDATE: tech-app — verified by diff (not just name/path): `apps/tech-app/src/app/App.tsx` mounts `@sandbox/pages/tech/objects/AgentAvailabilityPage.tsx` at route `/tech/agents/availability`, and that file is a near-identical sibling of this one (same `AVL-####`/`AGT-####` shape, same "Available/On Call/Break/Unavailable/Meeting" status set, same Sales/Support/Technical/Retention queues — a human call-center-agent availability roster, not the AI-bot-fleet domain of `people/AgentsPage.tsx` below).
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:20`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/people/LaborPage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER (partial: base workforce domain now exists): a human-workforce domain is now backed (`workforce_*` tables V281 + `/backend/tech/workforce/*` in `services/tech/tech-service`, client `apps/app-shell-app/src/sandbox/src/lib/workforceBackend.ts`). This page is department hours/utilization/**cost** analytics — an aggregate rollup the current per-record list endpoints don't serve, and cost/hours fields aren't yet modeled in `workforce_*`. Remaining gap is a labor-cost aggregate endpoint (+ hours/cost columns). Deferred by the workforce pass (aggregate, not the uniform list shape); left `[ ]`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:23`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/people/RolesPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: organizational roles/departments management endpoint — no contract exists (`contracts/platform/src/platform-data-models.ts` has no Role/Department record; no RBAC-role model matches this org-chart-style "roles & departments" domain). Also duplicates `apps/app-shell-app/shell_pages/RolesPage.tsx` (owned by a different Wave-2 shard, not resolved here). Sandbox index has no match for this route.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:28`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/product/Offers.tsx` — current: static-render (no signals) — PORT-CANDIDATE: product-app — native `OfferCreationPage.tsx`, `OfferManagementPage.tsx`, `SeasonalOffersPage.tsx`/`SeasonalOfferDetailPage.tsx` already cover the Offers domain; per the parent checklist, product-app's contracts own SKU/inventory/offers/niches. (CRM's `/crm/offers` is a secondary ambiguous match per the sandbox index.)
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md:32`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/projectmanager/ObjectLibraryPage.tsx` — current: interactive-state (state) — PORT-CANDIDATE: creative-app — image/video/lottie media-asset library (search/sort/star/tag) with only inline SVG placeholder thumbnails; this is a media/creative-asset surface (creative-app already owns `AssetsPage.tsx`/`MediaPage.tsx` and the `contracts/assets` domain), not a project-management concept despite living under `pages/projectmanager/`
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-15-app-shell-sandbox-tools-2026-07-21.md:22`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/stats/LocationsPage.tsx` — current: interactive-state (router-state; state) — BACKEND-BLOCKER: needs a cross-domain "location intelligence" aggregate endpoint (location counts/utilization by type + ad-platform integration coverage: Facebook, Go HighLevel, Google Tag Manager). All data (`locationTypes`, `geographicDistribution`, `timelineData`, `integrationStatus`) is hardcoded. No such aggregate exists anywhere in the repo, and the constituent domains (CRM-owned locations, ad-platform integration health) are not owned by app-shell, so this can't be wired without either a new cross-domain analytics endpoint or a contracts-level aggregation service.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md:10`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/stats/StatsOverviewPage.tsx` — current: interactive-state (router-state; state) — BACKEND-BLOCKER: this is a nav hub aggregating fabricated counts/progress/growth across CRM domains (contacts, deals, companies, properties) and social/creative domains (posts, conversations) plus its own sibling stats pages. All `statsPages`/`timelineData`/`performanceMetrics` are hardcoded. No aggregate "stats overview" endpoint exists, and the underlying entities are owned by crm-app/creative-app, which app-shell cannot import directly — a real conversion needs either a dedicated cross-app analytics-summary endpoint or per-domain data via each owning app's own contracts.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md:11`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tech/AirtableIntegrationManagerPage.tsx` — current: interactive-state (router-state; effects; state) — BACKEND-BLOCKER: needs an endpoint for user-configurable Airtable base connection + table/field-mapping persistence. Today `../../lib/airtableIntegration.ts` stores config and mappings only in `localStorage` (`airtable_config`, `airtable_mappings`). Verified no matching controller exists: the only real Airtable server code is CRM's own sync internals (`services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/airtable/*`), and the generic `/backend/integrations/health` registry (verified below) does not even list an `airtable` provider — neither exposes a base/table-mapping CRUD surface for a tool user to self-configure.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md:20`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tech/AutomationRulesPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: needs an automation-rules CRUD endpoint (entity/trigger/condition/action schema covering `creative`/`asset`/`project`/`client`/`team_member`/`agent`/`workflow` entities). All rules are a hardcoded in-file array. Checked creative-app (which owns the `creative`/`asset` entities referenced) for an existing automation-rules surface — none found. `apps/app-shell-app/contracts/workflow` only provides a generic domain-agnostic workflow-graph contract, not this rule-engine's entity/trigger/condition shape. — STILL BLOCKED (2026-07-21, examined): deliberately NOT wired onto the CRM automations surface (`/backend/crm/automations`) built for the `automation/*` pages this pass. That surface is CRM contact-flow automations (`FrontendAutomation`: trigger/steps over contacts); this page is a different rule-engine shape (entity/trigger/condition/action over creative/asset/project/client/team_member entities that app-shell does not own). Forcing it onto CRM automations would misrepresent the data. Needs its own rule-engine backend in the owning domain (creative-app) — a separate blocker.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md:23`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tech/DNSHandlerPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: needs a DNS-provider/domain/record management endpoint (would proxy a real DNS provider such as Cloudflare). All `records`/providers/domains are hardcoded `useState` initial values; no DNS-integration controller exists anywhere in `services/App-Shell`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md:28`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tech/objects/agents/AgentsMetricsPage.tsx` — current: static-render (no signals) — BACKEND-BLOCKER (partial: base domain now exists): the human-workforce domain is now backed (`workforce_*` tables V281, `/backend/tech/workforce/*` in `services/tech/tech-service`, client `lib/workforceBackend.ts`). This page is an aggregate rollup (calls-handled/satisfaction trend + department distribution), which the current per-record list endpoints do not serve — remaining gap is a GROUP BY aggregate endpoint (e.g. GET `/backend/tech/workforce/metrics`). Deferred by this pass (aggregate, not the uniform list shape); left `[ ]`.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-18-app-shell-sandbox-tools-2026-07-21.md:27`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/AIStudioPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: unified multi-modal AI-generation endpoint (text/image/video/audio, with model+provider selection, e.g. `/backend/ai-studio/generate`); every model list, stat, and "Generate" action is hardcoded/no-op in-component (`setGeneratedContent('Generated content will appear here...')`), and no contract in `apps/app-shell-app/contracts/**` covers cross-modal generation (the existing `/api/openai`, `/api/gemini`, `/api/claude` routes are chat-plugin routes, not a content-generation contract matching this studio's multi-parameter text/image/video/audio shape).
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md:16`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/CharactersPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: digital-human/avatar model catalog + usage-stats endpoint (e.g. `/backend/characters/models`, `/backend/characters/stats`); model list and "Total Models"/"Videos Created" counters are hardcoded, and no contract exists for an avatar/digital-human domain anywhere under `apps/app-shell-app/contracts/**`. (Near-duplicate of `MetaHumanStudioPage.tsx` in this same shard — same blocker applies to both.)
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md:18`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/LeadScoring.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: lead-scoring rules engine + scored-lead records endpoint (e.g. `/backend/crm/lead-scoring/rules`, `/backend/crm/lead-scoring/leads`); scoring rules and leads are hardcoded `useState` seed arrays, and no contract under `apps/app-shell-app/contracts/crm/**` covers a scoring-rules/grade domain. No native crm-app surface implements this today (only unrelated `lead-magnets` and contact-insight features), so this is a genuine blocker, not a port.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md:24`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/MacroRecorderPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: persisted browser-automation macro-script library endpoint (e.g. `/backend/macro-recorder/scripts`); the page keeps a `savedScripts` library (not just a one-shot recorder) purely in local state, and no contract exists for a macro-automation domain anywhere in this repo.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md:25`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/MetaHumanStudioPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: digital-human/avatar model catalog + usage-stats endpoint (same need as `tools/CharactersPage.tsx` in this shard — the two pages share an identical hardcoded `models` array and header copy); no contract exists for an avatar/digital-human domain.
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md:29`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/tools/UbuntuServerAccessPage.tsx` — current: interactive-state (state) — BACKEND-BLOCKER: server-fleet health monitoring + remote command-execution API (infra/ops domain); current implementation is an entirely scripted/fake terminal (canned timestamps, private 10.10.x IPs) with no live host behind it, and a real remote-exec endpoint would need its own security review before it could exist at all
      <sub>`.agents/Scrolls/checklists/backend-hydration-shard-20-app-shell-sandbox-tools-2026-07-21.md:17`</sub>
- [ ] Group violations by owning app/domain.
      <sub>`.agents/Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md:19`</sub>

## Needs a deployed or public host (4)

Cannot be proven from local code — needs a real deployment.

- [ ] App readiness tracked in `.agents/knowledge-base/Scrolls/apps/Financescrolls/checklists/finance-production-readiness.md` — do not duplicate rows here.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/finance/market-checklist.md:6`</sub>
- [ ] If demo: rename route/README so it doesn't read as a production tool.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/utilities-status/market-checklist.md:7`</sub>
- [ ] Record the measurable success metric and production home per the graduation criteria in `creation-roadmap.md`.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/workflow-builder/market-checklist.md:9`</sub>
- [ ] Keep Sandbox-only demos isolated from production app bundles.
      <sub>`.agents/Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md:39`</sub>

## Checklists scanned (64)

- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/micro-apps/tokeneyesyou-com/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/SANDBOX.final.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/SANDBOX_APP_COMPLETION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/SANDBOX_INITIAL_STAGE_FINISH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/agent-builder/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/ai-studio/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/airtable-crm-sync/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/airtable-intake/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/camera/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/characters/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/creative-builder/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/crypto-analyzer/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/currency-commodities/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/currency-commodities-desk/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/dev/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/direct-mail/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/event-management/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/finance/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/hiring-signal-monitor/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/housing-analyzer/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/lead-scoring/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/macro-recorder/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/metahuman-studio/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/micro-app-template/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/responsive-qa-lab/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/screen-recording/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/short-key/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/social-accounts/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/trigger-links/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/ubuntu-server-access/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/utilities-status/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/video-editor/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/voice-assistant/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/workflow-builder/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/world-builder/market-checklist.md`
- `.agents/knowledge-base/Scrolls/apps/Sandboxscrolls/checklists/tools/_template/market-checklist.md`
- `.agents/Scrolls/checklists/app-to-app-sandbox-bridge-inventory.md`
- `.agents/Scrolls/checklists/APP_SHELL_SANDBOX_APPS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-05-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-06-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-08-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-09-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-10-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-11-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-12-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-13-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-14-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-15-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-16-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-17-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-18-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-19-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/backend-hydration-shard-20-app-shell-sandbox-tools-2026-07-21.md`
- `.agents/Scrolls/checklists/cto-move-8-sandbox-baseline-burndown-checklist.md`
- `.agents/Scrolls/checklists/full-ga-wave-4-tech-sandbox.md`
- `.agents/Scrolls/checklists/sandbox-route-runtime-verification-2026-07-16.md`
- `.agents/Scrolls/checklists/sandbox-to-app-page-index-2026-07-16.md`
- `.agents/Scrolls/checklists/SANDBOX_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_COMPONENTS_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_COMPONENT_CLASSIFICATION_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_DEPENDENCY_INVENTORY_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_LATEST_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_ROUTING_AUDIT_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SANDBOX_TO_APP_PAGE_INDEX_2026_07_16_REPORT_CHECKLIST_2026-07-23.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
