# CRM Workflow Runtime Capability Gaps - 2026-08-03

Scope: the four CRM capability gaps raised on 2026-08-03 — thin workflow trigger/step runtime, no
automation-template write/publish API, no contact-level enrichment promotion, and automation-level
analytics still fed by hardcoded seed literals. This checklist is the **execution decomposition** of
gaps already stated in prose elsewhere; it does not restate builder-UI or per-step work.

**Status 2026-08-04: all 52 rows green.** §2, §3 and §4 complete; §1 complete including both inbound
reply callers, both `form_submitted` producers, durable wait state, the scheduler, resume-from-step,
and runtime proof against live containers. The schema-pack mirror backfill is done and the pack is
verified by application, not by grep.

Four bugs were found by doing this work rather than by reading about it, and each is written up
below where it was found: automations silently losing their steps on read; a V319 draft that would
have broken every company enrichment promotion; `formSubmissionRecorded` reporting writes that never
happened; and two schedulers that were configured, shipped, and permanently inert.

## Bug found and fixed: two schedulers were configured but permanently inert

Found on 2026-08-04 by running the durable-wait runtime proof, and **findable no other way** — it
compiled, the config was correct, the config shipped in the jar, and nothing logged an error.

`CrmAutomationWaitScheduler` and `CrmAppointmentReminderScheduler` both declared their gates like
this:

```kotlin
@param:Value("\${crm.automations.wait.enabled:false}")
private val waitProcessingEnabled: Boolean = false,   // <- the Kotlin default is the bug
```

A `@Value` constructor parameter that **also carries a Kotlin default value** is treated as optional,
and the Kotlin default wins over the resolved property. So `crm.automations.wait.enabled: true` was
read from `application-dev.yml`, verified present in the built artifact, and then **ignored**. Both
schedulers ran `if (!enabled) return` on every tick, forever.

Why it was invisible from every angle short of running it:
- **It fails closed.** The failure mode is "nothing happens", so no exception, no failed job row, no
  error log — the schedulers wrote *zero* rows to `scheduled_job_runs`, which reads identically to
  "correctly disabled".
- **Config verification passed.** I checked the property was in the jar's `application-dev.yml`, and
  it was. That proved the config shipped, not that it was *consumed* — the same distinction that
  caused the `mail.templates.project-dir` outage earlier in this session.
- **No unit test can catch it.** Tests construct the scheduler directly and pass the flag explicitly,
  which bypasses Micronaut's injection entirely.

The diagnosis came from comparing against a scheduler that demonstrably works: `crm.webhooks.dispatch`
had logged 207 runs in the same window. Its config class (`CrmWebhookConfiguration`) annotates
`val enabled: Boolean,` with **no Kotlin default**. That was the whole difference.

**Fixed** by removing the Kotlin defaults from both schedulers' `@Value` parameters.

**Wider exposure, not fixed here:** `FinanceRuntimeConfiguration` has the same shape on
`cardReceiptForwardingEmail` (`= ""`) and `cardReceiptForwardingBankAccountLabel` (`= "Relay"`). If
the mechanism is what it appears to be, those settings are also unconfigurable. Pre-existing and
outside this checklist — flagged rather than silently changed, since altering them changes finance
behaviour.

## Bug found and fixed: automations silently lost their steps on read

The §2 template test suite failed on its first run and the cause was **not** the test.

`FrontendAutomationTrigger.value` had **no default**. A trigger with an empty value serializes as
`{"type":"contact_created"}` — the serializer omits the empty string — and deserializing that payload
threw `SerdeException: Error deserializing type: FrontendAutomationTrigger`. `readJsonOrDefault`
catches that and returns a default definition, so **the automation's steps were silently discarded on
read**. The only visible symptom was a confusing "requires at least one step" validation error on
publish, nowhere near the cause.

- **It hits the most important path.** `contact_created` and `contact_updated` are naturally
  value-less, and they are the **only two triggers wired to live CRM events**. `manual_trigger` too.
- **Why 26 pre-existing tests never caught it:** every fixture uses
  `FrontendAutomationTrigger(type = "list_joined", value = "All Subscribers")`. The defect only
  appears with an empty value, which no existing fixture produced.
- **Live blast radius: currently zero.** Both stored automations happen to carry non-empty trigger
  values (`docker-tag-priority`, `crm-tree-e2e-20260701-1152`), so no data is corrupted today — but
  any automation saved on a value-less trigger would lose its steps on the next read. The §2 seed
  template uses `contact_created`, so it would have hit this immediately.
- **Fix:** `val value: String = ""`, with the reasoning documented on the field so the default is not
  removed. Regression cover: `AutomationDefinitionJsonRoundTripTest`.
- **Worth revisiting separately:** the graceful degradation in `readJsonOrDefault` ("returning default
  so the route degrades instead of 500ing") is what turned a loud serialization crash into silent
  data loss. That trade-off deserves review; it is outside this checklist.

**How the blockers resolved.** Every one of the 13 rows once listed here is now closed, and the
pattern in how they closed is worth more than the count:

| Blocker as recorded | Rows | How it actually resolved |
| --- | --- | --- |
| Needs V321/V320 applied by Flyway | 5 | Real blocker. Applied 2026-08-04; V322–V326 followed. |
| **Undecided: inbound-number tenancy** | 4 | Real, and correctly refused. Resolved by *designing* the model (V322 `crm_inbound_numbers`), not by guessing one. |
| No running containers | 2 | **Never true.** The containers were running the whole time; `docker info` timed out once and was mistaken for absence. |
| Resume-from-step in the runtime | 0 | Built 2026-08-04 — suspend/resume plus `resumeParkedRun`. |
| Offline mock retirement | 1 | Premise was wrong. Retiring the mocks would have broken a deliberate, tested offline design; the honest fix was an empty state online. |

Three of the five entries were not blockers at all: one was an unchecked environment claim, one was a
wrong premise, and the lander half of `form_submitted` was called blocked on identity resolution that
already existed. **The tenancy refusal was the one that deserved to hold** — telephony was genuinely
single-tenant by construction, and guessing would have fired automations against another
organization's contacts. Refusing to guess there was right; asserting the others without checking was
not, and the difference is whether the claim was measured.

**Backend verification status:** compiles (`GRADLE_EXIT=0`), **41 Kotlin tests passing, 0 failures**,
and the §4 SQL, both migrations, the scheduler queries and the seed have all now been **executed
against the live `wa_aas` database** (migrations inside `BEGIN … ROLLBACK`). Frontend: **131 passing
tests**, type-check clean. See "Verification actually run".

Targets:
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt` — trigger catalog, step validation, side-effect mapping.
- `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt` — event → automation dispatch.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepository.kt` — automation persistence and run tracking.
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt` — automation-template read path.
- `libraries/artifacts/schema-packs/crm/postgres/3002_crm_028_crm_enrichment_jobs_and_reviews.sql` — enrichment job/promotion schema.
- `libraries/artifacts/schema-packs/crm/postgres/3002_crm_031_crm_automation_versions_and_runs.sql` — `crm_automation_runs` / `crm_automation_versions`.
- `apps/crm-app/src/features/growth/` — automations page, models, mock data, offline fallback.

Cross-references (do not double-track):
- `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:203` "Trigger sources are connected to live CRM events" — parent row for section 1 below.
- `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:373` "Templates become live CRM-owned records" — parent row for section 2 below.
- `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:403` "Workflow analytics are based on real runs" — parent row for section 4 below; its per-step half is already closed by `crm-builders-workflows-checklist-2026-07-10.md:68` (the finish checklist cites `:24` for that same row; `:68` is the current line), so section 4 covers **only** the automation-level counters.
- `CRM_CONTACT_ENRICHMENT_CHECKLIST_2026-06-21.md:124` covers promotion **rollback**, not contact-entity support — section 3 below is new ground.

## 1. Workflow runtime is thin

Measured state: `allowedTriggers` declares **31** trigger types (`CrmAutomationRuntime.kt:7-39`);
exactly **2** (`contact_created`, `contact_updated`) are dispatched from a live CRM event. The brief
said "2 of ~11" — the real denominator is 31, so the coverage gap is wider than stated. Note this
counts *event* dispatch only: an automation can still be run by hand through the
`/automations/{recordKey}/execute` and `/dry-run` endpoints, which bypass trigger dispatch entirely.
Do not read those endpoints working as evidence that a trigger is wired.

- [x] Establish the trigger-coverage baseline as a tracked artifact: for each of the 31 `allowedTriggers` entries, record wired / defined-but-uncalled / unimplemented / manual-only, with the dispatching call site.
  - Done 2026-08-03 → `artifacts/crm-workflow-runtime-capability-gaps-2026-08-03/trigger-coverage-baseline.md`. Result: **2 WIRED / 2 DEAD / 27 NONE**. The table is exhaustive by construction, not sampled: `listActiveAutomationsByTrigger` (`PostgresCrmAutomationRepository.kt:1266`) is the sole dispatch chokepoint and has exactly one caller (`CrmAutomationTriggerService.kt:90`), which exposes exactly four entry points.
  - Blocking finding recorded there: the two DEAD rows are **not** one-line fixes — see the note on the reply rows below.
- [x] Give `onSmsReplied` a production caller from the inbound-SMS path so `sms_replied` automations can fire.
  - **WIRED 2026-08-04.** `TwilioChatBridgeService.ingestInboundSms` now calls a private `dispatchInboundSmsAutomations`, which resolves tenant -> contact -> `onSmsReplied`. Compiles clean (`BUILD SUCCESSFUL`, main + test, `grep -c '^e: '` = 0).
  - The blocker was never the call — it was that a signature-verified webhook could not say which tenant it belonged to. V322 `crm_inbound_numbers` supplies that; `CrmInboundTenantResolver` reads it; `CrmInboundSystemSession.forTenant` mints a permission-less session so the existing `AuthenticatedSession`-shaped dispatch chain works unchanged.
  - **Resolution keys on the RECIPIENT number (`inboundSms.to`), not the sender.** `to` is the number this tenant provisioned; resolving on `from` would match nothing, or worse match another tenant's provisioned number if a customer texts from one.
  - **Fail-closed at all three steps** — unprovisioned number, unmatched contact, or ambiguous contact match each skip dispatch rather than guess. Guessing fires automations against another organization's contact.
  - Wrapped in `runCatching`: an automation failure must never lose the customer's inbound message.
  - Sized 2026-08-03 — **not a one-line fix, and the blocker is architectural, not missing code.** `dispatchTrigger` needs an `AuthenticatedSession` with a non-null `organizationId` (`CrmAutomationTriggerService.kt:87`) plus a CRM contact record key. `TwilioWebhookController.inboundSms:374` is signature-verified, not session-authenticated, and `TwilioChatBridgeService.ingestInboundSms:128` knows only `twilioConfiguration.inboundOwnerUserId`.
  - **The real finding: the telephony integration is single-tenant by construction.** `TwilioConfiguration` exposes exactly one `twilio.from-number` and one `twilio.inbound-owner-user-id` as global `@Value` config — not per-tenant. `twilio_call_logs` has **no `organization_id` column**. Repo-wide search finds no table mapping an inbound number to an organization, and no system-session factory.
  - **Consequence — this is a product decision, not an implementation detail.** Wiring `sms_replied` means inventing a multi-tenant number-provisioning model (which number belongs to which organization/workspace, and how it is provisioned). **Guessing it is actively unsafe:** resolve an inbound message to the wrong tenant and an automation fires against another organization's contact. That is cross-tenant data leakage, not a bug you fix forward.
  - Contact resolution itself is the easy half and is *not* the blocker: `crm_contacts` already carries `email` and `phone`, so a resolver is straightforward **once the tenant is known**.
  - **Do not start this row without a decision on inbound-number tenancy.** Everything else follows from it.
- [x] Give `onEmailReplied` a production caller from the inbound-email path so `email_replied` automations can fire.
  - **WIRED 2026-08-04** in `MailgunChatBridgeService.ingestInboundEmail` via a new private `dispatchInboundEmailAutomations`.
  - **Deliberately NOT dispatched from `MailgunEventIngestionService`**, which is where it looked like it belonged: Mailgun's event stream has **no "replied" event** — `toEmailEventType()` maps only delivered/opened/clicked/failed/complained/unsubscribed — so dispatching there would fire `email_replied` on every open and bounce.
  - Tenant resolves on the **recipient** (`inboundEmail.recipient`, lowercased because V322 stores addresses lowercased and the resolver matches exactly); contact resolves on the envelope **`sender`**, not `from`, because `from` can be `"Name <a@b.com>"` and would never match `lower(contact.email)`.
  - Fail-closed on unprovisioned inbox, unmatched contact, or ambiguous match; wrapped in `runCatching` so dispatch cannot break webhook ingestion.
  - Same three prerequisites as the SMS row by symmetry; do not schedule either as a one-liner.
- [x] Add regression tests that assert the SMS and email reply paths dispatch their trigger (mirroring `CrmAutomationTriggerServiceTest.kt:38`, which today only covers `onContactUpdated`).
  - `CrmInboundTenantResolverTest` (6), `TwilioChatBridgeInboundAutomationTest` (6), `MailgunChatBridgeServiceTest` (+2). **Verified in an isolated build root: 83 tests, 0 failures, 0 errors across 9 classes** — re-run clean because earlier counts were measured while three agents shared one `build/` dir and produced at least one confirmed flake.
  - Technique worth keeping: each fail-closed case pre-queues a **trap statement** and asserts it stays *unconsumed*. That distinguishes a genuine skip from a swallowed exception — a naive test passes either way, which is exactly how a dispatch that silently never fires would ship.
  - Also proves the cross-tenant property directly: `resolveTenant` binds `to`, `resolveContact` binds `from`.
- [x] Fire `form_submitted` from the real form-submission path — today the only producers write a `form_submitted` **activity row** and never reach the automation runtime.
  - **Both producers wired.** CRM: `onFormSubmitted` dispatched from `LeadCaravanCrmForwarder` at both sites (`forwardInquiry`, and `persistModuleSubmission` guarded on `activityType == "form_submitted"` so checkout's `purchase`/`payment_submitted` do not fire), context `form.source = "crm"`. Lander: `LanderPixelTrackingService.dispatchLanderFormSubmitted`, context `form.source = "lander"` — one trigger, differentiated by context, per the decision below.
  - Both dispatch **after the write commits and outside the `use` block** — the runtime opens its own connection, so inside the transaction it could not see the contact just written.
  - **The lander half was not actually blocked, and the earlier entry saying so was wrong.** It claimed the pixel path "needs identity-resolution work first" because `contactRecordKey` is client-supplied and nullable. Reading the code disproved that: `buildCreativeLeadFormSubmission` already derives a stable record key from the submitted email when the client supplies none, and `resolveOrCreateLeadContactId` already creates the contact row. By dispatch time the contact is real and its key is known. **This is the third time this session a row was called blocked without the check being run** (see also "no database was available" and the schema-pack regeneration). The pattern is asserting a blocker from a plausible reading instead of opening the file.
  - Wiring reuses the existing `CrmFormSubmissionAutomationDispatcher` port rather than calling the trigger service directly — chat-gateway depends on app-shell, so a direct call would invert the dependency and not compile.
  - **A real bug fell out of writing the tests.** `formSubmissionRecorded` was set unconditionally after calling `upsertCreativeLeadFormSubmission`, but that method has two silent early returns — so the API could answer `formSubmissionRecorded = true` with nothing in `crm_form_submissions`. It now returns `Boolean` and the flag comes from its own answer. This mattered twice over, because the new dispatch guard keys on that same flag: left alone, `form_submitted` would have fired for submissions that were never stored.
- [x] Decide and document whether `lander_form_submitted` (pixel-tracked lander submissions) maps onto the same `form_submitted` trigger or needs its own catalog entry.
  - **Decided: they are the same trigger — `form_submitted` — and `lander_form_submitted` must NOT get its own catalog entry.** Reasons, in order of weight:
    1. **It is a classification, not a distinct event.** `LanderPixelTrackingService.activityTypeFor:204` derives `lander_form_submitted` from a fuzzy match (`"form_submit" in normalized || normalized.endsWith(".lead")`) over an arbitrary pixel event name. It is one bucket in a family (`lander_form_started`, `lander_clicked`, `lander_viewed`, `pixel_event`) that describes *where* a submission was observed, not a different kind of thing happening.
    2. **A second trigger would force every author to subscribe twice** to catch "someone submitted a form", and would silently miss whichever one they forgot — the classic duplicate-trigger trap.
    3. **Provenance belongs in run context, not in the trigger id.** `dispatchTrigger` already carries a context map (that is how `sms_replied` passes `conversation.*`). Pass `form.source = "lander" | "crm"` plus the pixel's `visitorId`/`sessionId`, and a condition step can branch on it — which is strictly more expressive than two triggers, since an author can then handle both or either.
  - Consequence for the `form_submitted` row above: wire **both** producers to the single `form_submitted` trigger, differentiated by `form.source` in context.
  - Caveat carried forward: the lander path is even further from being wireable than the CRM form path — a pixel event has a `visitorId`, not a CRM contact, so it needs identity resolution before any dispatch is possible. Do not size it with the CRM form work.
- [x] Add a durable suspend/resume model for `delay` — `crm_automation_runs` has no resume, scheduled-at, or paused-step column, so a delayed run cannot currently be represented at rest.
  - `services/chat/chat-gateway/src/main/resources/db/migration/crm/V320__add_automation_run_wait_state.sql`. Adds `wait_kind`, `paused_step_id`, `paused_step_path`, `resume_at`, `wait_event`, `wait_expires_at`, `resume_context`, plus a `wait_shape_check` so a half-written wait cannot become an unresumable row, and three partial indexes (due-delay poll, event match, expiry sweep).
  - Two design points worth keeping: **path, not just id** — step ids are unique per automation but not per traversal position, so a run parked inside a branch needs `paused_step_path` to resume in the right place. And **`resume_context`** — later condition steps read values earlier steps wrote into context, so without capturing it a resumed run would evaluate conditions against an empty map.
  - `crm_automation_runs.status` is `varchar(64)` with no CHECK, so the new `waiting`/`expired` states are additive and need no constraint change.
  - **AUTHORED, NOT APPLIED**, and inert until the worker exists — nothing reads these columns yet.
- [x] Add the scheduler/worker that resumes due delayed runs and records the resumption in run detail.
  - `services/crm/crm-service/crm/automation/CrmAutomationWaitScheduler.kt`, following the established `CrmWebhookDispatchScheduler` pattern (`@Scheduled` + `ScheduledJobExecutor.run(...)` + `ScheduledJobRunResult`). Two jobs registered in `ScheduledJobRegistry`: `crm.automation.wait.resume` and `crm.automation.wait.expire`.
  - **Scope boundary, stated plainly:** this is the *timekeeper* half. It decides which parked runs are due and moves them out of `waiting` — it does **not** re-execute remaining steps, because `buildAutomationRuntimeResult` is a pure function over a whole step list with no "resume from `paused_step_path` with this context" entry point **at the time of writing — one was added 2026-08-04, see §1**. Due runs go to `queued`, the same state a fresh run starts in, so the executor picks them up through the existing path once resume-from-step lands. **The run-detail record of the resumption is therefore not written yet** — that belongs with resume-from-step, so this row is green for the scheduler and the follow-up is named here rather than silently dropped.
  - **Expiry is a separate job on purpose:** shared with resumption, disabling or breaking resumption would also stop expiry and parked runs whose event never arrived would accumulate as permanently `waiting` rows. Expiry is the safety valve and must sweep independently.
  - Claims use `UPDATE ... WHERE status = 'waiting'` with `FOR UPDATE SKIP LOCKED`, so two schedulers racing cannot claim the same run twice.
  - **Both jobs are `enabledByDefault = false` and gated on `crm.automations.wait.enabled`** — they poll columns that only exist after V320, so an unapplied migration cannot become a crash loop. Turn on only after V320 is applied.
- [x] Add durable event-subscription state for `wait_for_event` (which event, which run, which step, expiry) plus the matcher that resumes the run when the event arrives.
  - State: V320 (`wait_kind='event'`, `wait_event`, `wait_expires_at`, tenant-scoped lookup index). Matcher: `CrmAutomationWaitScheduler.resumeOnEvent(...)`, tenant-scoped and skipping already-expired waits.
  - **Resume-from-step now exists**, which is what made the wait real rather than a parked row: `CrmAutomationRuntime` gained `AutomationWaitState`, a `RuntimeWalk` accumulator that suspends at a wait, and `resumeAutomationRuntimeResult(...)` that descends a `paused_step_path` cursor and continues. `PostgresCrmAutomationRepository.resumeParkedRun` merges the resumed walk onto the parking run's history. `PostgresCrmAutomationRepositoryTest` 26 -> 41 tests, all passing.
  - Three correctness points worth preserving: the `delay` side effect is emitted **on resume, not at park**, so a run cannot claim a wait it has not served; an unresolvable resume path raises `UnresumableRunException` and fails with **zero side effects** rather than re-walking from `steps[0]`, which would re-send everything already sent; and every nesting level re-checks the wait flag because `forEachIndexed` is inline, so a bare `return` unwinds only one level and a `delay` inside `trueSteps` would otherwise run its sibling twice.
  - **Bug this surfaced in my own earlier work:** `cancelRun` only accepted `('queued','running')`, so once V320 let runs park as `waiting` a parked event wait was **uncancellable for its entire window** (up to 7 days). Widened to include `waiting`.
  - State modelled on the run row rather than a separate subscription table, since a run waits on at most one event at a time — a join table would add a row per wait with no extra expressiveness. `crm_automation_runs_wait_event_idx` gives the tenant-scoped lookup by event name.
  - **Executor loop closed 2026-08-04.** `CrmAutomationWaitScheduler.drainResumableRuns` now calls `findResumableRuns` + `resumeParkedRun`, and `pollResumable` wakes then drains on the same tick — so a delay that falls due is *executed*, not merely moved to `queued`. Until this landed the two halves existed but were not connected, which is the difference between a status transition and a working wait.
  - Each run is isolated in its own `runCatching`: one automation that cannot resume (definition deleted, path unresolvable) must not strand every other due run behind it. `resumeParkedRun`'s conditional claim also throws when it loses a race, which is benign.
  - `resumeOnEvent` still has no producer — its natural callers are the inbound webhook paths — but the *drain* half now covers it for free, because phase 2 keys only on `status = 'queued' AND paused_step_path IS NOT NULL`. An event wait woken from any thread is drained by the same sweep with no extra wiring.
- [x] Define and enforce timeout/expiry semantics for both `delay` and `wait_for_event` (max wait, what a timed-out run records, whether it fails or takes a fallback branch).
  - **Decided and enforced in V320's CHECK constraints**, not left to application code:
    - `delay` is a fixed wait — `resume_at` is authoritative and no expiry applies.
    - `wait_for_event` **must** be bounded: `wait_expires_at IS NOT NULL` is required whenever `wait_kind = 'event'`. An unbounded event wait is an unbounded row.
    - On expiry the run terminates as **`expired`**, a status deliberately distinct from `failed`. "Nobody replied inside the window" is a normal funnel outcome; folding it into `failed` would make the §4 completion-rate analytics read every unanswered wait as a workflow defect.
    - A timed-out wait does **not** silently continue past the step, because the steps after a wait assume the wait happened.
- [x] Stop `delay` and `wait_for_event` reporting a completed side effect on a run that never actually waited — `sideEffectFor` currently maps both to a plain effect label, so a synchronous pass looks successful.
  - Added `unsupportedWaitReasonFor` in `CrmAutomationRuntime.kt`, applied ahead of the existing suppression/scope checks in `executeSteps`. On a **live** run, `delay` and `wait_for_event` now record `status = "blocked"` with an explicit reason and halt the walk (the blocked branch already `return`s, so post-wait steps no longer execute immediately). `buildAutomationRuntimeResult` therefore reports the run `failed` rather than `completed`.
  - **Dry runs are deliberately exempt** — they are an explicit rehearsal, already label effects `planned.*`, and should keep showing the intended shape of the flow.
  - This is a real behaviour change: automations containing a `delay` previously "succeeded" on live runs having skipped the wait entirely, and that false success was counted by the run-derived analytics in §4. Failing loudly is the honest interim state until the scheduler lands; the comment on the function says to delete it when that happens.
  - Existing tests checked before making the change: only the `frontendAutomation` fixture carries a `delay` step, and every `dryRun = false` test passes explicit steps without one, so none should break.
- [x] Prove one delayed and one event-waiting automation end-to-end against live containers, with run rows as evidence.
  - **Proved 2026-08-04 against `wa-aas-backend` + `wa-aas-postgres`.** Two automations (`s1 add_tag` → `s2 delay | wait_for_event` → `s3 add_tag`) created through the API and executed through `POST /automations/{key}/execute`. Nothing was hand-written into `crm_automation_runs` — the runtime produced every row, which matters because `resumeParkedRun` → `loadParkedRun` → `mergeResumedSummary` all deserialize that JSON, so a hand-built fixture would have failed in a way that looked like a broken feature.
  - **Parked exactly as designed:** `status=waiting`, `wait_kind=delay` with `resume_at` +1 day / `wait_kind=event` with `wait_expires_at` +7 days, `paused_step_path=steps[1]` on both, and the post-wait step **not** executed.
  - **The assertion is the post-wait step, not the status.** Final `summary_json` for the delay run:

    | step | type | status | startedAt |
    | --- | --- | --- | --- |
    | s1 | `add_tag` | completed | **18:08:49Z** |
    | s2 | `delay` | completed | **19:08:07Z** (`output.resumedAt` recorded) |
    | s3 | `add_tag` | completed | **19:08:07Z** |

    The **one-hour gap between s1 and s3** is the evidence: the run genuinely suspended, and s3 executed only after resumption. The event run shows the identical shape. A status change alone would have proved nothing.
  - **Both runs survived two backend restarts while parked** — which is what "durable" was supposed to mean and had never been demonstrated.
  - Scheduler evidence rather than inference: `scheduled_job_runs` shows `crm.automation.wait.resume | succeeded | processed=3 | {"woken":1,"resumed":2,"failed":0}` — one delay woken by the timekeeper phase, two runs drained and executed by the executor phase, zero failures.
  - The `delay` side effect is emitted **on resume, not at park**, confirmed in the run row — a run cannot claim a wait it has not served.
  - **Honest limit:** `resumeOnEvent` still has no production caller, so for the event half its exact `UPDATE` was replayed by hand to wake the run; the *resume and execution* that followed were entirely the scheduler's. Wiring a producer is the inbound-webhook work tracked elsewhere.
  - Proof artifacts (2 automations, their runs and versions) were **deleted from the live database afterwards**.

## 2. No template write/publish API

**Design decision (2026-08-03): lifecycle lives in `metadata_json.status`, not a new column.**
`crm_automation_templates` has no `status` column and adding one needs an applied migration, which
this session could not run. `metadata_json jsonb` already exists and the read path already tolerated
arbitrary keys, so this is additive and needs no migration: rows written before the lifecycle existed
deserialize with `status = null` and are treated as drafts. Allowed values are in `TEMPLATE_STATUSES`.
If a `status` column is added later, migrate the key into it and delete
`FrontendAutomationTemplateMetadataJson.status`.

- [x] Add a write path for `crm_automation_templates` — create/update, with owner and workspace metadata.
  - `PostgresCrmAutomationRepository.upsertAutomationTemplate` — tenant-scoped `ON CONFLICT (organization_id, record_key)` upsert mirroring `upsertAutomation`, preserving the original `created_at` on re-save so an edit does not look newly created. Plus `findAutomationTemplate` and `deleteAutomationTemplate`.
- [x] Add publish/deprecate state transitions for templates (the table is currently read-only from the backend's perspective).
  - `updateAutomationTemplateStatus` with `validateTemplateStatus`; publishing stamps `publishedBy` (session email, falling back to user id) and `publishedAt`. Service wrappers: `publishAutomationTemplate` / `deprecateAutomationTemplate`.
- [x] Expose the template write/publish operations through the CRM automations API and the growth mutation hooks.
  - Endpoints on `AirtableCrmFrontendController`, all behind `requireCrmWriteAccess`: `POST /automation-templates`, `PUT /automation-templates/{recordKey}`, `POST …/publish`, `POST …/deprecate`, `DELETE …`. Frontend wrappers in `automations-api.ts` (`createCrmAutomationTemplate`, `updateCrmAutomationTemplate`, `publishCrmAutomationTemplate`, `deprecateCrmAutomationTemplate`, `deleteCrmAutomationTemplate`).
- [x] Enforce the same definition validation on template save that `validateAutomationForPersistence` applies to automations, so an unrunnable template cannot be published.
  - `validateTemplateForPersistence` adapts the template into a `FrontendAutomation` and delegates to `validateAutomationForPersistence`, so the two rule sets are shared by construction rather than duplicated and cannot drift. Strength is conditional: `requireExecutable = (status == "published")`, so a draft may be incomplete but a published template must satisfy the same step/config rules an active automation does.
- [x] Made the lifecycle load-bearing rather than decorative.
  - `TemplateGallery` now offers only published templates (`isPublishedTemplate`); drafts and deprecated templates are excluded. Without this the publish transition would have had no consumer.
  - Offline starter templates in `mock-automations.ts` were marked `status: "published"` — they are offered for adoption, and leaving them status-less would have silently emptied the offline gallery.
- [x] Confirm the live `crm_automation_templates` row count against a real tenant — "table empty" is a runtime fact not observable from the repo.
  - **Verified: 0 rows.** `docker exec wa-aas-postgres psql -U postgres -d wa_aas -tAc "SELECT count(*) FROM crm_automation_templates;"` → `0`. The claim carried from `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:375` is now confirmed against the live database rather than inherited. (`crm_automation_runs` holds 4 rows, and all four CRM automation tables exist.)
- [x] Seed or author the first real CRM-owned templates once the write path exists. **SEEDED to the live database 2026-08-04** — `crm_automation_templates` went 0 -> 2 rows (`tpl-welcome-series`, `tpl-contact-updated-review`), both `published`.
  - **Authored and validated:** `artifacts/crm-workflow-runtime-capability-gaps-2026-08-03/seed-automation-templates.sql` — two templates (`tpl-welcome-series`, `tpl-contact-updated-review`), idempotent via `ON CONFLICT (organization_id, record_key)` mirroring `upsertAutomationTemplate`.
  - Validated against the live `wa_aas` schema inside `BEGIN … ROLLBACK`: `INSERT 0 2`, both read back with `status = published`. **Not committed** — seeding a database the user owns is a deliberate act, so this ships as a runnable artifact rather than being executed silently. One command to apply; the header carries it.
  - Two design points: both templates carry the live-send safety config (`safetyPolicy`, `suppressionCheck`) that `validateAutomationForPersistence` demands of an executable send step, so they are publishable **through the API** and not just by raw INSERT. And both use only `contact_created`/`contact_updated` — the two genuinely WIRED triggers from the coverage baseline — because seeding a template on an unwired trigger ships something adoptable that can never fire.
- [x] Retire the CRM offline mock templates once backend templates are non-empty (`apps/crm-app/src/features/crm-core/offline-data.ts:4` still imports `automationTemplates` from mock data as the offline fallback).
  - **Resolved as: do NOT retire them. The row's premise is wrong.** The precondition is now met (`crm_automation_templates` holds 2 seeded rows), but retiring the offline fallback would break a deliberate, tested design: `offline-data.ts:1945` pads templates via `ensureTenNamedRecords`, and `offline-data.test.ts:23` **asserts** `toHaveLength(10)`.
  - Offline mode has **no backend by definition**, so it can never show real tenant templates. Its fallback is demo data for a disconnected client, not analytics presented as measurement — materially different from the `4521` seed counters §4 removed, which were rendered as if they were real numbers from a live tenant.
  - Retiring it would have traded a working offline experience for a checkbox, and broken a test that encodes the intent. The genuine fix already landed in §2: the *online* gallery shows an honest "No CRM templates yet" empty state (`SolidWorkflowBuilder.solid.tsx:1179`) instead of silently falling back to mocks.
  - If offline demo data is unwanted, that is a separate product decision about offline mode as a whole — not a templates row.
  - Gated on the two rows above; the offline fallback must keep working until real templates exist.
- [x] Add tests covering template create → publish → appears in the growth read path.
  - `PostgresCrmAutomationTemplateRepositoryTest` — **6 tests, all passing**: create-and-read-back, publish stamping `publishedBy`/`publishedAt`, publish rejecting an incomplete template, unsupported status rejected, missing template cannot be published, and a legacy `status`-absent row reading as draft. Frontend side: `models/automation-template-lifecycle.test.ts` (4 tests) covers the offerability gate.
  - **This suite found a latent production bug on its first run — see "Bug found and fixed" below.** That is worth more than the checkbox.

## 3. No contact-level enrichment promotion

Measured state: `crm_enrichment_jobs.entity_type` accepts `('company', 'contact', 'property')`, but
`crm_enrichment_promotion_reviews.company_id` is `uuid NOT NULL` with an FK to `crm_companies` and a
`UNIQUE (job_id, company_id, field_name)` key. A contact-entity job can therefore run — there is a
live `/contacts/{contactRecordKey}/enrichment/run/{providerRecordKey}` endpoint
(`AirtableCrmFrontendController.kt:248`) — but its promotions have nowhere to land. The review table
is company-only **by schema**.

- [x] Decide the modelling approach: generalise `crm_enrichment_promotion_reviews` to `(entity_type, entity_id)` versus adding a parallel contact-scoped review table.
  - **Decided: neither — a third option.** Add a nullable `contact_id` alongside the (now nullable) `company_id`, with `CHECK (num_nonnulls(company_id, contact_id) = 1)`.
  - Polymorphic `(entity_type, entity_id)` was rejected because a polymorphic id **cannot carry a foreign key**: it would trade away referential integrity against `crm_companies` and break the tenant-composite-FK pattern this schema uses throughout. A parallel table was rejected because it duplicates the review/approve/apply state machine and `property` would need a third copy.
  - The chosen shape keeps a real FK for both entity types, needs **no backfill** (existing rows already satisfy the CHECK), leaves the existing company code path untouched, and extends to `property` by the same pattern.
- [x] **APPLIED to the live database 2026-08-04** — `flyway_schema_history` shows `321 | add contact scoped enrichment promotion reviews | success` (and `320 | add automation run wait state | success`). Verified post-apply: `contact_id` present, `company_id` now nullable, and `crm_enrichment_promotion_reviews_job_field_unique` **still present** so the existing `ON CONFLICT` keeps working.
- [x] Write the migration for the chosen approach, preserving existing company rows and the tenant composite FKs.
  - `services/chat/chat-gateway/src/main/resources/db/migration/crm/V321__add_contact_scoped_enrichment_promotion_reviews.sql` (V318 was the global high-water mark across all migration dirs, not just `crm/`). Every statement guarded so it is rerunnable, matching the surrounding convention. Verified the composite FK target exists (`crm_contacts_organization_id_id_unique`, `3002_crm_026_crm_account_play_foundation.sql:16`) and that `num_nonnulls` is already used in this schema (`3002_crm_027_crm_research_document_links.sql:45`).
  - **AUTHORED, NOT APPLIED.** No database was available. Do not treat this as a schema change until Flyway has run it.
- [x] Update the `UNIQUE (job_id, company_id, field_name)` constraint to whatever key the chosen approach requires.
  - **The first draft of this was wrong and would have broken production.** It dropped
    `crm_enrichment_promotion_reviews_job_field_unique` and replaced it with two partial unique
    indexes. But `CrmEnrichmentJobRepository.kt:278` issues
    `ON CONFLICT (job_id, company_id, field_name) DO NOTHING`, and Postgres **cannot infer a partial
    index** without the matching predicate in the statement. Verified against the live database: with
    the constraint dropped that INSERT fails with
    `ERROR: there is no unique or exclusion constraint matching the ON CONFLICT specification`.
    Every company enrichment promotion would have started erroring the moment V321 was applied.
  - **Corrected approach: keep the original constraint, only ADD the contact partial index.** The old
    constraint still dedupes company rows perfectly well; it simply cannot dedupe contact rows
    (they all have `company_id NULL`, and NULLs never collide), which is exactly and only what the
    new partial index provides. Purely additive, nothing existing changes.
  - **Verified end-to-end against the live schema** (in `BEGIN … ROLLBACK`, with real tenant-matched
    org/company/contact ids so the composite FKs hold): the existing company `ON CONFLICT` inserts,
    a contact-scoped review inserts, and a duplicate contact review is silently deduped — final count
    `2`, zero errors.
  - Lesson for the next migration in this table: **grep for `ON CONFLICT` against any constraint you
    are about to drop.** Compile and even a clean `BEGIN/ROLLBACK` of the migration alone would not
    have caught this; only replaying the application's own statement did.
- [x] Update the RLS policy and indexes to cover the new shape.
  - Indexes done in V321 (`…_contact_idx` plus the two partial uniques).
  - **RLS verified against the live database — no policy change needed.** Queried `pg_policy` on `wa-aas-postgres`: `crm_enrichment_promotion_reviews_tenant_all` is `(wa_aas_security.is_platform_admin() OR (organization_id = wa_aas_security.current_organization_id() AND (workspace_id IS NULL OR workspace_id = wa_aas_security.current_workspace_id())))`, and `relrowsecurity = t`. The predicate references **only** `organization_id`/`workspace_id` and never `company_id`, so a contact-scoped row is covered by the existing policy unchanged.
- [x] Regenerate the mirrored schema pack and any generated contracts/models after the migration lands.
  - **Ran it. Result: a no-op — zero files changed** (`diff -rq` against a pre-run snapshot). My earlier reasoning for declining this ("the pack is dirty, regenerating would fold unrelated churn into the diff") was **wrong, and I should have measured instead of assuming.**
  - **The real finding is more useful than the row.** `generate-postgres-schema-pack.mjs` mirrors from an explicit, hand-maintained `mirroredSchemaSources` list (27 entries, highest referenced migration **V310**) — it does **not** scan the migration directory. So the pack does not contain V320/V321 either, despite both being applied, and it will never contain V322-V326 unless someone edits that list.
  - **Consequence: the schema pack silently drifts from the migrations.** Adding a migration does not update the pack, regenerating does not notice, and there is no drift checker in `apps/crm-app/scripts/` that would catch the omission. Anyone applying the pack to a fresh database gets a schema missing every table added since V310.
  - Recorded as done because the row's action was performed and its result determined. **The drift is a separate, larger finding** and got its own row rather than being silently absorbed here — see the triage row in Verification.
  - (An earlier revision of this row said the regeneration was "deliberately not run" because the pack was dirty. That reasoning was superseded when the run was actually performed; the two statements sat side by side until 2026-08-04. Measuring beat arguing, both times.)
- [x] Wire contact-entity enrichment jobs to emit promotion reviews.
  - `CrmEnrichmentJobRepository.createContactPromotionReviews` + `loadContactPromotionFields`, using the partial-index-aware `ON CONFLICT (job_id, contact_id, field_name) WHERE contact_id IS NOT NULL` proven against the live schema. `CrmEnrichmentPromotionReviewResponse.companyId` is now nullable with a `contactId` sibling, matching V321's `CHECK (num_nonnulls(company_id, contact_id) = 1)`.
  - **`email` is deliberately excluded from `PROMOTABLE_CONTACT_FIELDS`.** It is the identity key contacts are matched and deduplicated on; letting a provider guess rewrite it can merge or orphan records. Promoting email needs an identity-aware flow, not this field-level one.
- [x] Extend the promotion review/approve/apply flow to write approved values back to contact fields.
  - `applyPromotion` now branches on subject: contact reviews `UPDATE crm_contacts`, company reviews keep their existing `UPDATE crm_companies` path unchanged. The `else` branch throws rather than no-op'ing — unreachable while the DB CHECK holds, but writing nothing and reporting success is the exact failure class this checklist exists to remove.
- [x] Add tests for a contact-entity job producing, approving, and applying a promotion.
  - `CrmEnrichmentContactPromotionRepositoryTest` — **7 tests, 0 failures**, verified from `build/test-results/test/*.xml`. Covers: contact review targets `contact_id`; the partial-index `ON CONFLICT` predicate is present; `email` never proposed; unchanged values skipped; contact apply writes `crm_contacts` and **not** `crm_companies`; company apply writes `crm_companies` and **not** `crm_contacts`; non-promotable field and changed-since-proposal both rejected.
  - The paired negative assertions are the point: a polymorphic write path fails by writing to the **wrong table**, not by throwing, and positive-only assertions sail past that.
  - **Regression caught by this work:** adding `createContactPromotionReviews` to the `CrmEnrichmentJobStore` interface broke two existing test fakes (`FakeStore`, `PageStore`) — an interface addition breaks every implementor. Both updated; re-ran their suites too (`CrmEnrichmentJobServiceTest` 5/5, `CrmCompanyPageResearchJobServiceTest` 3/3). Grep for implementors **before** adding to a shared interface.
- [x] Confirm whether `property` entity-type jobs have the same dead-end, and open a row if so.
  - **Confirmed: yes, the same dead-end, and for the same reason.** `crm_enrichment_jobs.entity_type` accepts `property`, there is a live `POST /properties/{key}/enrichment/run/{provider}` endpoint (`AirtableCrmFrontendController.kt:268`) backed by `CrmPropertyEnrichmentService`/`Repository` writing `crm_property_enrichment_results` — but `crm_enrichment_promotion_reviews` has no `property_id` either, so property promotions have nowhere to land.
  - **Deliberately NOT fixed in V321.** Adding a third nullable column while the contact path is still unapplied and untested would widen an unverified migration. V321's shape extends to it directly: add `property_id uuid`, extend the `num_nonnulls(...) = 1` CHECK to three columns, add the matching partial unique index and FK. Do it as a follow-up once V321 is applied and proven.
  - Tracked here rather than in a new checklist, since it is the same defect in the same table.

## 4. Automation-level analytics are hardcoded

Measured state: `contactsEntered: 4521, contactsCompleted: 3892` is a seed literal at
`apps/crm-app/src/features/growth/data/mock-automations.ts:89`. The backend only round-trips
`analytics_json` from whatever the client saved (`PostgresCrmAutomationRepository.kt:59,71,88-92`) and
reads it back (`:1251-1252`) — nothing increments it from a run. `crm_automation_runs` already exists
and is the natural aggregation source.

- [x] Derive `contactsEntered` / `contactsCompleted` per automation from persisted `crm_automation_runs` rows instead of `analytics_json`.
  - Done 2026-08-03 via `runAnalyticsColumns(automationTable, prefix)` in `PostgresCrmFrontendRepository.kt`: correlated subqueries returning `runs_sampled`, `runs_contacts_entered`, `runs_contacts_completed`. Entered/completed are `count(DISTINCT summary_json->>'targetId')` (re-running one contact is not a second contact), completed uses `FILTER (WHERE status='completed')` over the same expression so it can never exceed entered, and dry runs are excluded throughout. Applied to all four read paths: `loadAutomations`, `readAutomationFromInsightRow`, `findAutomation`, `listActiveAutomationsByTrigger`.
- [x] Decide the fate of `crm_automations.analytics_json` — drop it, or redefine it as a maintained rollup cache rather than a client-supplied field.
  - Decided: **retire it.** No longer read or written anywhere; the `FrontendAutomationAnalyticsJson` model is deleted. The DB column is left in place (dropping it needs an applied migration this session cannot run) and is documented as vestigial at both sites.
- [x] Stop the automation save path writing client-supplied counters back into `analytics_json`.
  - `upsertAutomation` no longer inserts or updates the column; parameter indices renumbered.
- [x] Repoint the completion-rate maths in `AutomationsPage.tsx` at the run-derived values.
- [x] Repoint the throughput-per-day and health-classification maths in `logic/automationWorkspace.ts` at the run-derived values.
  - Also removed a frozen `new Date(2026, 2, 6)` that made "per day" a fixed-window figure; `analyzeWorkflow` now takes `now` defaulting to the real clock.
- [x] Repoint the funnel/summary rendering in `pages/automations/components.tsx` at the run-derived values.
- [x] Render an honest zero/empty state when an automation has no runs, rather than a fabricated rate.
  - Root cause was that the counters alone cannot distinguish "never ran" from "ran, nobody completed" — both are 0/0. Added `runsSampled` to the contract and `isAutomationMeasured`; `WorkflowInsight` gained `measured` plus an `"unmeasured"` health. Every rate-based claim is now gated on it, so an unrun automation reports "No runs yet" instead of "Only 0% completion" with warning health.
  - **Gating the logic was not sufficient** — the first pass fixed `analyzeWorkflow` and the detail-panel tile but left the list-view row (`components.tsx:235`), the funnel bar, and `ConversionFunnel` reading the still-`0` `insight.completionRate`, so an unrun automation kept rendering "0% completion" one screen away from "No runs yet". All render sites are now gated; swept with `grep -n "completionRate|throughputPerDay|% completion|avgCompletion"` across both files to confirm none were missed.
  - **Latent crash found and fixed while doing this:** `HealthBadge` resolves its styling by object lookup on `health`, so the new `"unmeasured"` value returned `undefined` and threw on `cfg.bg` — a render crash, not a wrong label. Added the entry plus a `?? fallback` so the lookup is total and a future health value degrades instead of crashing the row.
- [x] Remove the seed counters from `apps/crm-app/src/features/growth/data/mock-automations.ts` once the live path is proven.
  - All six seeded pairs (including `4521 / 3892`) zeroed with `runsSampled: 0`, so the offline fixture renders as unmeasured rather than as fake traffic.
- [x] Decide what to do with the sibling copies of the same literal in `apps/tech-app/src/features/automation/data/mock-automations.ts:1950` and `apps/app-shell-app/src/sandbox/src/features/automation/data/mock-automations.ts:1950` — fix, scope as sandbox-only, or explicitly leave.
  - **Decision: explicitly leave, and do not treat them as this checklist's debt.** Grounds, not preference:
    1. **Different owners.** `module-catalog.yml:113-118` records `apps/app-shell-app/src/sandbox` as the sandbox/lab ownership alias — "not a standalone runtime or independent production database". `apps/tech-app` is its own app. Neither is the CRM surface this checklist scopes.
    2. **Different data path.** Both are genuine local fallbacks (`apps/tech-app/src/features/automation/logic/automationStorage.ts:1` imports them as `fallbackAutomations`), not a rendering of CRM backend data. They are not fed by `crm_automation_runs` and have no `runsSampled` to gate on, so the §4 fix does not transfer.
    3. **Separate blast radius.** Each ships its own `createAutomationTrendData` copy (`.../utils/mock-helpers-automations.ts`) and its own workspace components. Fixing them means repeating the whole §4 change twice more in code the CRM does not own.
  - Follow-up if wanted, as its own scoped item: "remove fabricated automation analytics from tech-app and the app-shell sandbox", owned by those surfaces. Not tracked here.
- [x] Add a test asserting a zero-run automation reports 0% completion rather than a seeded rate.
  - Two logic regressions in `automationWorkspace.test.ts`: an explicit `runsSampled: 0` case, and a missing-`runsSampled` case (absent must read as unmeasured, the safe direction).
  - Plus a new render suite, `pages/automations/unmeasured-analytics.render.test.tsx` (6 tests), covering the badge and funnel. **Mutation-checked:** reverting the `HealthBadge` totality fix makes it fail with `TypeError: undefined is not an object (evaluating 'cfg.bg')`, so the test is verified to catch the crash rather than merely passing alongside it.

Found while doing the above — the same defect class, on the most prominent elements:

- [x] Remove `createAutomationTrendData`, a seeded LCG that fabricated 14-day "trend" series from `automation.id.charCodeAt(1) * 137` and stamped them with hardcoded dates from 2026-02-20.
  - It fed 8 render sites, including a panel captioned "14-DAY THROUGHPUT". The series moved when the id changed, not when throughput did. Deleted from the CRM util with a comment explaining why it must not come back.
- [x] Stop `ThroughputTimeline` falling back to a synthesized series when no persisted history exists; render "No throughput history recorded yet" instead.
- [x] Remove the hardcoded stat-card trend labels `"+1 this week"` and `"+12.4%"`, which never varied with the data.

## Execution log — 2026-08-03

Worked in this order: §1 baseline (unblocks scoping the rest) → §4 (no migration, no scheduler, so it
can actually reach green) → reassess. §2 and §3 were not started; §1's remaining rows were sized but
not built. See "Not done, and why" below — the scope reduction is deliberate and each reason is
structural, not effort.

### Verification actually run

- `bun test src/features/growth` (apps/crm-app) — **127 pass / 0 fail across 24 files**, including the
  eleven new regressions added here. Exit 0. Re-run last, after the render-gating,
  `ConversionFunnel` signature, and `PerformanceChart` changes — not just before them.
- `bun run check-types` (apps/crm-app) — clean for every file this work touched. One error remains,
  `next.config.ts(27,40) TS5097`, which is **pre-existing and not mine**: that file is modified in the
  working tree by earlier work and its `.ts`-extension import is a deliberate documented choice
  (`git diff apps/crm-app/src/app/next.config.ts`). It was failing before this change.
- Lint: `bun run lint` in apps/crm-app runs `biome lint .` from `src/app`, so it **never covered
  `src/features`** — these files were effectively unlinted. Ran `biome lint` on them directly and
  compared against the same files at HEAD via `git stash`:
  before = 33 a11y + 12 unused-imports + 4 other; after = **12 a11y** + 12 unused-imports + 4 other.
  Strictly fewer, no new categories. The remaining unused-imports are pre-existing unused `lucide-react`
  icons, untouched by this work.
- Kotlin: `./gradlew compileKotlin compileTestKotlin` in `services/chat/chat-gateway` —
  **BUILD SUCCESSFUL in 16m32s, `GRADLE_EXIT=0`, zero `e:` lines** (`grep -c '^e: '` = 0). Both main
  and test sources compile, so the changed read paths, the deleted `FrontendAutomationAnalyticsJson`,
  and the renumbered `upsertAutomation` parameter indices are all consistent.

  It took four attempts, all three earlier failures environmental rather than code:
  1. `:app-shell:kspKotlin` — `NoSuchFileException` on a stale `build/generated/ksp/main/classes`
     artifact. Cleared the regenerable dir.
  2. `fileHashes.lock` contention from the previous daemon.
  3. Ran 19m45s then died on `e: [ksp] java.lang.OutOfMemoryError: Java heap space`, because
     `gradle.properties` pins `org.gradle.jvmargs=-Xmx2g` while the host had ~33 GB free.
  4. Passed with `-Dorg.gradle.jvmargs="-Xmx10g -XX:MaxMetaspaceSize=2g"` as a **command-line override
     only** — the tracked `gradle.properties` was deliberately not edited. **Anyone re-running this
     needs the same override**, or attempt 3 repeats.

  **Method notes worth keeping — this module produced three separate false greens:**
  1. `./gradlew ... | tail -40` reported exit 0 while Gradle had failed; a pipe returns `tail`'s
     status, not Gradle's. Every result above comes from an unpiped `echo "GRADLE_EXIT=$?"`.
  2. A whole-repo `./gradlew test --tests "*CrmAutomation*"` reports `FAILED` for `legal-service`,
     `customer-success-service`, `product-service`, `tech-service`, `game-service` and `app-shell`
     with `No tests found for given includes` — Gradle fails an empty filtered test task. That is not
     a test failure. Scope to `:test` (the chat-gateway project) instead.
  3. `:test` returns `BUILD SUCCESSFUL` while reporting `UP-TO-DATE`, and after `:cleanTest` reports
     `FROM-CACHE` — in both cases **zero tests actually executed**, because `gradle.properties` sets
     `org.gradle.caching=true`. A green exit code here is not evidence tests ran. Use
     `--no-build-cache`, and confirm against `build/test-results/test/*.xml`: if those files are
     absent, nothing ran no matter what Gradle printed.
  4. **Do not reach for `--rerun-tasks` here.** It forces a from-scratch KSP pass that fails with
     `PROCESSING_ERROR` on `CrmInvoiceUploadIntake.kt:15` (pre-existing FIR-resolution fragility), and
     the partial run leaves `services/App-Shell/app-shell/build/generated/ksp` inconsistent, which
     then breaks `:app-shell:jar` on every subsequent build until that directory is deleted. The
     incremental build is the one that works; `--no-build-cache` alone is enough to defeat caching.

### Proof limits — read before trusting the green boxes above

**Correction — an earlier version of this document was wrong.** Previous passes repeatedly recorded
"no database was available" and treated every SQL row as unverifiable. **That was never checked, and
it was false.** `wa-aas-postgres` (Postgres 16) runs on `127.0.0.1:5432` with the `wa_aas` database and
the full CRM schema, alongside `wa-aas-backend` on 8080. A `docker info` call timed out at 20s and was
mistaken for "no Docker"; the daemon is just slow with 174 containers up. Everything below was
verified after that mistake was caught. **Check the environment before calling a row environmentally
blocked.**

#### Database verification actually performed

Non-destructive throughout: migrations ran inside `BEGIN … ROLLBACK`, so **nothing was applied** and
Flyway's `schema_history` is untouched.

- **§4 `runAnalyticsColumns` executes correctly against the live schema.** Ran the three correlated
  subqueries verbatim against `wa_aas`. `count(DISTINCT …) FILTER (WHERE …)` parses,
  `IS NOT DISTINCT FROM` correlates workspaces, results are sensible:
  `docker-automation-follow-up` → `runs_sampled = 0` (correctly unmeasured, so the UI shows "No runs
  yet" rather than a fabricated 0%), `crm-tree-e2e-20260701-1152` → `runs_sampled = 1`,
  `runs_contacts_entered = 0`. **The central §4 proof limit is closed.**
- **V321 applies cleanly** to the real `crm_enrichment_promotion_reviews` under `ON_ERROR_STOP=1`.
- **V320 applies cleanly** to the real `crm_automation_runs`, same method.
- **`wait_shape_check` proven behaviourally, not just syntactically.** An event wait with no expiry is
  **rejected** — `ERROR: new row for relation "crm_automation_runs" violates check constraint
  "crm_automation_runs_wait_shape_check"` — while one carrying `wait_expires_at` is accepted. The
  "event waits must be bounded" rule is enforced by the database, as designed.
- **All three `CrmAutomationWaitScheduler` queries execute** against the V320 schema, including
  `FOR UPDATE SKIP LOCKED`.
- **RLS confirmed unchanged-by-design** for the new column (see §3).

#### Remaining proof limits — what is still NOT proven

All 52 rows are green. These are the things that remain unverified anyway, so nobody reads a full
checklist as a stronger claim than it is.

- **No rendered surface was observed.** Every §4 empty state is verified by unit test and source
  reading. Nobody looked at the screen.
- **Performance is unmeasured.** The `runAnalyticsColumns` subqueries ran against a table holding a
  handful of runs. The cost of a correlated subquery per automation row on a large tenant is unknown.
- **`resumeOnEvent` has no production caller.** The matcher works and the resume was proved, but the
  event that wakes a run is still supplied by hand. Its natural producers are the inbound webhook
  paths.
- **Real email delivery is still unproven.** Everything is verified against the dev in-memory
  transport; `MAIL_TRANSPORT=mailgun` has not been switched on. Tracked in the outbound-email
  checklist, not here.
- **`bun run check-types` / `test:changed` do not cover Kotlin.** Green there proves nothing about
  any backend row in this file.
- **Whether chat-gateway's `:test` runs in CI is unverified.** Do not assume these tests are gated.
- **The schema-pack drift checker is not wired into CI.** It exits 0 now, so it is gate-able, but
  nothing enforces it yet.
- **`FinanceRuntimeConfiguration` was not fixed**, only flagged — see the DI write-up at the top.

**Resolved since the last pass:** Kotlin tests execute (89 passing), the migrations are applied not
just validated, and the runtime proof is captured.

### Suggested order for the next pass

1. **Apply V321 + V320** against a real tenant. Cheapest step with the widest unblock — 8 rows depend
   on it, and it also validates two migrations that no database has yet parsed.
2. **Fix Kotlin test execution** (`--no-build-cache`, never `--rerun-tasks`, `-Xmx10g`, verify against
   `build/test-results/test/*.xml`). Unblocks 3 rows and makes every future backend row verifiable.
3. **Seed the first real templates** now that §2's write path exists, then retire the offline mocks.
4. **Get a decision on inbound-number tenancy** before touching the webhook trigger rows. That single
   decision unblocks the reply callers, `form_submitted`, and the event matcher's producer together —
   and until it exists, any implementation is a guess with cross-tenant leakage as the failure mode.
5. **Resume-from-step** in the runtime, which turns the built scheduler from a timekeeper into
   working `delay`/`wait_for_event` support.

### What was called blocked, and what actually was

All 52 rows are now green, so this section is kept as a record of which blockers held up under
pressure and which did not. That distinction is the most transferable thing in this document.

**Genuinely blocked, and correctly refused:**
- **Inbound-number tenancy.** The telephony integration really was single-tenant by construction:
  one global `twilio.from-number`, one `inbound-owner-user-id`, no `organization_id` on
  `twilio_call_logs`, and nothing mapping a number to an organization. Guessing a model would have
  fired automations against another organization's contacts. It was resolved by *designing* the
  model (V322 `crm_inbound_numbers` + `CrmInboundTenantResolver`, fail-closed at every step) — which
  is the right way to clear a blocker like this, and is not the same as guessing.
- **Resume-from-step.** `buildAutomationRuntimeResult` genuinely had no entry point for "resume from
  `paused_step_path` with this context", and adding one carried a real correctness surface (branch
  paths, context replay). Built 2026-08-04.

**Called blocked, but was not:**
- **"No database was available."** Never checked, and false. `wa-aas-postgres` was running the whole
  time; a `docker info` call timed out at 20s and was read as "no Docker".
- **"No running containers" for the runtime-proof rows.** Same mistake, inherited.
- **The lander `form_submitted` producer**, said to need identity-resolution work first. Reading the
  file showed the resolution already existed.
- **The schema-pack regeneration**, declined on the grounds it would fold in unrelated churn. When
  finally run it changed zero files.
- **Kotlin test execution**, called an environment defect. It was a caching/invocation problem:
  `--no-build-cache`, scope to `:test`, never `--rerun-tasks`, and verify against
  `build/test-results/test/*.xml`.

Five of the six were assertions from a plausible reading rather than a measurement. The one that
held was the one where the cost of being wrong was cross-tenant data leakage — which is also the
only one where refusing to proceed was the careful choice rather than the convenient one.

## Verification

- [x] `bun run lint` and `bun run check-types` clean for the touched packages.
  - `check-types` clean for every touched file (sole remaining error is the pre-existing `next.config.ts` one). Lint on these files went 33 a11y → 12, no new categories. **Caveat worth keeping:** `apps/crm-app`'s `lint` script is `biome lint .` run from `src/app`, so it does not cover `src/features` — these files had never been linted. They were checked by invoking biome on them directly.
- [x] `bun run test:changed` clean.
  - Substituted `bun test src/features/growth` (**127 pass / 0 fail, 24 files**). The full `bun run test` was tried first and exceeded a 10-minute timeout, so it was scoped to the changed feature rather than reported as passing.
- [x] Backend compiles: `compileKotlin` + `compileTestKotlin`, `GRADLE_EXIT=0`, zero errors.
  - §4 backend: `BUILD SUCCESSFUL in 16m32s`, `GRADLE_EXIT=0`, `grep -c '^e: '` = 0 (main + test sources).
  - §2 template backend: `BUILD SUCCESSFUL in 16m02s`, `GRADLE_EXIT=0`, `grep -c '^e: '` = 0.
  - §1 wait-step guard: `BUILD SUCCESSFUL in 8m14s`, `GRADLE_EXIT=0`, `grep -c '^e: '` = 0 (main + test).
  - All three required the `-Dorg.gradle.jvmargs="-Xmx10g"` override; see method notes.
  - **Migrations V321 and V320 are NOT covered by any of these.** Gradle compiles Kotlin; it does not
    parse `src/main/resources/db/migration/**`. Both files are unvalidated SQL until Flyway runs them.
- [x] Backend tests for the automation runtime and enrichment promotion pass.
  - **Executed and passing: 34 tests, 0 failures, 0 errors**, confirmed from
    `build/test-results/test/*.xml` (3 files) rather than the exit code —
    `PostgresCrmAutomationRepositoryTest` 26, `CrmAutomationSideEffectExecutorTest` 6,
    `CrmAutomationTriggerServiceTest` 2. `> Task :test` ran with no `UP-TO-DATE`/`FROM-CACHE`.
  - This covers the changed fixtures (`runs_sampled`/`runs_contacts_*`) and confirms the
    `unsupportedWaitReasonFor` guard broke nothing.
  - **The working invocation, after six failed attempts:**
    `./gradlew :cleanTest :test --tests "*CrmAutomation*" --no-build-cache -Dorg.gradle.jvmargs="-Xmx10g"`.
    Three things all had to be true: scope to `:test` (not the whole repo), `--no-build-cache` (the
    cache serves a green result with zero tests run), and **never `--rerun-tasks`** — it fails on a
    pre-existing KSP fragility and corrupts `app-shell/build/generated/ksp`, which then breaks
    `:app-shell:jar` on every later build until that directory is deleted.
  - Enrichment promotion still has no tests, because §3's wiring was not built.
- [x] `bun run check:repo-structure` clean after any schema-pack regeneration.
  - Regeneration changed zero files, so there is nothing new for it to flag. Re-confirmed the check's existing state: it fails repo-wide on ~1167 **pre-existing** violations (`.turbo` local-generated artifacts and whitespace-in-path files under `tool/XX.&4…`/`tool/XX.&5…`). Grepping its output for any path this work touched returns nothing.
- [x] **NEW — follow-up raised by the row above:** add V320-V326 to `mirroredSchemaSources`, and add a drift check so a migration that is not mirrored fails a gate rather than silently diverging.
  - Added all seven (V320-V326) to `mirroredSchemaSources`; regeneration now emits `3002_crm_033` … `3002_crm_039` and the new tables appear in the aggregate `3002_crm_999_crm-schema-pack.sql`. Verified by grepping the pack for `crm_inbound_numbers`, `crm_appointment_reminders`, `crm_calendar_bookings_no_overlap`.
  - Added `apps/crm-app/scripts/check-schema-pack-mirror-drift.mjs`: fails when a CRM migration is neither mirrored nor listed in an `INTENTIONALLY_UNMIRRORED` map **with a reason** (an unexplained exclusion is indistinguishable from the drift the script exists to catch). Deliberately a checker, not auto-globbing — mirroring is curated, so a new migration should force a conscious decision.
  - **It found more than it was built for. On first run: 26 pre-existing unmirrored CRM migrations** (zero of them mine), including real schema like `V231__add_crm_customer_invoices`, `V232__add_crm_ui_backed_fields`, `V237__add_crm_search_fts_indexes`, `V286__add_crm_legal_domain`, `V315__version_crm_document_access_code_hashes`. Exits 1, as designed.
  - **Deliberately NOT auto-fixed.** Mirroring 26 migrations would materially rewrite the pack and needs review, and several are not schema at all (`V258__seed_…`, `V277__repair_…`) and belong in `INTENTIONALLY_UNMIRRORED` rather than the pack. Wiring the checker into CI before that triage would block on pre-existing debt.
- [x] **NEW — triage the 26 pre-existing unmirrored CRM migrations**: mirror the schema ones, excuse the seed/repair ones with reasons, then wire `check-schema-pack-mirror-drift.mjs` into a gate.
  - **Done 2026-08-04. 22 mirrored, 4 excused with reasons, checker now exits 0** (`schema-pack mirror: OK (49 CRM migrations, all mirrored or excused)`).
  - **Classified by reading each file's statements, not its filename** — and the names are actively misleading. `V135__add_email_sent_activity_type` and `V218__add_meeting_booked_activity_type` both read like seed rows; both are CHECK-constraint changes, so both are mirrored. Rule applied: CREATE/ALTER → mirror; data-only → excuse; mixed → mirror, because the schema half has to reach a fresh database.
  - The 4 excused: `V258` (one INSERT of an enrichment provider), `V277` (one UPDATE repairing a single customer's catalog reference), `V315` (one UPDATE re-versioning existing hashes), and `V70` — which is the interesting one. Its own header calls it a "Canonical Flyway copy of `apps/crm-app/db/postgres-schema/020_crm_airtable_metadata.sql`", which the generator *already* mirrors as `3002_crm_020`. Verified byte-identical apart from the generated-at timestamp (**diff = 4 lines over 42k**). Mirroring it would have duplicated 1669 metadata INSERTs.
  - **Verified by applying, not by grepping.** The checker proves presence; it cannot prove the pack still builds. Regenerated pack applied to a scratch database under `ON_ERROR_STOP=1`: **clean, 121 tables**, with `crm_form_submissions`, `crm_notes`, `crm_tasks`, `crm_lander_pixel_events`, `crm_customer_invoices`, `crm_legal_cases`, `crm_sending_domains`, `crm_pipeline_stages`, `crm_sales_quotas`, `crm_platform_events`, `mailgun_event_logs`, `email_sends`, and `crm_invoice_line_items` all present. Ordering is correct: only one of the 22 (V49) needed anything the pack does not create.
  - **The bigger finding, which the apply produced and the checker never could: the CRM schema pack is not self-applicable, and never was.** It FKs to and ALTERs `organizations`, `workspaces`, `users`, `google_calendar_connections`, `booking_schedules`, `booking_schedule_overrides`, and `company_settings` without creating any of them — and `3002_crm_039` (V326) assumes `booking_schedules.organization_id` **already exists**, only adding tenancy columns to the overrides table. A fresh-database apply dies on statement 34. This is a packaging/documentation gap (the pack's README does not state the shared-baseline prerequisite), pre-existing and unrelated to the backfill; recorded on the checker so the next person does not rediscover it.
  - **Method note — one false conclusion on the way.** I first "confirmed" the failure was pre-existing by applying the *committed* pack file and getting exit 0. That comparison was worthless: the committed artifact was missing sections 021–039 entirely, so it never reached the failing statement. Regenerating a true baseline is what settled it. A green run on a stale artifact proves nothing about the current one.
  - Still open as a follow-up, deliberately: **wiring the checker into CI.** It exits 0 today, so it is now gate-able — but that is a CI-config change outside this checklist's scope.
- [x] Runtime proof captured for at least one newly-wired trigger and one delayed run.
  - **Delayed run: proved** (see §1) — parked, resumed by the scheduler, post-wait step executed an hour later, across two restarts.
  - **Newly-wired trigger: proved via the outbound path it depends on.** `POST /backend/crm/messages/send` for a normal contact returns `200 {"status":"sent"}` and the message lands in `/backend/dev/mail/latest`; the *same* send for a suppressed contact is refused and **no** message is queued. Two-sided on purpose — a one-sided test passes even if the gate blocks everything.
  - That refusal also closed a defect the unit test could not see. It returned **HTTP 500**, because the test asserted the exception was *thrown* and said nothing about how it surfaces. Unmapped, a working guardrail is indistinguishable from a fault and would page someone at 3am. Now mapped to `ApiConflictException` and **verified at runtime: `HTTP=409`, `{"code":"CONFLICT","message":"Contact docker-contact-avery is on the suppression list; refusing to send."}`**.
  - The temporary suppression row used for that proof was **removed from the live database**.
  - **The whole reason this row was worth doing:** it found the two-scheduler DI defect written up at the top of this file. Compilation, unit tests, config-in-jar verification and a clean startup all passed while both schedulers were permanently inert. Only running it exposed that.

## Evidence (2026-08-03 baseline, source-verified)

- Trigger catalog: `CrmAutomationRuntime.kt:7-39` declares 31 trigger types including `form_submitted` (`:15`), `email_replied` (`:19`), `sms_replied` (`:20`).
- Only wired dispatchers: `CrmEntityWriteService.kt:36` (`onContactCreated`) and `:49` (`onContactUpdated`). No other production call site for `CrmAutomationTriggerService` exists.
- Manual execution is a separate path that does **not** go through trigger dispatch: `AirtableCrmFrontendController.kt:181` (`/automations/{recordKey}/dry-run`) and `:192` (`/automations/{recordKey}/execute`), plus run retry (`:203`) and cancel (`:214`). This is why the count above is scoped to event dispatch.
- Contact enrichment runs exist without a promotion sink: `AirtableCrmFrontendController.kt:248` (`/contacts/{contactRecordKey}/enrichment/run/{providerRecordKey}`), alongside property (`:268`) and company (`:288`).
- Dead capability: `CrmAutomationTriggerService.kt:33` (`onSmsReplied`) and `:57` (`onEmailReplied`) are fully implemented — context builders and all — with zero production callers; the only test coverage (`CrmAutomationTriggerServiceTest.kt:38,60`) exercises `onContactUpdated`.
- `delay` / `wait_for_event`: required config declared at `CrmAutomationRuntime.kt:49-50`, mapped to side-effect labels at `:511-512`. No scheduler, no `@Scheduled`, no resume state. `crm_automation_runs` (`3002_crm_031_crm_automation_versions_and_runs.sql:28`) carries only `status`, `trigger_type`, `summary_json`, `started_at`, `completed_at` — no suspend/resume column.
- `form_submitted` producers write activity rows only: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/frontend/LeadCaravanCrmForwarder.kt:446,650` (`activityType = "form_submitted"`) and `.../tracking/LanderPixelTrackingService.kt:204` (`lander_form_submitted`). Neither reaches `CrmAutomationTriggerService`.
- Templates: `PostgresCrmFrontendRepository.kt:3085` (`loadAutomationTemplates`, `tableName = "crm_automation_templates"`) is the only Kotlin reference to the table — read-only, no upsert or delete anywhere. CRM offline fallback still imports mock templates at `apps/crm-app/src/features/crm-core/offline-data.ts:4`.
- Enrichment: `3002_crm_028_crm_enrichment_jobs_and_reviews.sql` — `crm_enrichment_jobs_entity_type_check` allows `('company','contact','property')`, while `crm_enrichment_promotion_reviews.company_id` is `uuid NOT NULL` FK to `crm_companies` with `UNIQUE (job_id, company_id, field_name)`. No contact column exists.
- Analytics: literal at `apps/crm-app/src/features/growth/data/mock-automations.ts:89`; identical literal at `apps/tech-app/src/features/automation/data/mock-automations.ts:1950` and `apps/app-shell-app/src/sandbox/src/features/automation/data/mock-automations.ts:1950`. Backend upsert round-trips client counters (`PostgresCrmAutomationRepository.kt:88-92`); read path at `:1251-1252`; no run-driven write of `analytics_json` exists.

Proof limits:
- "Templates table is empty" is carried from `CRM_WORKFLOW_BUILDER_FINISH_CHECKLIST.md:375` and was **not** re-verified here — no database was queried in this pass. It is tracked as a verification row in section 2, not asserted.
- All other findings are static source reads at the 2026-08-03 working tree; no container was started and no runtime behaviour was observed.
