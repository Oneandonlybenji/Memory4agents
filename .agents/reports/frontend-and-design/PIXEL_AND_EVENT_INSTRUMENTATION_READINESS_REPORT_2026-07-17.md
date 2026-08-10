# Pixel And Event Instrumentation Readiness Report

Date: 2026-07-17

Source index: [`PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.md`](../../knowledge-base/Scrolls/indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.md)

Machine-readable evidence: `.agents/reports/data-exports/pixel-and-event-instrumentation-index-2026-07-17.csv`

Strategy: [`PIXEL_AND_EVENT_INSTRUMENTATION_STRATEGY_2026-07-17.md`](../../knowledge-base/Scrolls/strategies/PIXEL_AND_EVENT_INSTRUMENTATION_STRATEGY_2026-07-17.md)

Execution checklist: [`pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md`](../../Scrolls/checklists/pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md)

## Assessment

Overall source readiness is **green with open runtime proof**: the repo now has deterministic catalog/inventory guards, explicit ownership and emitter states, a coherent conversion taxonomy, one consent-aware provider runtime, consent-safe lander collection, and honest analytics UI provenance. Production browser, database, vendor, and attribution receipts remain yellow/open and are not inferred from source.

The strongest path is the first-party lander collector. It has browser emitters, request validation, persistence, tenant attribution, CRM identity stitching, retention behavior, and per-lander performance aggregation with source/freshness metadata. The widest path is the shared platform catalog: 243 expanded app/event rows can reach marketing providers. The remaining weakness is proof availability: no source test can substitute for the exact production host, authenticated database receipt, vendor test-event receipt, or attribution dashboard.

## Readiness Scorecard

| Area | Source status | Runtime status | Assessment |
| --- | --- | --- | --- |
| Standalone site wrappers | 6 of 7 deployable sites instrumented; ownership explicit | Lead Caravan gated; Book/OOB/WA providers intentionally disabled; vendor receipts open | Green privacy posture, yellow runtime |
| Shared app platform events | 243 marketing rows; all owned and state-classified | No cross-app production browser/vendor receipt sweep | Green source, yellow runtime |
| First-party lander pixel | 5 emitters, persistence, stitching, per-lander report | Production custom-host/database receipt still open | Green source, open runtime |
| Provider taxonomy quality | Canonical taxonomy and provider matrix | Zero high-value generic `platform_event` rows | Green |
| Catalog integrity | Deterministic generator plus uncataloged fixture guard | Zero uncataloged current sends | Green |
| Customer Success contract integrity | Constants, catalog, and focused tests aligned | Production receipt not swept | Green source |
| Consent/privacy | Shared provider runtime requires explicit consent | Public-host/provider verification remains separate | Green source/browser test |
| Experience telemetry | 59-event taxonomy; deliberate no-op status and tests | Placement/question topic routing tested; provider disabled | Green decision state |
| Tools/Sandbox | Shared platform events use the one consent-aware runtime | Production receipt not swept | Green source, yellow runtime |
| Root tool fleet | 39 configured containers inventoried | No common marketing analytics layer found | Red if tool-level analytics is required |
| Desktop | Opt-in setting exists | No emitter/provider | Red if telemetry is required |
| Game/front-end platform bootstrap | Generic lifecycle bootstrap exists | No marketing mapping/provider path | Gray / internal only |

## Quantitative Findings

- 580 evidence rows in the deterministic durable CSV.
- 534 expanded canonical platform app/event rows.
- 243 platform rows are marketing-mapped and 291 are internal-only.
- 106 marketing rows are frontend-emitted; 44 are backend-emitted; 93 are contract-reserved.
- 0 uncataloged current sends.
- 0 high-value conversion rows resolve to generic `platform_event`.
- 39 standalone-site event rows across six instrumented sites.
- 5 first-party lander events.
- 59 Experience events, all dormant without a mounted provider.
- 13 catalog scopes and 8 site entries have explicit owners or not-applicable status.
- 41 model/mock event rows in Product, Creative, and Tech surfaces that must not be confused with dispatch evidence.

## What Is Ready Now

### Source-ready site conversions

Lead Caravan has the deepest usable conversion vocabulary: lead intent, lead, form start, booking start/submit, checkout start, cart, item view, payment attempt, deposit, purchase, and error/readiness states. Book With Benji has a compact booking funnel. OneAndOnlyBenji, Your Solar Info, and Your HVAC Info have explicit CTA/application/contact events. WA-AAS has vendor page/plan-selection tracking plus the separate first-party lander collector.

These are ready for a configuration-and-receipt verification pass. They should not yet be labeled production-proven.

### Shared app events with current emitters

App Shell, Chat, CRM, Finance, Projects, Creative, Customer Success, Legal, Product, Sandbox, and Tech all have marketing-forwardable current emitter evidence. App Shell has the broadest conversion surface; Projects has the richest internal/domain emitter surface. Reliability events in Chat, Finance, Legal, Product, and Customer Success are explicitly mapped and can support operational analysis as well as marketing/provider forwarding.

### First-party lander collection

`lander.page_view`, `lander.cta_click`, `lander.form_start`, and `lander.form_submit` have complete browser-to-backend source paths. Form submissions can resolve/create contacts, stitch prior anonymous events, and record CRM form submissions. This is the best foundation for durable attribution because the event is not dependent solely on a third-party browser vendor.

## Critical Findings

This section preserves the original audit findings as historical context. Every R1-R9 source issue below is resolved in the execution checklist; their production receipt lanes remain governed by the separate proof requirements later in this report.

### R1 — Resolved: current app code sent names the catalog dropped

Severity: high

Resolution: registered/remapped all named sends and added a generated changed-source guard; current uncataloged count is zero.

The runtime validates each name against the canonical catalog. Eleven current source attempts therefore fail before backend persistence and marketing dispatch:

- App Shell: five profile/team names.
- Projects: two task-change names.
- Creative: two workflow/onboarding names.
- Customer Success: one save-plan name.
- Product: one mutation-success name.

Consequence: the UI appears instrumented, but no event leaves the runtime.

Required remedy: either register each event with correct lane/privacy/marketing metadata or replace it with an existing canonical event. Add a changed-file guard that extracts literal/contract event names and fails on uncataloged sends.

### R2 — Resolved: Customer Success referenced missing contract constants

Severity: high

Resolution: shared constants/catalog entries and focused contract/observability tests are aligned.

The observability module references five keys that `CUSTOMER_SUCCESS_PLATFORM_EVENTS` does not define. The intended events are dashboard viewed, mutation failed, lifecycle empty, export generated, and escalation created.

Consequence: the event source is internally inconsistent and may fail type/build checks or resolve to undefined at runtime depending on the consuming build path.

Required remedy: decide which events are real, add them to the shared contract and canonical catalog together, then add focused tests.

### R3 — Resolved: consent handling was inconsistent

Severity: high

Resolution: Home, Pricing, and published Creative landers share one consent primitive; Sandbox legacy loading was removed; browser tests cover deny, accept, withdraw, reload, and preview suppression.

Three different consent behaviors coexist:

- Standalone site wrappers generally gate ad pixels.
- Home and published Creative landers mount first-party tracking after analytics consent.
- Sandbox mounts a localStorage-configured legacy pixel loader with no consent gate.

WA-AAS Pricing mounts `LanderTrackingPixel` directly. When consent is initially absent, its effect returns; accepting through the adjacent banner does not change the pixel props or re-run the effect. Home/Creative remount correctly, but their initial acceptance event can precede the listener that records `lander.cookie_consent.accepted`.

Required remedy: make one consent-aware mounting primitive, use it on Home, Pricing, Creative landers, Sandbox, and future sites, and add browser tests for deny → accept → event and accept → withdraw behavior.

### R4 — Resolved for high-value conversions: provider naming was too generic

Severity: high

Resolution: the taxonomy/provider matrix is documented and generated tests prove zero high-value conversions use generic `platform_event`.

The catalog defaults 242 of 244 marketing rows to `platform_event`; runtime overrides improve some important names, but 176 expanded rows still use the generic name.

Consequence: original event names remain metadata, but provider dashboards and ad optimization receive a large undifferentiated event stream. This weakens conversion selection, reporting, and automated bidding.

Required remedy: define a small canonical conversion layer (`page_view`, `generate_lead`, `begin_checkout`, `purchase`, `sign_up`, `complete_registration`, reliability/custom events) and map only qualified domain signals into it. Internal/domain events should remain first-party or PostHog events unless a concrete marketing use exists.

### R5 — Resolved: catalog presence overstated effective app coverage

Severity: medium-high

Resolution: every marketing row now carries `frontend-emitted`, `backend-emitted`, or `contract-reserved` state in the generated index.

Eighty marketing-mapped rows are catalog-only, led by CRM with 36 and App Shell with 17. Twenty-two more are contract/source references without focused current emitter calls.

Consequence: a catalog dashboard can imply coverage that the current UI does not trigger.

Required remedy: add a generated `emitter_state` dimension to the catalog index and require each marketing-mapped event to be labeled `frontend-emitted`, `backend-emitted`, `contract-reserved`, or `deprecated`.

### R6 — Resolved: first-party lander configuration vocabulary had drifted

Severity: medium

Resolution: browser emitters and Creative launch configuration import the shared `lander.*` contract; the unimplemented element event is disabled.

The Creative launch model maps `page_view`, `cta_click`, `form_start`, `form_submit`, and `element_interaction` to strings prefixed `crm_lander_pixel_events.*`, while the browser runtime emits `lander.*`. `element_interaction` is enabled in the model but has no runtime emitter.

Consequence: the UI/configuration can describe a mapping that is not the actual dispatch contract.

Required remedy: expose a shared TypeScript contract for the five lander event names and import it into the launch model, renderer, enhancer, reporting client, and tests.

### R7 — Resolved: legacy pixel utilities were duplicated and partially mounted

Severity: medium

Resolution: duplicate utilities and `PixelLoader` were removed; one environment/server-configured, consent-required shared runtime remains.

The same `pixelTracking.ts` implementation exists in Tech, Sandbox, and shared workspace UI. Sandbox mounts the shared `PixelLoader`; Tech does not import its copy. Conversion helpers exist but have no current callers.

Consequence: configuration, consent behavior, provider naming, and fixes can drift among copies.

Required remedy: choose the shared provider runtime as the owner, remove local duplicates after consumers migrate, and make provider configuration server/environment owned rather than arbitrary localStorage state.

### R8 — Resolved: analytics screens mixed modeled vocabulary with real systems

Severity: medium

Resolution: Product, Creative, and Tech surfaces now identify demo/sample/model/backend/unavailable provenance and have focused regression tests.

The Product tracking workspace, Creative Pixel Setup screen, Creative conversion dashboard, and Tech lander inventory contain event names and realistic metrics without collection proof. The Product schema even displays multiple naming dialects (`Page View`, `page_view`, `pageview`, `Button Click`, `ButtonClick`).

Consequence: operators can mistake illustrative data for live telemetry and copy inconsistent names into new integrations.

Required remedy: visibly label demo data, connect screens to real contracts before claiming live status, and reuse the canonical taxonomy for examples.

### R9 — Resolved decision: Experience telemetry remains deliberately disabled

Severity: medium, decision-dependent

Resolution: developer-visible no-op status, placement/question topic-routing tests, deferred-family ownership, and marketing-forwarding prohibition are explicit.

The taxonomy and SDK are coherent, and design-system placement/question primitives call the hook. Without `ExperienceProvider`, those calls use the no-op client.

Consequence: teams can believe experience telemetry is active when it is not.

Required remedy: either mount and verify the provider on explicitly approved surfaces or add an intentional-disabled status/guard. Do not route these events into marketing pixels by default.

## Site Readiness Priorities

| Priority | Site | Next proof needed |
| ---: | --- | --- |
| 1 | Lead Caravan | Consent states, vendor IDs, browser network calls, event IDs/dedupe, purchase/lead receipts |
| 2 | WA-AAS | Verify first-party DB receipt and plan-selection vendor mapping on the exact public owner |
| 3 | Book With Benji | Booking start/submit browser and vendor receipt proof |
| 4 | Your Solar Info | Quote/debt/application browser and vendor receipt proof |
| 5 | Your HVAC Info | Resolve explicit vs snippet-owned page-view behavior; verify contact/application events |
| 6 | OneAndOnlyBenji | Verify CTA and page-view custom-event receipts |
| 7 | Keystroke Lock | Decide whether repo-owned instrumentation is in scope; implement only after ownership decision |

## App Readiness Priorities

| Priority | Surface | Reason |
| ---: | --- | --- |
| 1 | App Shell | Highest-value auth/onboarding/checkout production receipt proof |
| 2 | Creative + first-party landers | Custom-host, database, form, and attribution receipts |
| 3 | Customer Success | Production emitter and destination receipt proof |
| 4 | Projects | Rich emitter set; verify internal-only and marketing lanes separately |
| 5 | CRM | Backend invoice and reserved-row production classification proof |
| 6 | Finance | Backend card/tax/merchant event receipt proof |
| 7 | Chat | Backend conversation-control and reserved-row receipt proof |
| 8 | Product | Production emitter receipt; modeled workspace remains explicitly demo |
| 9 | Sandbox / Tools | Production shared-runtime receipt after consent/configuration |
| 10 | Legal / Tech | Small valid current emitter sets; verify provider receipt after shared fixes |
| 11 | Front End / Game / Desktop | Decide desired telemetry scope before implementation |

## Proof Still Required

To move a source-ready row to production-proven, capture each lane separately:

1. Source proof: trigger, stable name, catalog/config entry, consent behavior.
2. Browser proof: exact route/action, request payload, suppression when denied.
3. Backend proof: accepted response and durable record for first-party/platform endpoints.
4. Vendor proof: provider helper/network call and dashboard/test-event receipt.
5. Attribution proof: event ID/dedupe behavior, campaign parameters, identity/contact stitching.
6. Regression proof: focused tests and a generated index with zero uncataloged current sends.

## Report Conclusion

The repo does not need another parallel analytics system. It needs consolidation around two explicit lanes:

- **First-party product/attribution telemetry:** platform events, lander events, Experience events, PostHog, and backend persistence with clear ownership and consent.
- **Marketing conversion forwarding:** a small, deliberate subset mapped to provider-standard names with live receipt proof.

The accompanying strategy supplied that sequence. Source/contract/consent/taxonomy work is now implemented; the live checklist keeps external production receipt requirements open instead of rounding them up from local proof.
