# Pixel And Event Instrumentation Strategy

Date: 2026-07-17

Status: source/contract/consent/taxonomy phases executed; production receipt lanes remain open in the checklist

Source index: [`PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.md`](../indexes/PIXEL_AND_EVENT_INSTRUMENTATION_INDEX_2026-07-17.md)

Readiness report: [`PIXEL_AND_EVENT_INSTRUMENTATION_READINESS_REPORT_2026-07-17.md`](../../../reports/frontend-and-design/PIXEL_AND_EVENT_INSTRUMENTATION_READINESS_REPORT_2026-07-17.md)

Execution checklist: [`pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md`](../../../Scrolls/checklists/pixel-and-event-instrumentation-strategy-execution-checklist-2026-07-17.md)

## Objective

Create one trustworthy event system across sites, apps, and tools where:

- every emitted name is registered and testable;
- consent controls every non-essential browser destination;
- first-party events remain durable and attributable;
- only intentional conversion signals reach ad providers;
- provider event names are stable and optimization-friendly;
- dashboards distinguish live data from examples and mock data;
- source, browser, backend, vendor, and attribution proof remain separate.

Implementation update: the deterministic index and uncataloged guard, catalog/contract repairs, consent primitive, conversion taxonomy, provider-runtime consolidation, per-lander reporting, deliberate Experience no-op decision, and analytics UI provenance are implemented. The strategy remains the architectural reference; the linked checklist is the live record for exact production-host, database, vendor, and attribution proof.

## North-Star Architecture

```text
User action
  ├─ First-party telemetry
  │    ├─ app platform event catalog → /backend/platform-events
  │    ├─ public lander events → /backend/tracking/pixel/events
  │    └─ experience events → collector only when explicitly enabled
  │
  └─ Marketing conversion forwarding
       └─ consent + canonical conversion mapping
            ├─ GA / Google Ads
            ├─ Meta
            ├─ LinkedIn / TikTok / Reddit / X / Snapchat / Pinterest / Microsoft Ads
            └─ PostHog when the owning surface enables it
```

The event catalog owns names and privacy metadata. First-party endpoints own durable collection. The provider mapper owns the smaller conversion subset. Individual apps and sites own triggers and business metadata, not vendor SDK orchestration.

## Strategic Principles

1. **Register before emitting.** No literal or contract event can reach `sendPlatformEvent` unless the canonical catalog contains it.
2. **Collect broadly, forward narrowly.** Domain and reliability events can remain first-party; only concrete marketing signals should be provider mapped.
3. **Consent is an input, not a component detail.** One shared consent state must gate every optional browser destination.
4. **Standard names at provider boundaries.** Use provider-standard conversions where semantics match; use stable purpose-specific names otherwise.
5. **One name per meaning.** Collapse display, schema, mock, contract, lander, and provider aliases into documented mappings.
6. **No mock/live ambiguity.** Example dashboards must say example; live dashboards must show data source, freshness, and empty/error states.
7. **Proof stays lane-specific.** Source completion is not browser receipt; vendor test events are not backend persistence; DB rows are not attribution correctness.
8. **Generate the index.** The row-level inventory should become a repeatable check, not a one-time report.

## Target Event Tiers

| Tier | Purpose | Examples | Destinations |
| --- | --- | --- | --- |
| Tier 0 — essential operational | Security, reliability, workflow audit | auth failures, provider degradation, sync failure | First-party only |
| Tier 1 — product analytics | Navigation, activation, feature usage | workspace bootstrap, onboarding completion, task completion | First-party and optionally PostHog |
| Tier 2 — marketing conversion | Acquisition and revenue milestones | page view, lead, booking submit, begin checkout, purchase, sign up | Consent-gated marketing providers plus first-party |
| Tier 3 — experience optimization | Placement/question/offer/decision signals | `placement.visible`, `question.completed`, `offer.accepted` | Experience collector only unless separately approved |
| Tier 4 — examples/config models | UI demonstrations and future schemas | Product mock tracking rows, Creative snippet events | No dispatch |

## Phase 0 — Establish Ownership And Guardrails

Goal: make the current truth machine-checkable before changing behavior.

Work:

- Declare `libraries/content/tracking/src/data/platform-event-catalog.json` the sole app platform event registry.
- Add a generated event index command that emits the Markdown/CSV counts used by this audit.
- Add a changed-file check that scans `sendPlatformEvent` literals and contract values and fails on uncataloged current sends.
- Add explicit registry fields or generated annotations for `frontend-emitted`, `backend-emitted`, `contract-reserved`, and `deprecated`.
- Define an owner for each app scope and each standalone site wrapper.
- Treat first-party lander events as a separate shared contract imported by browser, backend-client types, Creative launch configuration, and reporting.

Exit gate:

- The inventory regenerates deterministically.
- New uncataloged send attempts fail locally/CI.
- Every marketing-mapped row has an emitter-state label and owner.

## Phase 1 — Stop Silent Drops And Consent Defects

Goal: eliminate known false instrumentation before expanding coverage.

Work:

- Resolve the 11 current uncataloged send attempts.
- Resolve the five missing Customer Success contract keys and add focused type/runtime tests.
- Classify the 14 Finance contract-only names as cataloged backend/domain events, reserved future events, or removed contract drift.
- Build one consent-aware lander analytics mount primitive and use it on WA-AAS Home, Pricing, and published Creative landers.
- Ensure the first `lander.cookie_consent.accepted` transition is recorded without loading optional vendors before consent.
- Add browser coverage for deny, accept, reload, withdraw, and preview-suppression states.
- Disable or consent-gate the Sandbox legacy `PixelLoader` while it is being migrated.

Exit gate:

- Zero current uncataloged send attempts.
- Customer Success has no missing event constants.
- Pricing emits after in-session acceptance without reload.
- First acceptance is either durably recorded or deliberately excluded and documented.
- Sandbox cannot load optional pixels before permitted consent.

## Phase 2 — Define The Canonical Conversion Taxonomy

Goal: replace generic provider traffic with deliberate conversion semantics.

Work:

- Define canonical conversions: `page_view`, `view_content`, `generate_lead`, `booking_start`, `booking_submit`, `begin_checkout`, `add_to_cart`, `purchase`, `sign_up`, `complete_registration`, and a bounded reliability/custom set.
- For each provider, document the exact standard event, required parameters, value/currency rules, and dedupe/event-ID support.
- Review all 244 marketing-mapped platform rows. Keep marketing forwarding only where the event supports acquisition, conversion, revenue, or an approved audience use.
- Replace high-value generic `platform_event` outputs first: auth/signup, onboarding, lead, booking, checkout, purchase, and key offer actions.
- Keep operational/domain events first-party or PostHog-only by default.
- Make provider mapping test data generated from the same contract used by runtime.

Exit gate:

- Zero high-value conversion events use the generic `platform_event` name.
- Every provider-forwarded event has documented semantics and parameters.
- Generic mappings that remain have an explicit owner and justification.

## Phase 3 — Consolidate Pixel Runtimes

Goal: remove parallel browser SDK ownership.

Work:

- Migrate Sandbox from `PixelLoader`/localStorage configuration to the shared tracking runtime and consent state.
- Remove the byte-identical Tech and Sandbox `pixelTracking.ts` copies after all imports point to the shared owner.
- Decide whether the shared runtime or standalone wrapper owns page views on each public surface; prevent double firing.
- Move provider IDs/configuration to environment/server-owned configuration with safe public exposure rules.
- Keep first-party lander collection independent of optional ad providers.
- Add a provider debug/test mode that reports configured, suppressed, attempted, and dispatched states without leaking IDs.

Exit gate:

- One provider SDK loader implementation remains.
- No provider configuration depends on arbitrary localStorage values in production paths.
- Consent and page-view ownership tests pass across App Shell, Sandbox, public WA-AAS, and published Creative landers.

## Phase 4 — Verify Standalone Sites End To End

Goal: convert source-ready site events into production-proven conversions.

Order:

1. Lead Caravan.
2. WA-AAS.
3. Book With Benji.
4. Your Solar Info.
5. Your HVAC Info.
6. OneAndOnlyBenji.
7. Keystroke Lock only after repo/live ownership is decided.

For each site:

- verify exact deployed owner and source checkout;
- verify provider IDs without printing secret values;
- exercise each event family with consent accepted and denied;
- capture browser/network payloads;
- confirm first-party/backend records when applicable;
- confirm vendor test-event/dashboard receipts;
- validate event ID/dedupe and value/currency on revenue events;
- record the proof artifact and update the index readiness label.

Exit gate:

- Every indexed site event is `production-proven`, `source-only`, `blocked`, or `intentionally-disabled` with dated evidence.

## Phase 5 — Close App Emitter Coverage

Goal: make catalog mappings reflect actual product behavior.

Work by priority:

- App Shell: complete auth/onboarding/checkout mapping and dropped-name fixes.
- Creative: align platform events, first-party lander events, and launch configuration.
- Customer Success: repair contracts and verify all seven marketing-mapped rows.
- Projects: register/fix task custom-field and sprint-change events; classify 17 internal emitters.
- CRM: classify 36 catalog-only marketing rows; add real emitters only for approved use cases.
- Finance: classify 14 contract-only names and five catalog-only mappings.
- Chat: decide whether 11 contract-only mapped events are backend-emitted or reserved.
- Product: fix mutation-success and separate the mock tracking workspace from live platform telemetry.
- Legal and Tech: verify small current emitter sets after shared runtime consolidation.
- Front End, Game, Desktop: document an explicit telemetry decision before adding providers.

Exit gate:

- No marketing-mapped row has an unknown emitter state.
- Each app has focused source and browser proof for its approved conversion subset.
- Catalog-only rows are intentionally reserved or removed.

## Phase 6 — Complete First-Party Lander Attribution

Goal: make the lander collector the durable source for public acquisition journeys.

Work:

- Publish a shared `LanderEventName`/payload contract.
- Align Creative launch mappings to runtime `lander.*` names.
- Either implement `lander.element_interaction` or remove/disable it from enabled model defaults.
- Add per-lander filtering/grouping to the performance endpoint and client contract.
- Verify hostname-based tenant attribution on published custom domains.
- Verify CRM contact creation, anonymous-event stitching, managed form submission records, and retention cleanup.
- Define browser/server event ID propagation for provider dedupe where conversions are forwarded.
- Add operational metrics for accepted, blocked, storage unavailable, unmatched tenant, and stitched events.

Exit gate:

- Per-lander reporting is real, typed, and source-labeled.
- A lead journey can be traced from browser event to durable row to CRM contact without exposing sensitive IDs.
- Dedupe behavior is proven for forwarded conversion events.

## Phase 7 — Decide And Operationalize Experience Telemetry

Goal: resolve the current no-op ambiguity without mixing Experience events into pixels.

Decision options:

- **Enable selectively:** mount `ExperienceProvider` only on approved experiment/experience surfaces, verify collector and Redpanda topics, and document consent/identity rules.
- **Keep intentionally disabled:** add a visible developer status and tests that confirm the no-op mode is deliberate.

If enabled:

- start with the 14 placement/question events already called by shared primitives;
- verify collector health and server-side consent filtering;
- add booking/offer/decision/reward families only with product ownership;
- keep marketing forwarding off unless a separate privacy and optimization decision approves a specific aggregate signal.

Exit gate:

- No surface can mistake a no-op client for active telemetry.
- Enabled events have collector and topic proof; disabled events have explicit status.

## Phase 8 — Make Analytics Screens Honest

Goal: prevent examples and mock metrics from being read as live data.

Work:

- Label Product tracking workspace data as demo until connected to a collector.
- Normalize example names to canonical taxonomy and retain deliberate bad-name examples only inside validation education.
- Label Creative Pixel Setup snippets and conversion rows as examples/mock.
- Replace the “Live pixel rollup” label when the endpoint is unavailable or unverified; show source and freshness.
- Label Tech lander metrics/config as modeled data or connect them to real lander contracts.
- Remove stale documentation that claims removed Customer Success GTM templates or unmounted Tech pixels are active.

Exit gate:

- Every analytics dashboard declares `live`, `sample`, `mock`, or `unavailable` from its actual data source.

## Ownership Model

| Area | Primary owner | Required collaborators |
| --- | --- | --- |
| Canonical event catalog and generator | Content tracking / platform contracts | All app owners |
| Shared provider runtime and consent | App Shell platform | Public UI and site owners |
| First-party lander browser contract | Public UI / Creative | App Shell backend and CRM |
| First-party lander persistence/reporting | App Shell backend | Creative and CRM |
| Standalone wrapper triggers | Individual site owner | Platform tracking owner |
| App emitters | Individual app owner | Catalog owner |
| Experience SDK/collector | Experience platform | Design system and product owners |
| Live vendor verification | Release/runtime owner | Site/app owner and marketing operations |
| Index/checklist maintenance | Platform observability owner | Repo guardrail owner |

## Verification Matrix

| Change type | Minimum verification |
| --- | --- |
| Catalog/event name | Catalog validation, focused unit test, generated index diff |
| Provider mapping | Mapping unit tests for every provider family; metadata/value validation |
| Consent behavior | Browser test for denied/accepted/withdrawn states |
| First-party lander event | Browser request, backend acceptance, DB row, attribution/CRM proof |
| Site conversion | Exact deployed route, browser request, vendor test-event receipt |
| App conversion | Exact app route/action, platform POST, provider dispatch/test receipt |
| Experience event | Provider mount, collector response, topic/consumer proof |
| Dashboard status | Data-source contract, empty/loading/error/sample labels |

## Success Measures

- 0 uncataloged current send attempts.
- 0 missing event contract constants.
- 0 optional vendor loads before consent.
- 0 high-value conversions forwarded as generic `platform_event`.
- 100% of marketing-mapped rows have an owner and emitter state.
- 100% of indexed site conversion events have a dated proof status.
- 1 shared provider loader; 0 active duplicate pixel utilities.
- 100% of analytics dashboards label their data as live/sample/mock/unavailable.
- First-party lander conversion journeys have browser → backend → DB → CRM attribution proof.

## Stop Conditions

- Do not call a site/app production-proven without a vendor or first-party receipt.
- Do not add a provider mapping only to improve the green count; require a real optimization/reporting use.
- Do not mount Experience telemetry globally without consent, identity, retention, and collector ownership decisions.
- Do not delete a legacy utility until its active consumer and page-view ownership have been migrated and tested.
- Do not merge provider identifiers into logs, screenshots, reports, or generated indexes.
