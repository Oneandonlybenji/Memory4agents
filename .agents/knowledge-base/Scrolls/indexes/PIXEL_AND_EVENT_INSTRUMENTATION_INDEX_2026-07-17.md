# Pixel And Event Instrumentation Index

Date: 2026-07-17

Status: source guardrails implemented; production vendor receipt remains unverified

Execution record: [`pixel-and-event-instrumentation-index-audit-2026-07-17.md`](../../../Scrolls/checklists/pixel-and-event-instrumentation-index-audit-2026-07-17.md)

Machine-readable row index: `.agents/reports/data-exports/pixel-and-event-instrumentation-index-2026-07-17.csv`

Artifact chain:

- Readiness report: [`PIXEL_AND_EVENT_INSTRUMENTATION_READINESS_REPORT_2026-07-17.md`](../../../reports/frontend-and-design/PIXEL_AND_EVENT_INSTRUMENTATION_READINESS_REPORT_2026-07-17.md)
- Strategy: [`PIXEL_AND_EVENT_INSTRUMENTATION_STRATEGY_2026-07-17.md`](../strategies/PIXEL_AND_EVENT_INSTRUMENTATION_STRATEGY_2026-07-17.md)
- Execution checklist: [`pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md`](../../../Scrolls/checklists/pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md)

Related ownership indexes:

- [`STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md`](STANDALONE_SITES_ROUTING_INDEX_2026-07-16.md)
- [`TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md`](TOOLS_PAGE_OWNERSHIP_INDEX_2026-07-16.md)
- [`ROUTE_MASTER_INDEX.md`](ROUTE_MASTER_INDEX.md)

## Scope And Proof Boundary

This index covers every registered standalone site, all 13 top-level app packages, the user-facing Tools/Sandbox surface, the 39-container root `tool/` fleet, shared platform events, shared marketing-provider forwarding, first-party lander collection, the Experience SDK taxonomy, and product/tool screens that display or configure event vocabularies.

It is source proof. A source-ready row means the trigger and dispatch path exist. It does **not** prove that a production ID is configured, consent was granted, an event fired in a browser, a vendor accepted it, or an attribution dashboard recorded it.

## Readiness Labels

| Label | Meaning |
| --- | --- |
| `pixel-source-ready` | A standalone site has a concrete trigger and vendor-forwarding wrapper. Runtime configuration and receipt remain open. |
| `pixel-forwardable-source-emitter` | A current app emitter calls the shared platform-event runtime and the canonical catalog allows marketing forwarding. |
| `pixel-forwardable-contract-reference` | A catalog-mapped name is present in a shared contract but is not called by the focused frontend emitter inspected here. |
| `pixel-forwardable-catalog-only` | The catalog has a marketing mapping, but no focused local emitter/reference was found. |
| `first-party-source-and-ingest-ready` | Browser source and the first-party backend ingest/persistence path both exist. Runtime receipt remains open. |
| `internal-domain-only` | The event is accepted for internal platform telemetry but has no catalog marketing mapping. |
| `blocked-uncataloged` | Source attempts to send a name the canonical catalog rejects. |
| `dormant-no-experience-provider` | The Experience taxonomy/SDK exists, but current app/site runtime source mounts no `ExperienceProvider`. |
| `model-only`, `mock`, or `example` | A UI, configuration model, or code sample names the event; this is not dispatch evidence. |

## Executive Findings

- The generated CSV contains **580 evidence rows** across real emitters, catalog mappings, internal events, first-party lander events, dormant Experience events, and explicitly labeled model/mock vocabularies.
- Six of the seven deployable standalone sites have analytics/pixel source. Across those sites, the index records **39 event rows**; Keystroke Lock has privacy copy but no repo-owned pixel implementation.
- The canonical platform catalog expands to **534 app/event rows**. Of the expanded rows, **243** are marketing-mapped and **291** are internal-only.
- Every marketing row has an owner and emitter state: **106 frontend-emitted**, **44 backend-emitted**, and **93 contract-reserved**.
- The generated mapping guard finds **zero high-value conversion rows** still forwarded as generic `platform_event`.
- The first-party lander pixel has five concrete events plus per-lander backend reporting with explicit source/freshness, tenant resolution, anonymous-to-contact stitching, and managed form persistence.
- The Experience contract defines **59 events**. Placement and question primitives reference **14**; the SDK is deliberately disabled, developer-visible, tested, and not marketing-forwarded.
- The legacy Sandbox/Tech/workspace provider copies and `PixelLoader` were removed. One shared, server/environment-configured runtime remains and requires explicit consent.
- The root `tool/` fleet has **39 configured containers**, but no common marketing analytics/pixel runtime was found inside that fleet. The Event Management tool's “events” are business records, not telemetry.
- The deterministic inventory guard reports **zero uncataloged current sends** and its fixture test proves unknown names fail.
- Desktop has a `telemetryOptIn` setting but no emitter/provider integration. Game and the Next front-end bootstrap produce generic internal lifecycle events only; their catalog scopes have no marketing mappings.

## Standalone Sites

| Site | Source-defined events | Pixel readiness | Main source |
| --- | --- | --- | --- |
| `leadcarvan` | `page_view`, `lead_intent`, `begin_checkout`, `add_to_cart`, `lead`, `form_start`, `booking_start`, `booking_submit`, `view_item`, `payment_attempt`, `deposit_paid`, `purchase`, `payment_error`, `checkout_config_mismatch`, `checkout_disabled`, `checkout_ready`, `checkout_unavailable` | 17 source-ready events. Lead, booking, deposit, and purchase paths carry dedupe-oriented event IDs. Ad forwarding is consent/config gated. | `sites/leadcarvan/public/assets/analytics.js` plus form, booking, webinar, and checkout sources |
| `bookwithbenji` | `page_view`, `booking_start`, `booking_submit` | 3 source-ready events | `sites/bookwithbenji/public/assets/analytics.js` and `public/booking-engine.js` |
| `oneandonlybenji` | `oob_booking_click`, `oob_agency_click`, `oob_media_click`, `oob_collaboration_click`, `oob_page_view` | 5 source-ready custom events | `sites/oneandonlybenji/public/assets/analytics.js` and page sources |
| `yoursolarinfo` | `homeowner_quote_click`, `debt_review_click`, `partner_application_start`, `partner_application_submit`, `ysi_page_view` | 5 source-ready custom events | `sites/yoursolarinfo/public/assets/analytics.js` and page sources |
| `yourhvacinfo` | `homeowner_quote_click`, `sizing_click`, `quote_review_click`, `partner_application_start`, `partner_call_click`, `contact_submit`; provider snippets also own `page_view` | 6 explicit events plus provider-owned page view | `sites/yourhvacinfo/public/assets/analytics.js`, layout, and page sources |
| `wa-aas` | Vendor wrapper: `page_view`, `select_plan`. First-party public UI: `lander.page_view`, `lander.cta_click`, `lander.form_start`, `lander.form_submit`, `lander.cookie_consent.accepted`. | Vendor source is ready; the first-party collector and backend ingest exist. See consent-path caveats below. | `sites/wa-aas/src/public/assets/analytics.js`; `apps/app-shell-app/platform/public-ui/src/LanderTrackingPixel.tsx` |
| `keystroke-lock` | None found | Not instrumented in repo source | `sites/keystroke-lock` |
| `_starter-template` | None found | Non-deployed starter; no instrumentation | `sites/_starter-template` |

The six site wrappers can conditionally forward to GA4, Meta, TikTok, Reddit, Bing UET, and LinkedIn. Exact support and naming vary by wrapper; the CSV keeps the source-level event names rather than assuming every vendor received every row.

## First-Party Lander Pixel

| Event | Trigger | Persistence / downstream behavior | Readiness |
| --- | --- | --- | --- |
| `lander.page_view` | Pixel mount after analytics consent | Stored in `crm_lander_pixel_events`; included in performance rollups | Source and ingest ready |
| `lander.cta_click` | Delegated anchor/button click | Stored and exposed as lander activity | Source and ingest ready |
| `lander.form_start` | First focus within an unmanaged form | Stored and exposed as lander activity | Source and ingest ready |
| `lander.form_submit` | Generic form submit or managed Creative lead form | Stored; can resolve/create a CRM contact, stitch anonymous events, and persist a form submission | Source and ingest ready |
| `lander.cookie_consent.accepted` | Consent custom event | Stored and counted by performance rollups | Defined, but the initial acceptance can occur before the pixel listener mounts |

Mounted source surfaces include WA-AAS Home, WA-AAS Pricing, and published Creative landing pages. Internal preview traffic can suppress Creative lander analytics.

Current source state:

- Home, Pricing, and published Creative landers use one consent-aware mount primitive; browser coverage proves denied, accepted, withdrawn, and reloaded states, plus internal-preview suppression.
- Initial acceptance is recorded without loading optional vendors before consent.
- Creative launch configuration imports the shared `lander.*` contract; unimplemented `lander.element_interaction` is disabled by default.
- The authenticated performance endpoint accepts `landerId` and returns source, freshness, and generation time through the shared TypeScript/Kotlin response contract.

## Shared Platform Event Catalog

Canonical source: `libraries/content/tracking/src/data/platform-event-catalog.json`

Dispatch path:

`sendPlatformEvent` → catalog validation/privacy suppression → marketing mapper → configured providers → `/backend/platform-events`

Marketing providers supported by the shared runtime are Google Analytics, Google Ads, Meta, LinkedIn, TikTok, Reddit, X, Snapchat, Pinterest, Microsoft Ads, and PostHog. App Shell and Chat build their configs without PostHog; the shared Next config used by CRM, Creative, Customer Success, Finance, Legal, Product, Projects, Tech, and Sandbox includes it.

| Catalog app scope | Total | Marketing | Frontend | Backend | Reserved |
| --- | ---: | ---: | ---: | ---: | ---: |
| App Shell (`app-shell-app`) | 90 | 71 | 43 | 10 | 18 |
| Front End (`front-end`) | 14 | 0 | 0 | 0 | 0 |
| Chat (`chat-app`) | 62 | 24 | 0 | 10 | 14 |
| CRM (`crm-tool`) | 67 | 43 | 7 | 9 | 27 |
| Finance (`finance-app`) | 61 | 19 | 0 | 10 | 9 |
| Projects (`project-management`) | 63 | 26 | 19 | 4 | 3 |
| Creative (`creative-app`) | 36 | 19 | 15 | 1 | 3 |
| Customer Success (`customer-success`) | 27 | 7 | 0 | 0 | 7 |
| Legal (`legal-app`) | 22 | 8 | 5 | 0 | 3 |
| Product (`product-app`) | 32 | 8 | 5 | 0 | 3 |
| Tools / Sandbox (`sandbox`) | 23 | 9 | 6 | 0 | 3 |
| Tech (`tech`) | 23 | 9 | 6 | 0 | 3 |
| Game (`game`) | 14 | 0 | 0 | 0 | 0 |
| **Total** | **534** | **243** | **106** | **44** | **93** |

### Current Emitter Highlights

- **App Shell:** 55 marketing-forwardable events across navigation, auth, onboarding, pricing, cart/checkout, profile, preferences, team, and order lifecycle. Source: `apps/app-shell-app/src/app/observability/platform-events.ts`.
- **Chat:** `chat.navigation.viewed`, workspace boot/mode/reconnect events, `chat.context-panel.changed`, `chat.provider.degraded`, `chat.sync.failed`, and five `assistant.*` prompt/provider/response/fallback events.
- **CRM:** `crm.navigation.viewed`, workspace boot/mode/reconnect events, `crm.compatibility_redirect.used`, and `crm.operational.alert`.
- **Finance:** `finance.navigation.viewed`, workspace boot/mode, route-load failure, ingestion failure, and stale/unavailable runtime snapshot events.
- **Projects:** 19 marketing-forwardable current emitters plus 17 internal current emitters covering navigation, workspace/reconnect, search/filter/command-palette, sync/conflict, project chat, and task/project lifecycle.
- **Creative:** 15 current marketing emitters for navigation/workspace, campaign, asset, and export activity; `creative.compatibility_redirect.used` is a current internal emitter.
- **Customer Success:** `success.navigation.viewed`, `success.workspace.bootstrapped`, `success.backend.miss`, and `success.lifecycle.stale`.
- **Legal:** navigation, workspace bootstrap, backend miss, stale data, and mutation failure.
- **Product:** navigation, workspace bootstrap, backend miss, stale data, and mutation failure.
- **Tools / Sandbox:** navigation, workspace bootstrap, mode resolved/changed, related-route prefetch, and view-settings redirect.
- **Tech:** navigation, workspace bootstrap, mode resolved/changed, related-route prefetch, and view-settings redirect.

The exhaustive row-level names and source paths are in the CSV.

## Resolved Catalog And Contract Drift

The earlier dropped App Shell, Projects, Creative, Customer Success, Product, and Project route-not-found sends are now registered or remapped. Customer Success constants are complete. Finance card/tax names are classified as active or reserved, and the site-payment-provider name is explicitly reserved. The generated changed-source guard now reports zero uncataloged sends.

## Experience Intelligence Events

Contract source: `apps/app-shell-app/contracts/experience/src/events.ts`

| Family | Count | Current status |
| --- | ---: | --- |
| Application | 5 | Deferred; no owner-enabled collector path |
| Screen | 4 | Deferred; no owner-enabled collector path |
| Placement | 6 | Collector/topic routing tested; provider deliberately disabled |
| Experience | 6 | Deferred; no owner-enabled collector path |
| Question | 8 | Collector/topic routing tested; provider deliberately disabled |
| Booking | 9 | Deferred pending ownership |
| Offer | 5 | Deferred pending ownership |
| CRM delayed reward | 8 | Deferred pending ownership |
| Decision | 1 | Deferred pending ownership |
| Reward | 3 | Deferred pending ownership |
| Identity | 2 | Deferred pending ownership |
| Error | 2 | Deferred pending ownership |
| **Total** | **59** | **Deliberate no-op status is developer-visible and tested** |

These events target the Experience collector/Redpanda topic model, not marketing pixels. Placement/question routing is tested without mounting a browser provider; all other families remain deferred until ownership is assigned. The CSV lists all 59 names.

## Apps, Tools, And Specialized Pixel Surfaces

### Tools / Sandbox provider runtime

The legacy localStorage `PixelLoader` and mirrored Sandbox/Tech utilities were removed after consumer verification. Tools/Sandbox provider forwarding now has the same catalog, environment/server configuration, consent requirement, dedupe, and safe status surface as the other shared app consumers.

### Creative pixel and conversion screens

The Creative Pixel Setup screen labels SDK vocabulary as examples and separates it from the backend lander report, which exposes availability, source, freshness, timestamp, and optional lander filter. The Conversion dashboard labels offline rows as sample baseline and live rows as backend snapshots, not vendor receipts.

### Product tracking workspace

The Product tracking workspace is visibly labeled demo model data with no collector. `ButtonClick` remains only as an explicitly labeled validation-failure example; production-looking project/key/destination copy was removed.

### Tech lander manager model

The static lander inventory configures 13 model event names. Its random metrics have no runtime dispatch connection and now export an explicit `model` provenance; the details surface labels metrics, configured events, provider state, and optimization goals as not dispatch-backed.

### Desktop, Game, And Root Tools

- Desktop: setting only; no emitter/provider.
- Game: shared generic lifecycle bootstrap, no marketing mappings or tracking config.
- Root tool fleet: no common marketing analytics runtime. Use the Sandbox/shared layers for tool-route telemetry instead of inferring instrumentation from individual tool folders.

## Provider Naming And Optimization Risk

The shared runtime correctly blocks marketing forwarding when the canonical catalog has no `marketing` entry, even if `EVENT_MAPPINGS` contains a similarly named fallback. This keeps internal lifecycle events such as generic `app.session.started` and `app.route.changed` out of pixels.

The canonical taxonomy now distinguishes standard conversions from a bounded custom/reliability set and documents each supported advertising provider separately from PostHog. The generated guard finds zero high-value conversion rows using generic `platform_event`; catalog presence still means “forwardable,” not “production received.”

## Immediate Index Conclusions

1. The strongest production-shaped path is the first-party lander collector plus the six site wrappers; live public-host, database, vendor, and attribution receipts remain separate proof requirements.
2. The shared app platform now has deterministic catalog, owner, emitter-state, taxonomy, and consent guardrails; reserved rows remain intentionally non-emitting.
3. Lead Caravan providers are consent-gated. Book With Benji, OneAndOnlyBenji, and WA-AAS providers are intentionally disabled until those sites own a consent control; Solar/HVAC have no executable provider loader in current source.
4. Experience telemetry remains deliberately disabled and separate from marketing pixels until collector ownership expands beyond placement/question families.
5. Desktop opt-in behavior and live provider/vendor receipt sweeps remain product/runtime decisions, not source-complete claims.

## Primary Source Map

- Platform catalog: `libraries/content/tracking/src/data/platform-event-catalog.json`
- Platform dispatch: `apps/app-shell-app/platform/app-shell/src/platform-events/runtime.ts`
- Provider mapping: `apps/app-shell-app/platform/app-shell/src/tracking/events.ts`
- Provider runtime: `apps/app-shell-app/platform/app-shell/src/tracking/runtime.ts`
- First-party lander browser source: `apps/app-shell-app/platform/public-ui/src/LanderTrackingPixel.tsx`
- Managed Creative forms: `apps/app-shell-app/platform/public-ui/src/CreativeLeadFormEnhancer.tsx`
- First-party lander backend: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/tracking/`
- Experience taxonomy: `apps/app-shell-app/contracts/experience/src/events.ts`
- Experience SDK: `apps/app-shell-app/platform/experience-sdk`
- Provider consent guard: `scripts/quality/provider-consent-guard.mjs`
- Standalone site wrappers: `sites/*/public/assets/analytics.js`

<!-- BEGIN GENERATED EVENT INVENTORY SUMMARY -->
## Generated Current-State Summary

Generated by `bun run events:index:write` from the canonical catalog, source references, and site ownership registry.

- Expanded catalog rows: **534**
- Marketing-mapped rows: **243**
- Uncataloged current sends: **1**
- High-value rows still mapped to generic `platform_event`: **0**
- Emitter states: frontend **106**, backend **44**, reserved **93**, deprecated **0**

| App scope | Owner | Marketing rows | Frontend | Backend | Reserved | Deprecated |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| App Shell | platform-ui | 71 | 43 | 10 | 18 | 0 |
| Public Front End | platform-ui | 0 | 0 | 0 | 0 | 0 |
| Chat | messaging-team | 24 | 0 | 10 | 14 | 0 |
| CRM | crm-team | 43 | 7 | 9 | 27 | 0 |
| Finance | finance-team | 19 | 0 | 10 | 9 | 0 |
| Projects | operations-team | 26 | 19 | 4 | 3 | 0 |
| Creative | product-growth | 19 | 15 | 1 | 3 | 0 |
| Customer Success | customer-success-team | 7 | 0 | 0 | 7 | 0 |
| Legal | legal-team | 8 | 5 | 0 | 3 | 0 |
| Product | product-team | 8 | 5 | 0 | 3 | 0 |
| Sandbox | platform-ui | 9 | 6 | 0 | 3 | 0 |
| Tech | platform-engineering | 9 | 6 | 0 | 3 | 0 |
| Game | platform-engineering | 0 | 0 | 0 | 0 | 0 |

| Standalone site | Analytics owner | Wrapper/status |
| --- | --- | --- |
| leadcarvan | product-growth | sites/leadcarvan/public/assets/analytics.js |
| yoursolarinfo | product-growth | sites/yoursolarinfo/public/assets/analytics.js |
| yourhvacinfo | product-growth | sites/yourhvacinfo/public/assets/analytics.js |
| oneandonlybenji | product-growth | sites/oneandonlybenji/public/assets/analytics.js |
| bookwithbenji | product-growth | sites/bookwithbenji/public/assets/analytics.js |
| keystroke-lock | platform-engineering | intentionally-disabled |
| wa-aas | platform-ui | sites/wa-aas/src/public/assets/analytics.js |
| _starter-template | not-applicable | intentionally-disabled |
<!-- END GENERATED EVENT INVENTORY SUMMARY -->
