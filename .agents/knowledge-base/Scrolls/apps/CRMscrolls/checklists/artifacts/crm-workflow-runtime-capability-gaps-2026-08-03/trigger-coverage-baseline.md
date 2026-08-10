# CRM Automation Trigger Coverage Baseline - 2026-08-03

Artifact for `crm-workflow-runtime-capability-gaps-2026-08-03.md` §1 row 1.

## Method

Dispatch has exactly **one chokepoint**: `PostgresCrmAutomationRepository.listActiveAutomationsByTrigger`
(`:1266`). A repo-wide grep over `services/ --include=*.kt` returns exactly **one** caller —
`CrmAutomationTriggerService.dispatchTrigger` (`services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt:90`).
That service exposes exactly **four** public entry points. Therefore a trigger type is event-dispatched
if and only if one of those four is called from production code; everything else cannot fire from an
event, by construction. This makes the table below exhaustive rather than a sampling.

Verified 2026-08-03 against the working tree. No database or container was involved.

## Status legend

- **WIRED** — a production call site dispatches this trigger from a real event.
- **DEAD** — dispatch function fully implemented, zero production callers.
- **NONE** — no dispatch path exists anywhere; the type is accepted by validation only.
- All 31 are additionally reachable **manually** via `POST /automations/{recordKey}/execute` and
  `/dry-run` (`AirtableCrmFrontendController.kt:192,181`), which bypass dispatch entirely. Manual
  reachability is **not** trigger coverage and must not be used to close a wiring row.

## Coverage: 2 WIRED / 2 DEAD / 27 NONE of 31

| # | Trigger (`CrmAutomationRuntime.kt:7-39`) | Status | Dispatch call site / note |
|---|---|---|---|
| 1 | `contact_created` | **WIRED** | `CrmEntityWriteService.kt:36` → `onContactCreated` |
| 2 | `contact_updated` | **WIRED** | `CrmEntityWriteService.kt:49` → `onContactUpdated` |
| 3 | `sms_replied` | **DEAD** | `CrmAutomationTriggerService.kt:33` `onSmsReplied` — implemented with full conversation context; zero callers |
| 4 | `email_replied` | **DEAD** | `CrmAutomationTriggerService.kt:57` `onEmailReplied` — implemented with full conversation context; zero callers |
| 5 | `form_submitted` | NONE | Producers write an **activity row** only: `LeadCaravanCrmForwarder.kt:446,650` (`activityType = "form_submitted"`) |
| 6 | `list_joined` | NONE | — |
| 7 | `tag_added` | NONE | — |
| 8 | `tag_removed` | NONE | — |
| 9 | `segment_entered` | NONE | — |
| 10 | `segment_exited` | NONE | — |
| 11 | `email_opened` | NONE | — |
| 12 | `email_clicked` | NONE | — |
| 13 | `email_bounced` | NONE | — |
| 14 | `purchase_completed` | NONE | — |
| 15 | `cart_abandoned` | NONE | — |
| 16 | `product_viewed` | NONE | — |
| 17 | `date_property` | NONE | Needs a scheduler that does not exist |
| 18 | `recurring_schedule` | NONE | Needs a scheduler that does not exist |
| 19 | `specific_date` | NONE | Needs a scheduler that does not exist |
| 20 | `page_visit` | NONE | Lander pixel writes `lander_form_submitted` / page-view activity only (`LanderPixelTrackingService.kt:204`) |
| 21 | `inactivity` | NONE | Needs a scheduler that does not exist |
| 22 | `event` | NONE | — |
| 23 | `api_trigger` | NONE | — |
| 24 | `webhook_received` | NONE | — |
| 25 | `manual_trigger` | NONE (manual-only) | No dispatch path; the `/execute` endpoint is the de facto implementation. Closest to functional of the 27 |
| 26 | `creative_submitted` | NONE | — |
| 27 | `creative_approved` | NONE | — |
| 28 | `creative_landing_page_created` | NONE | — |
| 29 | `creative_landing_page_published` | NONE | Test coverage asserts only the emitted **label** from a manual run (`PostgresCrmAutomationRepositoryTest.kt:78`), not dispatch |
| 30 | `creative_domain_verified` | NONE | — |
| 31 | `creative_asset_uploaded` | NONE | — |

## Blocking finding: the DEAD rows are not one-line fixes

`dispatchTrigger` requires an `AuthenticatedSession` with a non-null `organizationId`
(`CrmAutomationTriggerService.kt:87`) and a CRM `contactRecordKey`. The inbound SMS path has neither:

- `TwilioWebhookController.inboundSms` (`:374`) is signature-verified, **not** session-authenticated.
- It delegates to `TwilioChatBridgeService.ingestInboundSms` (`:128`), whose only identity is
  `twilioConfiguration.inboundOwnerUserId` from config. No organization, no workspace, no CRM contact.
- Repo-wide grep finds **no** system/service-session factory and **no** contact-by-phone resolver.

So wiring `sms_replied` (and by symmetry `email_replied`) requires three pieces that do not exist yet:

1. Tenant resolution — map an inbound number/address to organization + workspace.
2. Contact resolution — map the sender's phone/email to a CRM contact record key.
3. A system-session (or scope-only) path so a webhook with no user can dispatch safely.

This is a threading change across the webhook → bridge → CRM boundary, not an added call. It is the
reason §1's reply rows stayed open on 2026-08-03; sizing them as one-liners will underestimate them.

## Scheduler dependency

Triggers 17, 18, 19, and 21 (`date_property`, `recurring_schedule`, `specific_date`, `inactivity`)
cannot be wired before the §1 scheduler work lands — they are time-driven and there is no scheduler,
no resume state, and no periodic worker in the automation subsystem.
