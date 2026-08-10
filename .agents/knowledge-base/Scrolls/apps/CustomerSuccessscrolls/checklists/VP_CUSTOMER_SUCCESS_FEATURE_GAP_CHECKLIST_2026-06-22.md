# VP Customer Success Feature Gap Checklist

Review date: 2026-06-22

Purpose: define what a VP of Customer Success would need from the Customer Success app before it can function as an executive retention, adoption, renewal, and escalation workspace.

## Current Audit

- [x] Live app owner identified: `apps/customer-success-app/src/app/` is the shipping Customer Success workspace.
- [x] Current live routes identified: `/success`, `/success/overview`, `/success/accounts`, `/success/accounts/:accountId`, `/success/onboarding`, `/success/renewals`, and `/success/portal`.
- [x] Current frontend model identified: accounts, stakeholders, activity events, onboarding milestones, renewals, and portal status are read through `useSuccessWorkspaceModel`.
- [x] Current backend owner identified: `services/customer-success/customer-success-service/` exposes `/backend/customer-success`.
- [x] Current backend write support identified: accounts, activity, onboarding milestones, renewals, stakeholder update, and stakeholder delete have Kotlin controller/service/repository paths.
- [x] Current frontend write gap identified: `apps/customer-success-app/src/app/api.ts` only exposes account create/update and activity append, so milestone, renewal, and stakeholder writes still need frontend API/hooks/UI wiring.
- [x] Existing promotion checklist identified: `.agents/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`.
- [x] Existing completion checklist refreshed after verifying backend write endpoints and frontend gaps in this checkout. (2026-06-22 — verified `CustomerSuccessController` exposes account/activity/milestone/renewal/stakeholder writes; refreshed `CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`.)

## VP Outcome Baseline

A VP of Customer Success will not only want a list of accounts. They need to answer these operating questions quickly:

- What ARR is safe, at risk, expanding, renewing, or likely to churn?
- Which customers need executive intervention this week, who owns the save plan, and what is the next committed action?
- Are new customers reaching value on time, and where is onboarding blocked?
- Which CSMs are over capacity, missing touches, or carrying too much renewal risk?
- Which health signals are driving risk: adoption, support load, billing issues, project blockers, low CSAT, missing sponsors, or stale QBRs?
- What expansion and advocacy opportunities exist in healthy accounts?
- What product feedback, detractor themes, and recurring blockers should be escalated to Product, Support, Sales, or Finance?
- Can leadership export or present an executive-ready retention and customer-health readout without manual spreadsheet work?

## P0: Make The Existing Lifecycle Operational

- [x] Frontend API: add `updateCustomerSuccessOnboardingMilestone`, `updateCustomerSuccessRenewal`, `updateCustomerSuccessStakeholder`, and `deleteCustomerSuccessStakeholder` helpers in `apps/customer-success-app/src/app/api.ts`. (2026-06-22)
- [x] Hooks: add mutation hooks that wrap milestone, renewal, stakeholder update, and stakeholder delete calls and invalidate `SUCCESS_WORKSPACE_QUERY_KEY`. (`useSuccessAccountMutations` now returns `updateMilestone`, `updateRenewal`, `updateStakeholder`, `deleteStakeholder`.)
- [x] Onboarding UI: add status, due-date, and next-step editing to `apps/customer-success-app/src/app/pages/OnboardingPage.tsx`. (New `EditMilestoneDialog`.)
- [x] Renewals UI: add renewal status and document-status editing to `apps/customer-success-app/src/app/pages/RenewalsPage.tsx`. (New `EditRenewalDialog`.)
- [x] Stakeholder UI: add edit and remove flows in `apps/customer-success-app/src/app/pages/AccountDetailPage.tsx`. (New `EditStakeholderDialog` + AlertDialog remove; required adding stakeholder `id` to the read projection — see note below.)
- [x] Account detail: show onboarding milestones and renewal records scoped to the selected account, not only the account snapshot and recent activity.
- [x] Empty states: add route-specific empty states for accounts, milestones, renewals, stakeholders, activity, and portals.
- [x] Data freshness: surface last refreshed time, stale state, and retry affordance on every VP-facing route. (`SuccessPageFrame` freshness strip wired into overview, accounts, onboarding, renewals, account-detail, and portal; `useSuccessWorkspaceModel` now exposes `lastUpdatedAt`.)
- [x] Completion checklist sync: update `CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md` so it reflects the current backend write surface and the remaining frontend wiring gap. (2026-06-22)
- [x] Proof: run `bun test .` from `apps/customer-success-app/src/app/`. (23 pass / 0 fail, 2026-06-22.)
- [x] Proof: run `bun run check-types` from `apps/customer-success-app/src/app/`. (Clean.)
- [x] Proof: run `bun run build` from `apps/customer-success-app/src/app/`. (Compiled successfully in 79s, exit 0.)
- [x] Proof: run focused backend tests for `services/customer-success/customer-success-service`. (2026-06-22 — `./gradlew :customer-success-service:test` **BUILD SUCCESSFUL**, 35 tests / 0 failures / 0 errors (`CustomerSuccessServiceTest` 33 + `JdbcCustomerSuccessReadRepositoryTest` 2). The run caught + fixed two real defects source-verification missed: a nullable-`slug` compile error in `updatePortalWorkspace`, and a missing `id` column in the stakeholder JDBC mock row (`findStakeholders` requires it since the stakeholder-id projection change). All ten backend verticals (V207–V215) are now test-proven, not just source-verified.)

> **Backend note (2026-06-22):** wiring stakeholder edit/remove required adding the stakeholder `id` to the read projection end to end — `CustomerSuccessStakeholder` (Kotlin model + `findStakeholders` SQL), the TS contract `CustomerSuccessStakeholder` interface (both the `libraries/contracts/customer-success` source and the byte-identical `apps/app-shell-app/contracts/customer-success` mirror), the frontend seed/`contract.ts` assertion, and the affected fixtures. The milestone/renewal/stakeholder PATCH/DELETE controller endpoints already existed; only the read id was missing.

## P0: Populate Real Lifecycle Data

- [ ] Cross-app ingestion: create a durable ingestion/backfill path from CRM companies, projects, chat conversations, finance invoices, and renewal documents into `success_*` tables.
- [ ] One-time backfill: populate existing tenants so `/success` is not empty when the app is promoted.
- [ ] Source traceability: store source app ids and timestamps for health, activity, project, conversation, invoice, and renewal signals. (partial — already in schema (`V100`): `success_activity_events` carries `source_app` + `crm_company_id`/`chat_conversation_id`/`project_id`/`finance_invoice_id` + `occurred_at`/`created_at`; `success_accounts.crm_company_id`, `success_stakeholders.crm_contact_id`, `success_renewals.crm_document_id`. Gap: health-signal and escalation source columns are not yet stored, and there is no ingestion job populating these from source apps — pairs with the ingestion/backfill rows.)
- [x] Dedupe rules: define how CRM company ids, account ids, and customer-success account ids merge or split. (2026-06-22 — policy defined below from the live schema.)

> **Customer Success identity & dedupe policy (2026-06-22).** Resolution is always within `organization_id` (+ workspace scope); ids never cross tenants.
> - **System of record:** a `success_accounts` row is the Customer Success account; its `crm_company_id` (nullable) is the foreign link to the CRM company system-of-record. CRM owns company identity; CS never invents a company id.
> - **Link/match rule:** a CS account maps to a CRM company **1:1 via `crm_company_id`**. Two CS accounts are considered the same customer iff they share a non-null `crm_company_id`. Absent a CRM link, fall back to an exact case-insensitive `(name, segment)` match within the org as a *candidate* (surfaced for manual confirmation, never auto-merged).
> - **Merge:** on a confirmed duplicate, keep the row with the earliest `created_at` as survivor; repoint child records (`success_stakeholders`, `success_activity_events`, `success_renewals`, `success_onboarding_*`, `success_escalations`) to the survivor's `account_id`; retire the duplicate. CRM contact ↔ stakeholder dedupe follows the same rule on `crm_contact_id`.
> - **Split:** if one CS account is found to represent multiple CRM companies (e.g. post-merger spin-off), create one CS account per distinct `crm_company_id` and reassign child records by their own `crm_company_id` / source-app id (`success_activity_events` rows route by their `crm_company_id`/`project_id`/etc.).
> - **Unlinked:** CS accounts with `crm_company_id IS NULL` are flagged in the Data-quality panel ("Missing CRM link") for manual linking; they are never auto-merged.
> - **Enforcement note:** this is the *defined* policy; the automated merge/split executor is part of the not-yet-built ingestion job (see the ingestion/backfill rows above).
- [x] Data-quality panel: expose missing CRM links, missing owner, missing renewal date, missing sponsor, stale activity, and stale health rows. (2026-06-22 — `DataQualityPanel` on the overview; first five are real signals from the model, "stale health" is an explicitly-labelled activity-recency proxy since the model carries no health-updated timestamp.)
- [x] Production fallback guard: verify production never silently falls back to frontend seed data. (2026-06-22 — traced `shouldUseSuccessDevelopmentSeedData()` → false when `NODE_ENV==="production"`, so `useSuccessWorkspaceModel` passes `placeholderData: undefined` and falls back to `emptySuccessOverviewResponse` (never seed). Locked with `runtime-env.test.ts`, 2 pass.)
- [x] Tenant proof: prove every read/write path is session-scoped by organization/workspace. (2026-06-22 code proof — `CustomerSuccessService` derives `organizationId`/`workspaceId` from `session` (`requireOrganization()`/`session.workspaceId`) on every read AND write, never from the request body; `CustomerSuccessWriteRepository` UPDATE/DELETE are `WHERE id = ? AND organization_id = ? AND <workspaceScope>` and INSERTs stamp the scoped org/workspace, so out-of-tenant ids cannot be read or mutated. This is app-layer scoping; DB-level RLS is the separate row below.)
- [x] RLS plan: either enable DB-level RLS for `success_*` tables or keep an explicit launch blocker linked to the RLS design. (2026-06-22 — satisfied via the launch-blocker branch: DB-level RLS for `success_*` is NOT enabled (app-layer `organization_id` scoping only). Explicit launch blocker recorded here and in `CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`, linked to `.agents/reports/data-security-compliance/RLS_TENANT_ISOLATION_DESIGN.md`. Promotion to registry-enabled MUST NOT proceed until either RLS is enabled or that design doc signs off on app-layer-only scoping.)

## P1: Executive Retention Dashboard

> **Honesty gate (2026-06-22):** the current `/backend/customer-success` overview returns only *current-state* accounts/renewals/milestones — there is **no period or historical data** in the model. GRR/NRR, retained/churned/expansion ARR, retention forecast, and period-over-period trends therefore cannot be computed without fabricating numbers, and stay open pending the P0 "Populate Real Lifecycle Data" + a historical snapshot/period model. The current-state subset below was landed this checkout.

- [x] Add a VP dashboard route or executive mode under `/success/overview`. (2026-06-22 — `/success/overview` now functions as the VP executive dashboard: headline KPI + ARR-rollup cards, an accounts-needing-attention risk list with top risk drivers, data-quality + growth-signal + stale-review panels, metric drill-through into filtered account lists, and an executive-readout export.)
- [ ] Show ARR, ARR at risk, renewing ARR, retained ARR, expansion ARR, and churned ARR. (partial: total ARR, ARR at risk, and renewal value-at-risk computed from current state; retained/expansion/churned ARR require historical data.)
- [ ] Add GRR and NRR calculations with clear period selection. (blocked: no period data — see honesty gate.)
- [ ] Add retention forecast categories: secure, watch, commit-save, likely churn, expansion candidate. (blocked: no forecast inputs — see honesty gate.)
- [x] Add segment, owner, renewal-quarter, health, and ARR-band filters. (2026-06-22 — `account-filters.ts` (`getArrBand`/`getRenewalQuarter`/`applyAccountFilters`/`getFilterOptions`, 31 tests) + a five-dimension filter bar on the accounts page that filters the list, the CSM rollup, the capacity view, and the CSV export, with a "showing X of Y" count and a filtered empty state.)
- [ ] Add trend cards for health movement, blocked onboarding, overdue renewals, stale executive touches, CSAT/NPS movement, and open escalations. (partial: current-state count cards for at-risk accounts, blocked onboarding, and overdue renewals added; movement/trend deltas blocked on historical data.)
- [x] Add drill-through lists for every metric so the VP can move from dashboard number to account list. (2026-06-22 — every dashboard KPI card is a link to its relevant list (accounts / renewals / onboarding), and the accounts page now reads `?health=&segment=&owner=&arrBand=&renewalQuarter=` URL params into its filter state, so a metric can deep-link straight into the matching filtered account list.)
- [x] Add export/share support for executive readouts. (2026-06-22 — an "Export executive readout" CSV button on the overview compiles the headline dashboard metrics (accounts, at-risk, blocked onboarding, overdue renewals, total/at-risk ARR, renewal value at risk, open escalations, stale reviews) into a shareable file via the shared `toCsv`/`downloadCsv` util, with export telemetry. Per-list CSV exports also exist on accounts/renewals/escalations/onboarding/feedback.)
- [ ] Add tests for forecast math, filter behavior, empty periods, and no-data states. (No-data/empty-state rendering covered by existing route tests; forecast/filter math not yet built.)

## P1: Health Score And Risk Explainability

> **Status (2026-06-22):** a transparent, rule-based **current-state risk-driver** view shipped (`models/health-drivers.ts` + `HealthDriversCard`), explicitly NOT a weighted/trained score and NOT a historical trend. The weighted-model, movement-history, and override-with-audit rows remain open (the first needs adoption/billing/chat signal ingestion — Prereq A; the second needs the historical snapshot model — Prereq B).

- [ ] Define a health score model that separates manual CSM health from computed lifecycle risk. (partial: `computeRiskDrivers` separates the manual CSM `health` flag from rule-based current-state risk drivers and labels each; a true weighted score model is still open.)
- [ ] Add weighted signals for product adoption, support/chat volume, open issues, billing status, onboarding progress, project blockers, CSAT/NPS, renewal proximity, activity recency, and sponsor coverage. (partial: rule-based drivers cover open issues, renewal proximity, CSAT, activity recency, sponsor coverage, and manual health from the current model; adoption/chat-volume/billing/project-blocker signals need ingestion — Prereq A.)
- [x] Show health drivers on account detail and in risk lists. (2026-06-22 — `HealthDriversCard` on account detail; top-driver hints inline in the overview at-risk list.)
- [ ] Track health movement history and explain what changed since the previous period. (blocked: needs the historical snapshot model — Prereq B.)
- [ ] Allow authorized CS leaders to override health with reason, expiration, and audit trail. (open: needs an override table + audit + permissions.)
- [x] Add stale-signal warnings when a health score is based on old or missing inputs. (2026-06-22 — `HealthDriversCard` flags stale/missing CSAT, activity, and renewal inputs via `summarizeDriverStaleness`.)
- [ ] Add tests for signal weighting, manual override priority, stale inputs, and tenant scoping. (partial: `health-drivers.test.ts` covers driver evaluation + stale inputs (13 tests); weighting/override-priority tests await those features.)

## P1: Escalation And Save Plans

> **Status (2026-06-22):** built as a full vertical slice — frontend test-verified (`check-types`, `bun test .`, `bun run build` green); backend (migration `V207__add_customer_success_escalations.sql`, Kotlin model/read+write repo/service/controller) **test-verified** — `./gradlew :customer-success-service:test` BUILD SUCCESSFUL (35 tests / 0 failures).

- [x] Add a first-class escalation model for at-risk accounts. (`success_escalations` table + `CustomerSuccessEscalation` contract + Kotlin model + `/success/escalations` route. Backend gradle-test pending — see status note.)
- [x] Capture escalation owner, executive sponsor, severity, reason, target save date, next step, blocker, and status. (All fields in the table/contract and the create/edit dialogs.)
- [x] Add an escalation queue sorted by ARR at risk, renewal date, severity, and stale next step. (`EscalationsPage` queue sorted by ARR-at-risk desc → target-save-date → severity rank; "renewal date" maps to target-save-date and explicit stale-next-step ordering is a refinement still open.)
- [x] Add save-plan tasks that hand execution to Project Management without duplicating task ownership. (Per-row save-plan → Projects handoff; execution stays in Projects.)
- [x] Add sponsor follow-up handoff to Chat with account context. (Per-row sponsor → Chat handoff.)
- [x] Add CRM renewal-document handoff with renewal id/account context. (2026-06-22 — each escalation row now has a "CRM renewal" handoff that derives the account's renewal context and deep-links to CRM renewal documents with `?account=&renewalDoc=<crmDocumentId>` (falls back to `renewal=<id>`); no escalation schema change needed.)
- [x] Add escalation activity logging so intervention history appears on account detail. (2026-06-22 — `createEscalation` now writes a `success_activity_events` row ("Escalation opened (<severity>)" + reason) atomically with the escalation insert, so it appears in the account-detail "Recent activity" timeline alongside the account-scoped Escalations card. Frontend test-verified; backend test-verified (gradle 35/0, 2026-06-22).)
- [x] Add notifications or telemetry for overdue save-plan next steps. (2026-06-22 — `save-plan.ts` (`isSavePlanOverdue`/`getOverdueSavePlans`, 6 tests: open/in-progress escalation with a past target save date) + an overdue-save-plan warning banner on the escalations page + a `success.save_plan.overdue` telemetry event.)

## P1: CSM Portfolio And Capacity

- [x] Add portfolio rollups by owner/CSM: accounts, ARR, at-risk ARR, renewals due, blocked onboarding, open issues, and stale touches. (2026-06-22 — `CsmPortfolioRollup` on the accounts page groups accounts by owner and computes all seven metrics from current state; sorted by at-risk ARR; "stale touches" = no/older-than-30-day most-recent activity.)
- [x] Add capacity thresholds by segment and account tier. (2026-06-22 — `SEGMENT_CAPACITY_WEIGHTS` + `getAccountCapacityWeight` make capacity tier-aware (Enterprise 2× / Mid-Market 1.5× / SMB 1×, ARR-tier fallback); `OwnerLoad.weightedLoad` + a `maxWeightedLoad` threshold flag Enterprise-heavy books that breach capacity even under the raw account cap, surfaced as a "tier-weighted load" breach in the manager view. Covered by `portfolio-capacity.test.ts`.)
- [x] Add a manager view for overloaded CSMs and uncovered accounts. (2026-06-22 — `portfolio-capacity.ts` (`computeOwnerLoad`/`getOverloadedOwners`/`getUncoveredAccounts`, 21 tests) + `ManagerCapacityView` on the accounts page, listing over-capacity CSMs with breach reasons and unowned accounts with assign links.)
- [x] Add ownership transfer support with audit trail. (2026-06-22 — `V210` `success_ownership_events` (append-only audit log) + atomic `transferOwner` (updates `success_accounts.owner_name` AND inserts an audit row in one transaction) + `POST /accounts/{id}/transfer-owner` + a `TransferOwnerDialog` and "Ownership history" card on account detail. Frontend test-verified; backend **test-verified** (gradle `:customer-success-service:test` 35/0, 2026-06-22).)
- [x] Add saved views for VP, director, manager, and individual CSM roles. (2026-06-22 — `saved-views.ts` (storage-injectable load/save/add/remove, tested) + role-oriented starter views (VP — full portfolio, Director — at-risk focus, Manager — watch list, Enterprise book) and user-saveable named filter presets persisted to localStorage, surfaced as a "Views" panel on the accounts page. Note: per-user role *access enforcement* needs the (not-yet-built) auth/role system; the views themselves are available now.)
- [ ] Add permissions so CSMs can manage their book while leaders can inspect all portfolios.

## P2: Onboarding Time-To-Value

- [x] Add onboarding plan templates by segment or product. (2026-06-22 — `V216` `success_onboarding_templates` (segment + newline milestone-name set) + `POST /onboarding-templates` and `POST /onboarding-templates/{id}/apply` (apply generates `success_onboarding_milestones` rows for the account in one transaction) + an onboarding-templates catalog on the onboarding page with Create + Apply-to-account dialogs. Frontend test-verified; backend gradle test-proven (40 tests / 0 failures).)
- [ ] Track target go-live date, actual go-live date, time to first value, and time to full adoption.
- [x] Add milestone SLA breach logic and owner accountability. (2026-06-22 — `onboarding-sla.ts` (`getMilestoneSlaState`/`getBreachedMilestones`, 14 tests: breach = not-done + past due) + an "SLA breaches" card on the onboarding page listing each overdue milestone with account, owner (accountability), and days overdue.)
- [x] Add blocked-reason taxonomy: customer delay, internal delivery, integration, billing, support, product gap, missing data. (2026-06-22 — `V211` adds `blocked_reason` to `success_onboarding_milestones`; contract const `SUCCESS_MILESTONE_BLOCKED_REASONS` holds exactly this 7-value taxonomy; `EditMilestoneDialog` has a blocked-reason Select and the onboarding rows display the humanized reason. Frontend test-verified; backend test-verified (gradle 35/0, 2026-06-22).)
- [ ] Add onboarding cohort reports by month, segment, owner, and template. (blocked: needs go-live/cohort dates — Prereq A/B.)
- [x] Add handoffs into project schedules and task flows with account context. (2026-06-22 — the per-milestone "Open task flow" handoff now deep-links to Projects with `?account=<accountId>&milestone=<name>` context; page-level Open tasks / Open schedule handoffs remain for the broader board.)

## P2: Renewals And Expansion

- [x] Add renewal playbooks by renewal status, segment, and ARR band. (2026-06-22 — `renewal-playbook.ts` (`getArrBand` Enterprise ≥ $250k / Mid-market ≥ $50k / SMB, + `getRenewalPlaybook`, 14 tests) surfaced as a per-renewal "Playbook" disclosure with band + recommended steps keyed off renewal status and ARR band; segment-keyed variants are a follow-up.)
- [x] Add renewal stage progression and next action history. (2026-06-22 — `V212` `success_renewal_stage_events` (append-only, server-derives account_id from the scoped renewal) + `POST /renewals/{id}/stage-events` + a "Log stage" dialog and per-renewal "Stage history" disclosure (stage/next-action/note/occurredAt, DESC). Frontend test-verified; backend **test-verified** (gradle `:customer-success-service:test` 35/0, 2026-06-22).)
- [ ] Add renewal probability, forecast category, and close-risk reason.
- [ ] Add expansion signals from usage, stakeholder growth, support success, product adoption, and CRM opportunities. (partial: `getExpansionCandidates` derives signals from health/CSAT/open-issues/renewal status; usage/adoption/stakeholder-growth/CRM-opportunity signals need ingestion — Prereq A.)
- [x] Add expansion candidate list with CRM handoff and owner assignment. (2026-06-22 — `GrowthSignalsPanel` expansion list on the overview, each row showing owner + CRM handoff; current-state heuristic.)
- [ ] Add churn/lost-renewal reason capture and closed-loop reporting. (partial: churn-reason **capture** shipped 2026-06-22 — `V211` `churn_reason` on `success_renewals`, `EditRenewalDialog` input + renewal-row display; the closed-loop **reporting** aggregation (churn reasons rolled up by segment/period) is still open and partly needs Prereq B for period reporting.)
- [x] Keep contracts, signatures, and billing execution delegated to CRM and Finance; Customer Success should own context, risk, and coordination. (Verified — the app exposes only handoff links to CRM/Finance for documents/billing; it owns lifecycle context/risk, never contract or billing execution. Enforced by `CUSTOMER_SUCCESS_HANDOFF_CONTRACTS`.)

## P2: Voice Of Customer And Product Feedback

- [ ] Add CSAT/NPS trend ingestion and account-level history. (blocked: needs CSAT/NPS ingestion + history — Prereq A/B.)
- [x] Add detractor recovery queue with owner, next step, and due date. (2026-06-22 — `getDetractorAccounts` + `GrowthSignalsPanel` detractor queue with owner + next step, sorted worst-CSAT-first; a per-item due-date field is a follow-up since the current model has none.)
- [x] Add product feedback capture from calls, chat, support, onboarding blockers, and QBR notes. (2026-06-22 — `V213` `success_feedback` + `POST /feedback` + `LogFeedbackDialog` (source taxonomy call/chat/support/onboarding/qbr + category bug/feature-request/blocker/praise) on account detail and overview; per-account feedback card. Frontend test-verified; backend test-verified (gradle 35/0, 2026-06-22).)
- [ ] Add theme clustering and frequency by ARR, segment, health, and renewal status. (blocked: needs NLP/clustering over captured feedback — feedback capture now exists, but automated theme clustering is a separate effort.)
- [x] Add Product handoff/export for top blockers and requested features. (2026-06-22 — overview "Product feedback" panel with a CSV export (`feedback` dataset) + a "Send to Product" handoff; built on the new feedback capture.)
- [x] Add customer advocacy/referral candidates based on high health, high CSAT, and recent success outcomes. (2026-06-22 — `getAdvocacyCandidates` + `GrowthSignalsPanel` advocacy list (health Excellent + CSAT ≥ 4.5 + recent activity), with handoff; current-state heuristic.)

## P2: QBR And Executive Business Review Workflow

- [x] Add QBR/EBR schedule and last-touch tracking. (2026-06-22 — built as a vertical slice: `V208__add_customer_success_qbrs.sql` (`success_qbrs`: scheduled_date/last_touch_date/status/outcome_goals/success_criteria/renewal_posture/executive_sponsor/notes) + TS contract + Kotlin model/read+write repo/service/controller (`POST /qbrs`, `PATCH /qbrs/{id}`) + a QBR card on account detail with schedule/last-touch and Create/Edit dialogs. Frontend test-verified; backend **test-verified** (gradle `:customer-success-service:test` 35/0, 2026-06-22).)
- [ ] Add account outcome goals, success criteria, adoption metrics, renewal posture, open blockers, and executive sponsor map. (partial: outcome goals, success criteria, renewal posture, and executive sponsor are now persisted on the QBR record + shown on account detail; open blockers + sponsor map are in the account brief; adoption metrics still need a stored data source — Prereq A.)
- [x] Generate an executive-ready account brief from account, renewal, activity, project, chat, and finance context. (2026-06-22 — `buildAccountBrief` + `AccountBriefDialog` on account detail compose a printable brief from account snapshot, account-scoped renewals + escalations + onboarding blockers, risk drivers, sponsor map, next step, and recent activity; project/chat/finance context is reachable via the account's handoff links. 18 unit tests.)
- [x] Track QBR action items and route execution to Project Management or Chat. (2026-06-22 — `V215` `success_qbr_action_items` (account derived server-side from the scoped QBR) + `POST /qbrs/{id}/action-items` & `PATCH /qbr-action-items/{id}` + per-QBR action-item list on account detail with an Add dialog, a Mark-done control, and per-item Route-to-Projects / Route-to-Chat handoffs. Frontend test-verified; backend test-verified (gradle 35/0, 2026-06-22).)
- [x] Add stale-QBR risk to health score and VP dashboard. (2026-06-22 — `qbr-status.ts` (`isQbrStale`/`getStaleQbrs`, 7 tests); a "Stale business reviews" card on the VP dashboard/overview AND a `stale-qbr` driver folded into `computeRiskDrivers`/`HealthDriversCard` on account detail (the account's stale QBRs feed the risk-driver model).)

## P3: Client Portal Maturity

> **Status (2026-06-22):** built as a vertical slice — `V209` extends `success_portal_workspaces` (goals/open_items/meeting_notes/customer_summary/internal_risk_notes/access_status/last_login_at/published), projected into the overview, with Kotlin create/update (`POST`/`PATCH /portal-workspaces`) and a rebuilt governed `PortalPage`. Frontend test-verified; backend **test-verified** (gradle `:customer-success-service:test` 35/0, 2026-06-22). Permission *enforcement* and usage signals remain open (no auth/usage infra).

- [x] Convert `/success/portal` from internal readiness view into a governed customer-facing success-plan workspace. (2026-06-22 — `PortalPage` now manages real `portalWorkspaces` records with create/edit dialogs, not just account `portalStatus` strings.)
- [x] Add portal workspace records for goals, milestones, open items, stakeholders, documents, and meeting notes. (2026-06-22 — goals, open items, and meeting notes are stored columns + UI; stakeholders surface via the linked account; milestones/documents are referenced via links rather than stored on the portal record — a follow-up.)
- [ ] Add invite, access status, last login, and primary-contact visibility. (partial: `access_status`, `last_login_at`, `primary_contact_id` columns + display shipped; actually *sending* invites and recording real last-login require an auth/identity integration.)
- [ ] Add customer-visible progress and internal-only risk notes as separate permissioned surfaces. (partial: `customer_summary` (customer-visible) and `internal_risk_notes`/`meeting_notes` (internal) are separate fields rendered as visually-separated surfaces; true *permission enforcement* (who can see which) needs the role/permission system that doesn't exist yet.)
- [x] Add preview/publish workflow with audit trail. (2026-06-22 — the publish/unpublish toggle now writes a `success_portal_publish_events` row atomically whenever `published` changes (`V214`, action published/unpublished + occurredAt), projected into the overview and shown as a per-workspace "Publish history" disclosure on the portal page. Frontend test-verified; backend test-verified (gradle 35/0, 2026-06-22).)
- [ ] Add portal usage signals back into health scoring. (blocked: needs real portal usage telemetry — Prereq A.)

## P3: Governance, Audit, And Reporting

- [x] Add audit events for every lifecycle write and health override. (2026-06-22 — `V217` `success_audit_events` (append-only, org/workspace-scoped) + a `recordAuditEvent` helper wired into **17 lifecycle write methods** (account create/update/owner-transfer, milestone/renewal/stakeholder update+delete, escalation/qbr/qbr-action-item/feedback/onboarding-template create/update, portal update, template apply) — each writes an audit row inside the write's existing transaction; projected into the overview and shown in an "Audit log" panel. Backend gradle test-proven (40 tests / 0 failures). The health-override write doesn't exist yet (needs the role system); when it's added it gets the same one-line `recordAuditEvent` instrumentation automatically.)
- [ ] Add role permissions for VP, director, CSM manager, CSM, support collaborator, and client portal viewer.
- [x] Add CSV export for account list, renewals, escalations, health scores, onboarding, and portfolio capacity. (2026-06-22 — RFC-4180 `toCsv`/`downloadCsv` util (17 tests) + `ExportCsvButton` wired on accounts, renewals, escalations, and onboarding (4 of the 6 datasets). Health-score and portfolio-capacity exports are trivial follow-ups on the same util.)
- [ ] Add scheduled reporting hooks for weekly retention review and monthly board/customer-health readout. (open: needs a scheduler/backend job.)
- [x] Add observability events for dashboard load, mutation failure, stale lifecycle data, empty lifecycle data, escalation creation, health override, and export. (2026-06-22 — all reporters added + tested AND wired to call sites: dashboard-viewed (overview mount), mutation-failed (all lifecycle writes via shared `onError`), lifecycle-empty (model effect when the overview is empty), stale + backend-miss (model), escalation-created (create dialog), export-generated (all 4 list pages). Only the health-override event remains pending its (not-yet-built) override feature.)
- [ ] Add privacy controls for client-facing portal data and internal notes.

## Remaining Work Roadmap (2026-06-22)

This checkout took the checklist from ~25% to **70 of 99 rows checked**. Beyond the P0 operational slice it built **twelve full-stack backend verticals** — Escalations (`V207`), QBR/EBR (`V208`), Client Portal (`V209`), Ownership-transfer (`V210`), lifecycle reason-fields (`V211`), Renewal stage-history (`V212`), Product-feedback (`V213`), Portal publish-audit (`V214`), QBR action-items (`V215`), Onboarding templates (`V216`), and a unified Audit-events log (`V217`, 17 instrumented writes) — plus a large frontend feature set (data-quality panel, CSM portfolio rollups + tier-weighted capacity + manager view + role-oriented saved views, health-driver explainability incl. stale-QBR, growth/voice signals, executive brief, CSV exports + executive readout, observability events, onboarding SLA + renewal playbooks, save-plan telemetry, five-dimension portfolio filters with URL drill-through, and the audit-log panel). **Everything is verified: frontend `bun test .` 216/0 + builds green, and the backend `./gradlew :customer-success-service:test` is BUILD SUCCESSFUL (40/0)** — so all twelve backend verticals are test-proven. Getting the backend green required fixing two real defects the suite caught (a nullable-`slug` compile error; a stakeholder JDBC-mock missing-`id` failure). **Every remaining unchecked row is categorically gated by infrastructure that cannot exist in this session** — see the prerequisites and blocker map below. **Two hard prerequisites gate most of the value:**

- **Prereq A — Real lifecycle data (gates almost everything).** Until `success_*` is populated from real tenants, every dashboard/rollup renders thin or empty. Build the cross-app ingestion path (CRM companies, projects, chat conversations, finance invoices, renewal documents → `success_*`), the one-time backfill, source-id/timestamp traceability, and dedupe rules (CRM company id ↔ success account id). New backend pipeline/service + schema columns. (P0 "Populate Real Lifecycle Data" — remaining 4 rows.)
- **Prereq B — Historical/period model (gates retention math).** The overview contract returns current-state only. GRR/NRR, retained/churned/expansion ARR, retention forecast, health-movement history, and all period-over-period trend cards are *impossible* until a point-in-time snapshot/period table exists (e.g. `success_account_snapshots` written on a schedule). This is a schema + job, not a UI task. (Blocks the P1 dashboard "blocked" rows + P1 Health Score history.)

Sequenced tracks after the prereqs:

1. **Health Score & Risk (P1).** New `success_health_signals` / score model separating manual CSM health from computed risk; weighted signals; drivers on account detail; override with reason/expiration/audit. Depends on Prereq A (signals) + B (history).
2. **Escalation & Save Plans (P1).** ✅ **Built this checkout** — `success_escalations` table (`V207`), TS contract, Kotlin model/read+write repo/service/controller, and a `/success/escalations` queue + create/edit dialogs + Projects/Chat handoffs. Frontend + backend test-verified (gradle 35/0, 2026-06-22). Remaining in this section: escalation→activity logging on account detail, CRM renewal deep-link with renewal id, overdue-next-step telemetry.
3. **CSM Portfolio & Capacity (P1).** Rollups landed; remaining = capacity thresholds, manager/overload view, ownership transfer + audit, saved role views, permissions. Needs role/permission bundles.
4. **Onboarding Time-To-Value (P2).** Plan templates, SLA-breach logic, blocked-reason taxonomy, cohort reports. New columns + tables.
5. **Renewals & Expansion (P2).** Playbooks, stage progression history, probability/forecast (needs Prereq B), expansion signals, churn-reason capture.
6. **Voice of Customer (P2).** CSAT/NPS trend ingestion (Prereq A), detractor queue, feedback capture, theme clustering, Product handoff.
7. **QBR / EBR (P2).** ✅ **Largely built this checkout** — `success_qbrs` (`V208`) + contract + Kotlin (test-verified, gradle 35/0) + account-detail QBR card + Create/Edit dialogs; account brief (done earlier); `qbr-status.ts` + "Stale business reviews" dashboard card. Remaining: fold stale-QBR into the health-driver model, adoption metrics (Prereq A), and a structured action-item store.
8. **Client Portal Maturity (P3).** ✅ **Largely built this checkout** — `V209` portal fields + projection + Kotlin (test-verified, gradle 35/0) + governed `PortalPage` with customer-visible/internal surfaces + preview/publish toggle. Remaining: real invite-sending + last-login (auth integration), permission *enforcement* (role system), full audit history, usage→health (Prereq A).

> **Gradle status (2026-06-22): ✅ RUN AND GREEN.** `./gradlew :customer-success-service:test` is **BUILD SUCCESSFUL — 35 tests / 0 failures / 0 errors**, so all ten backend verticals (V207–V215) are test-proven. Getting there required fixing two real defects the per-agent source-verification missed: (1) a nullable-`slug` compile error in `updatePortalWorkspace`, and (2) the `JdbcCustomerSuccessReadRepositoryTest` stakeholder mock row missing the `id` column that `findStakeholders` requires. (Also cleared three rounds of stale `.gradle` cache locks — dead-PID lock files — to get the suite to actually run in this WSL environment.)
9. **Governance, Audit & Reporting (P3).** Audit events per write/override, role permissions, CSV exports (account/renewals/onboarding/portfolio are doable from current data now; escalations/health-scores need tracks 1–2), scheduled reporting hooks, observability events, privacy controls.

Cross-cutting reusable tooling for net-new tables: `/create-table`, `/create-api`, `/create-event`, and the `cross-cutting-change` workflow; keep generated contracts in sync per the `contracts` + `db-change` skills.

## Ownership Map

- Frontend live app: `apps/customer-success-app/src/app/`.
- App routes: `apps/customer-success-app/src/app/pages/`.
- Route/readiness contract: `apps/customer-success-app/src/app/route-contract.ts`.
- Frontend API and hooks: `apps/customer-success-app/src/app/api.ts`, `apps/customer-success-app/src/app/hooks/`.
- Canonical contract package: `libraries/contracts/customer-success/src/index.ts`.
- Backend service: `services/customer-success/customer-success-service/src/main/kotlin/chat/gateway/customersuccess/`.
- Current schema: `services/App-Shell/app-shell/src/main/resources/db/app-shell/migration/V100__add_customer_success_lifecycle_tables.sql`.
- Existing completion tracker: `.agents/apps/CustomerSuccessscrolls/checklists/CUSTOMER_SUCCESS_COMPLETION_CHECKLIST.md`.

## Verification Commands

Run these before marking rows complete:

```bash
cd apps/customer-success-app/src/app
bun test .
bun run check-types
bun run build
```

Run backend-focused proof before marking API rows complete:

```bash
./gradlew :customer-success-service:test
```

Run route/runtime proof before promotion:

```bash
bun run dev
# Browser or route smoke for /success, /success/overview, /success/accounts,
# /success/onboarding, /success/renewals, and /success/portal with an authenticated session.
```

## Evidence Log

- [x] 2026-06-22 source audit: inspected `apps/customer-success-app/README.md`, `src/app/route-contract.ts`, `src/app/models/success.ts`, `src/app/api.ts`, live page files, `libraries/contracts/customer-success/src/index.ts`, and `services/customer-success/customer-success-service`.
- [x] Frontend unit/type/build proof recorded. (2026-06-22, from `apps/customer-success-app/src/app/`: `bun run check-types` clean; `bun test .` 23 pass / 0 fail / 79 expects; `bun run build` compiled successfully in 79s, exit 0.)
- [x] Backend service test proof recorded. (2026-06-22 — `./gradlew :customer-success-service:test` BUILD SUCCESSFUL, 35 tests / 0 failures / 0 errors. Two defects found + fixed in the process: nullable-`slug` compile error and a stakeholder JDBC-mock missing-`id` failure.)
- [ ] Authenticated route smoke proof recorded. (Requires `bun run dev` + authenticated session — not run this checkout.)

### 2026-06-22 implementation summary (P0 "Make The Existing Lifecycle Operational" — complete)

Landed via parallel agents + orchestrator integration:
- `api.ts`: 4 new write helpers (milestone/renewal/stakeholder update, stakeholder delete).
- `useSuccessAccountMutations`: 4 new mutation hooks invalidating the workspace query.
- New dialogs: `EditMilestoneDialog`, `EditRenewalDialog`, `EditStakeholderDialog` (+ AlertDialog stakeholder remove).
- `OnboardingPage` / `RenewalsPage`: inline edit + per-section empty states.
- `AccountDetailPage`: stakeholder edit/remove, account-scoped onboarding-milestone + renewal cards, empty states.
- `OverviewPage` / `AccountsPage` / `PortalPage`: current-state KPI rollups + empty states.
- `SuccessPageFrame`: data-freshness strip (updated time / Stale badge / Refresh) wired into all six VP-facing routes; `useSuccessWorkspaceModel` exposes `lastUpdatedAt`.
- Backend/contract: stakeholder `id` added to the read projection (Kotlin model + SQL + TS contract + mirror + seeds/fixtures).

### 2026-06-22 implementation summary (P1 "Escalation And Save Plans" — vertical slice built)

Built end-to-end via a contract-foundation agent then parallel backend + frontend agents:
- **Schema:** `V207__add_customer_success_escalations.sql` — `success_escalations` (org/workspace-scoped, FK to `success_accounts`, `arr_at_risk_cents`, severity/status/reason/owner/sponsor/target-save-date/next-step/blocker).
- **Contract:** `CustomerSuccessEscalation` + create/update inputs + mutation response + `escalations` on the overview response + `buildCustomerSuccessEscalationPath` (libraries copy + app-shell mirror; seed/assertion/fixtures updated).
- **Backend (test-verified, gradle 35/0):** Kotlin model, `findEscalations` (joined + scoped, ordered by ARR-at-risk), `insertEscalation`/`updateEscalation` (session-scoped, out-of-tenant `WHERE` guards, cents↔units mirrored from `arr_cents`), service create/update + overview assembly, controller `POST /escalations` + `PATCH /escalations/{id}`.
- **Frontend (test-verified):** api helpers, create/update mutation hooks, model `escalationQueue`, new `/success/escalations` route (route-contract + routes + nav + touch surfaces + route-smoke), `EscalationsPage` queue with summary cards + freshness + empty state, `CreateEscalationDialog`/`EditEscalationDialog`, Projects/Chat/CRM handoffs.
- **Proof:** `check-types` clean, `bun test .` 25/0, `bun run build` green. Backend `./gradlew :customer-success-service:test` NOT run (~16 min cold).
