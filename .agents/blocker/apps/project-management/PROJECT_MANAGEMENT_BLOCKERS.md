# Project Management — Human Blockers (app)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `apps/project-management-app`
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

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 79 |
| Needs a deployed or public host | 74 |
| **Total candidate blockers** | **153** |
| Checklists scanned | 42 |

## Needs a human, credential, or provider (79)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] App Shell owns authentication, session cookies, email verification, MFA state, onboarding gates, checkout entry, checkout success, billing settings, and app registry navigation.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:9`</sub>
- [ ] App Shell backend owns payment provider webhooks, order records, subscription state, invoice records, organization billing settings, and session entitlement claims.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:10`</sub>
- [ ] Projects must not implement a parallel login, checkout, subscription, billing portal, or standalone entitlement system.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:12`</sub>
- [ ] Confirm email verification is required before paid Projects writes, invites, billing changes, or organization administration.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:23`</sub>
- [ ] Confirm MFA-required sessions are blocked from privileged Projects and billing operations until MFA is satisfied.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:24`</sub>
- [ ] Add or verify a Projects-aware checkout entry from pricing/cart to App Shell `/checkout` with order metadata `onboardingWorkspace=projects`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:30`</sub>
- [ ] Use App Shell provider routes under `apps/app-shell-next/src/app/api/*/checkout/route.ts` to start hosted checkout.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:31`</sub>
- [ ] Verify `/checkout/success` resolves provider status and routes paid onboarding orders to `/onboarding?orderId=...&workspace=projects`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:33`</sub>
- [ ] Verify payment provider webhooks are handled by App Shell backend endpoints, with signature validation, idempotency, replay tolerance, and fast `2xx` acknowledgement.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:34`</sub>
- [ ] Verify `OrganizationBillingService.syncOrderPaid` or the production equivalent updates invoice rows, organization billing settings, user `planTier`, and user `accessStatus`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:35`</sub>
- [ ] Verify App Shell billing settings use `/backend/organization-billing` for plan, billing contact, payment summary, invoices, usage, and billing permission checks.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:36`</sub>
- [ ] Add a customer portal or provider-managed billing handoff for payment method updates, invoices, plan changes, cancellation, and failed-payment recovery.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:37`</sub>
- [ ] Keep `services/App-Shell/platform/app-registry/permissions.yml` as the canonical permission catalog and add any missing billing/project-specific permissions there.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:45`</sub>
- [ ] Configure selected payment provider keys, webhook secrets, product/price IDs, success/cancel URLs, and customer portal URLs.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:75`</sub>
- [ ] Configure email provider DNS and credentials for verification, onboarding, invites, billing, and failed-payment emails.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:76`</sub>
- [ ] Confirm production logs redact auth tokens, session cookies, payment provider signatures, customer identifiers where unnecessary, and all card data.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:79`</sub>
- [ ] Add and pass provider webhook replay tests against staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:91`</sub>
- [ ] Add and pass backend billing/order/session tests proving payment updates `planTier`, `accessStatus`, and `app.projects.access`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:92`</sub>
- [ ] Visitor chooses a Projects-capable plan through App Shell pricing/cart.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:99`</sub>
- [ ] App Shell creates a provider checkout and persists an order with `onboardingWorkspace=projects`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:100`</sub>
- [ ] Provider webhook updates App Shell billing, invoice, order, user plan, access status, and Projects entitlement.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:102`</sub>
- [ ] Billing admin opens App Shell billing settings, views invoice/payment summary, changes payment method, changes/cancels plan, and recovers from failed payment.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:109`</sub>
- [ ] Public URL: `PUBLIC_APP_HOST`, `PUBLIC_APP_ORIGIN`, `CADDY_EMAIL`, DNS records, HTTPS certificate path, and any Cloudflare SaaS/tunnel credentials in use.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:12`</sub>
- [ ] Email/invites: Mailgun or selected provider API key, domain, from address, webhook signing key, inbound owner user, inbound webhook URL, and deliverability/DNS records.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:18`</sub>
- [ ] Realtime: `ABLY_API_KEY` or selected realtime provider credentials, plus backend token endpoint access.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:19`</sub>
- [ ] App Shell payment provider: selected provider, sandbox credentials, live credentials, product/price IDs, webhook secret/signature key, checkout success URL, checkout cancel URL, and customer portal URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:20`</sub>
- [ ] Error monitoring and logging: provider DSN/API key, log sink credentials, alert routing, and on-call destination.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:22`</sub>
- [ ] Run deploy preflight against the target host and resolve every missing credential or invalid URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:29`</sub>
- [ ] Create payment products/prices in provider sandbox and map them to the App Shell backend plan/entitlement model.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:33`</sub>
- [ ] Configure email DNS and send a test invite email to a monitored inbox.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:35`</sub>
- [ ] Start checkout from the selected Projects-capable plan through App Shell and confirm the provider creates a sandbox checkout/session.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:52`</sub>
- [ ] Confirm App Shell webhook receipt updates organization or workspace subscription state without manual DB edits.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:54`</sub>
- [ ] Confirm invoice/payment references are persisted and visible through App Shell billing settings or the customer portal.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:56`</sub>
- [ ] Deliver webhook events out of order where the provider supports replay and confirm final subscription state is correct.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:58`</sub>
- [ ] Rotate sandbox webhook secret and confirm old signatures fail and new signatures pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:61`</sub>
- [ ] Confirm live provider products/prices are not sandbox objects.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:109`</sub>
- [ ] Confirm live webhook endpoint is registered separately from sandbox and uses the live secret.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:110`</sub>
- [ ] Confirm production logs redact secrets, card data, provider signatures, auth tokens, and PII where not needed.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:111`</sub>
- [ ] Capture final evidence: deploy SHA, migration SHA/output, launch readiness output, provider webhook test result, first paid checkout result, and rollback rehearsal result.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:114`</sub>
- [ ] Close App Shell ownership rows only when auth, session claims, checkout/billing/webhook, entitlement, onboarding, and Projects backend permission gates are proven.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1273`</sub>
- [ ] Complete the live credential/testing pass on a real staging or production-like environment with URL, Postgres, webhooks, provider test accounts, and cross-tenant users.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1274`</sub>
- [ ] Record every unavailable runtime, credential, or deployed/public lane as `Blocked` or `Open` in the source checklist instead of treating source inspection as closure.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1276`</sub>
- [ ] App Shell owns auth, session, onboarding, checkout, billing, entitlements, and app routing; PM checklists must not create parallel ownership.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1423`</sub>
- [ ] Reconcile the three-way disagreement (PMscrolls snapshot vs. `by-source` mirror vs. live generator) for both the tokenization and component inventories, then repoint this lane at the live generator paths — the owner decision recorded in the `project-management.md` note above, still unresolved.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1447`</sub>
- [ ] Complete a manual execution loop in staging:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:108`</sub>
- [ ] Populate and validate production/staging env values for app URL, backend origin/proxy, auth/session, email, realtime, analytics, error reporting, payment provider keys, webhook secrets, price IDs, success/cancel URLs, and customer portal URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:68`</sub>
- [ ] Implement or verify App Shell checkout for the selected provider: create hosted checkout server-side, use live product/price IDs, set success/cancel URLs, pass `onboardingWorkspace=projects`, and never collect raw card data in Projects.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:71`</sub>
- [ ] Persist billing state in App Shell backend tables/contracts: customer ID, subscription ID, price/plan, status, trial/cancel state, current period, latest invoice/payment references, provider event audit rows, and order metadata.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:73`</sub>
- [ ] Add customer billing self-service through App Shell billing settings or provider portal: update payment method, view invoices, change/cancel plan, retry failed payment, and recover suspended access.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:75`</sub>
- [ ] Add billing analytics and funnel tracking for checkout started/completed, subscription created, invoice paid, invoice payment failed, onboarding completed, and first value actions.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:102`</sub>
- [ ] User selects a Projects plan and completes checkout in provider test mode on staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:162`</sub>
- [ ] Payment webhook updates subscription state and Projects entitlement without manual intervention.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:163`</sub>
- [ ] Billing admin updates payment method, opens customer portal, downloads/views invoice, and cancels or changes plan.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:167`</sub>
- [ ] Payment provider and product model: Stripe subscription, one-time purchase, usage-based billing, or existing provider.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:173`</sub>
- [ ] Whether billing is organization-level only or workspace-level for Projects.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:175`</sub>
- [ ] Whether app-shell billing settings are sufficient or need Projects-specific billing pages.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:176`</sub>
- [ ] Production hosting provider, domain, deploy pipeline, and rollback owner.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:179`</sub>
- [ ] Finish App Shell ownership for login, session bootstrap, onboarding, billing, checkout, and entitlement claims.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:72`</sub>
- [ ] Populate and validate production/staging secrets for auth, backend, database, email, realtime, analytics, error reporting, and payment provider integration.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:203`</sub>
- [ ] Confirm secure cookie, CSRF, CORS, and secret-rotation behavior for the public deployment.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:204`</sub>
- [ ] Add observability for auth failures, billing failures, webhook verification failures, Projects 4xx/5xx spikes, latency, and entitlement drift.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:206`</sub>
- [ ] Define support ownership for billing lookup, webhook replay, account recovery, and tenant-level incident response.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:208`</sub>
- [ ] The user can obtain valid Projects entitlement through the selected billing path.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:213`</sub>
- [ ] Billing self-service, rollback, backup/restore, and operational alerting have named owners.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:218`</sub>
- [ ] Then finish App Shell auth, onboarding, billing, and entitlements.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:223`</sub>
- [ ] Add webhook verification for Slack, Jira, and Figma events. **REOPENED 2026-07-27 — there is nothing to verify against.** Conductor-verified by enumeration: **zero** `@Post` routes matching webhook/inbound/receive anywhere in `services/project-management/project-mangement-service/projects/*.kt`, and **zero** HMAC / `verifySignature` / `X-Hub-Signature` functions. `PROJECTS_COLLABORATION_WEBHOOK_VERIFICATION_POLICIES` (`apps/app-shell-app/contracts/projects/src/collaboration.ts:4994`) is a frozen array of *data* describing what verification would look like (HMAC mode, required headers, replay window) — there is no code path that can ever receive or check a signed payload. The Slack code that does exist (`SlackWebhookVerifier.kt`) belongs to the Chat domain and is not referenced from Projects. Close only after an actual receiving endpoint exists.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md:116`</sub>
- [ ] Add integration audit events for connect, disconnect, token refresh, webhook receive, sync success, sync failure, and manual retry. **REOPENED 2026-07-27 — partially unreachable.** The event *types* are defined in the taxonomy enum, but `webhook receive` can never be emitted because no webhook receiver exists (see the reopened row above), and `sync success`/`sync failure` have no sync worker to emit them (see the Figma sync row below). An audit-event constant that no code path can ever produce is not audit coverage. Close by scoping this row to the verbs that have a real emitter, or after the receiver and sync worker are built. **RE-ASSESSED 2026-07-27 — the V311 audit-action widening does NOT unblock this row, checked rather than assumed.** A wave-5 migration added `disabled`/`archived` to `project_collaboration_audit_events_action_check`. **Zero of the seven verbs this row names are in that added set** — and all seven (`connected`, `disconnected`, `token-refreshed`, `webhook-received`, `sync-succeeded`, `sync-failed`, `manual-retry`) have been constraint members since **V168**. So the constraint was never the blocker. The blocker is unchanged and unchanged in kind: **no emitters**, and two of the seven are structurally unreachable (no inbound webhook receiver exists anywhere; no sync worker exists).
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md:118`</sub>
- [ ] Add webhook or polling sync for file updates, comments, and version changes as supported by the integration strategy. **REOPENED 2026-07-27 — neither branch of the "webhook or polling" disjunction exists.** No webhook receiver (verified above); and no polling worker — `rg -i "poll\|Scheduled\|cron"` over the Projects service returns nothing for Figma sync. What does exist is `FigmaCommentsClient.kt`, which is real `java.net.http` code but **outbound-only and explicitly gated by its own header comment**: "no secret store bean is wired into this service yet, so `resolveFigmaToken` always yields null and every call returns a structured not-live ('gated') result." It posts and lists comments; it does not sync. That candour is good practice and is not the problem — the row simply claims a capability that was never built.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md:153`</sub>
- [ ] Enforce permissions for upload, download/open, delete, and cross-workspace access. Current implementation gates PM attachment create/update/delete with Projects write access, gates download/list through Projects read access, stores uploaded objects through private asset intents, and preserves existing `project_management_attachments` RLS. Current source proof covers attachment route gates through `ProjectsEntityWriteControllerTest` (create/update/delete require write access; list/download require read access) and role/billing behavior through `ProjectsAccessPolicyTest` (read-only, unpaid/free, suspended, editor, manager, owner, platform admin). Two-workspace negative proof and live object-ownership proof remain open.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md:230`</sub>
- [ ] Replace the dead Kotlin path `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects` → `services/project-management/project-mangement-service/projects` in the 14 referencing test files under `apps/project-management-app/src/app/` (tenant-isolation, collaboration-phase2-foundation, backend-audit, observability-redaction, fixture-policy, approvals-foundation, approval-workflow-verification, activity-log-inbox-coverage, realtime-tenant-scope, canvas-foundation, integration-credential-storage, integration-webhook-delivery-policy, figma-integration-policy, feature-tenant-isolation). Proof: `bun run --cwd apps/project-management-app/src/app test` passes.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md:36`</sub>
- [ ] Cluster 3: keyboard operability for board/list/table (Biome `lint:apps:a11y` does NOT cover keyboard/focus/contrast — manual pass required).
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md:79`</sub>
- [ ] Append a grouped handoff section to `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`: GitHub App/PAT, Figma, email-in provider, realtime, integration webhooks, staging DB creds — each with exact env var name, consumption site, and the verification command to run once supplied.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md:90`</sub>
- [ ] Additive features respect App Shell ownership for auth, onboarding, billing, entitlements, and cross-app navigation.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P2_INTERESTING_TO_HAVE_CHECKLIST.md:36`</sub>
- [ ] Add save-draft, duplicate, publish, disable, archive, restore version, and delete actions. **6 of 7 DONE 2026-07-27; the row stays open on `delete`, which was DELIBERATELY REFUSED — read this before building it.** Done: save-draft, duplicate (`WorkflowBuilderPage.tsx:536-569` + `WorkflowList.tsx:122-133`), publish (see the Phase 3 row — it was broken and is now fixed), disable, archive, restore version (`WorkflowBuilderPage.tsx:504-534` + new `WorkflowVersionHistory.tsx`). **Why `delete` was refused rather than built:** `V132:107-110,151-154,194-197` declare `ON DELETE CASCADE` from `project_workflow_versions`, `project_workflow_runs`, and `project_workflow_run_steps` onto the definition — so a `DELETE FROM project_workflow_definitions` erases every published version snapshot **and** every `manual-test` run, i.e. runs that actually mutated real tasks. That is audit destruction, not a missing button. Soft delete already exists as archive, and the agent correctly declined to relabel Archive as "Delete" — a misleading rename is worse than an absent feature. **Spec for whoever builds it:** permit a hard delete only when `COUNT(project_workflow_versions)=0 AND COUNT(project_workflow_runs WHERE trigger_source <> 'dry-run')=0`, else return 409 "archive instead". **Duplicate's reset semantics are structural, not defensive:** `PostgresProjectWorkflowRepository.kt:143,161,162,164-165` mint a fresh UUID and force `status=draft`, `version=1`, current-session owner; identity, publish metadata, and run history are not fields of `CreateProjectWorkflowDraftInput` at all, so copying them is *unrepresentable* rather than merely avoided.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:46`</sub>
- [ ] Decide the execution boundary: synchronous API dry-run, queued run, Temporal workflow, or existing workflow outbox path. **ADR WRITTEN 2026-07-27, STATUS `Proposed` — row stays open BY DESIGN, because the row says "decide" and an owner has not.** `.agents/Scrolls/architecture/adrs/adr-2026-07-27-project-workflow-execution-boundary.md` (356 lines). **Recommendation: backend scheduled scanner on `ScheduledJobExecutionPath.BACKEND_SCHEDULED_MAINTENANCE`**, calling *through* `ProjectWorkflowTestRunCoordinator`, scoped to time-shaped triggers only. **The deciding argument is trigger-source granularity, not tenancy:** seven of the ten trigger types are event-shaped and have no source at task granularity — PM emits one coarse `projects.state.updated` whose metadata is collection *counts* (`ProjectsStateService.kt:838-847,850-868`). Temporal and the outbox are both *routers over an event*, so choosing either stacks infrastructure on a gap instead of closing it. The scanner is the only candidate needing no new event source, and PM **already owns a job on that lane** (`PROJECTS_RECURRING_TASKS_GENERATE`, `ScheduledJobRegistry.kt:210-225`). **Rejected:** Temporal (`TEMPORAL_ENABLED:false` by default, no Projects task queue, zero `projects.*` routes in the registry — and a PM run has no long-running step to suspend); the outbox (presupposes the per-task event that does not exist, and its dedupe key `domain:pack:workflowId:action` has **no task-id slot**, so two tasks matching one workflow in one tick would collide); a bespoke PM queue table (duplicates the registry lane wholesale). **Tenancy is NOT the discriminator** — the `@RequestScope` `TenantContextHolder` exposure is real but identical across queued/Temporal/outbox, and is not currently live (`TenantAwareDataSource` is `@Requires(defaultValue="false")` and the `DB_USER` cutover has not happened). **Two gates before ANY of rows 109/110/111/112/174 can be dispatched:** (1) owner acceptance; (2) a **prerequisite refactor, not a follow-up** — narrow `findDefinition`/`reserveRun` from `AuthenticatedSession` to `ProjectsScope` + actor id, because `AuthenticatedSession` is freely constructible and carries `role`/`planTier`/`accessStatus`, so a synthetic one would **invent entitlement claims nothing re-checks**. **Also corrected by this work:** the three time-shaped triggers are not equally cheap — `task.due_approaching`/`task.due_missed` need nothing new, but `schedule.cron` requires a literal cron expression and **no cron parser exists** in this repo (PM's recurrence engine is cadence+interval, not cron). Sequence the two due-date triggers first. And the retry design (one retry/op, run-wide budget 8, zero backoff) was tuned to the synchronous-HTTP constraint — under a scanner it stays *safe* but is no longer *justified*; revisit rather than inherit silently.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:108`</sub>
- [ ] Add idempotency keys for trigger events and manual test runs. **HALF CLOSED 2026-07-27 — recorded rather than split, so the count is not gamed.** **Manual test runs: DONE and proven.** Client mints a stable key into a `useRef` (`WorkflowBuilderPage.tsx:98`) so a double-click or retry reuses it; server does reserve-before-execute with an `AlreadyExists` short-circuit (`ProjectWorkflowTestRunCoordinator.kt:57-68,100-120`), backed by the partial unique index at `V132:165-167` and covered by coordinator tests including "same idempotency key twice executes once." **Trigger events: VACUOUS, not merely undone.** There is no automatic trigger path to key — all ten trigger types are catalogued but none is wired to an event source, and `ProjectWorkflowExecutionSelector` never inspects trigger nodes at all. This half is blocked on row 108 (the execution boundary), which has **no ADR** — the queued/Temporal/outbox choice is recorded only as "deferred to Slice 5" comments across five source files. Close the row when automatic triggers exist and carry their own idempotency; do not close it on the manual half alone.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:110`</sub>
- [ ] Add audit events for workflow publish, disable, manual run, automatic run, and failed run. **PARTIAL 2026-07-27 — recorded, NOT flipped, so the count is not gamed** (same treatment as the idempotency row above). **publish** and **disable** now emit real `project_collaboration_audit_events` rows (`PostgresProjectWorkflowRepository.publish` + `updateStatus`, actions from the new `ProjectWorkflowAuditActions`), unblocked by forward-only `V311__widen_project_collaboration_audit_actions.sql`. **archive** is emitted too, beyond the row's wording. **The constraint gap and the missing emitter were the same defect:** `ProjectWorkflowStatus.wire` for DISABLED/ARCHIVED is exactly `'disabled'`/`'archived'`, and V168's CHECK had `'published'` but neither — so `updateStatus` could *never* have written an audit row; the insert would have violated the constraint. Widening adds exactly two members and drops none (asserted by parsing both member lists, not by eyeball). **A real bug fixed in passing:** `updateStatus` was **not transactional** — a bare `dataSource.connection.use` — so a failed audit write would have left the status flipped and unaudited. Now wrapped like `publish`. **Still open, and why:** *manual run* and *failed run* are covered by `project_workflow_runs` rows rather than audit-event rows (if the row demands audit rows for those too, they are unbuilt); *automatic run* is **vacuous** — no trigger path exists to audit, blocked on row 108's undecided execution boundary, still with no ADR. **Second gap recorded so it is not rediscovered:** audit rows are **org+workspace-scoped only** — `project_collaboration_audit_events` declares both NOT NULL with FKs, while workflow definitions carry the Projects triple where both may be null, so **personal-scope workflows are unaudited**. That is a specified skip with its own test (`a personal-scope workflow disables without an audit row and still commits`), not a latent throw. Closing it needs either nullable tenant columns on the shared audit table (touching V259 RLS, V262 FKs, and every collaboration feature) or a workflow-owned audit table. Generator fixed rather than output hand-edited, with fail-loud proven: renaming the constraint upstream makes the regen exit 1 rather than silently shipping a stale CHECK. Both mirror roots byte-identical. **183 tests, 0 failures.**
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:115`</sub>
- [ ] Phase 4: add dry-run and manual test-run execution against live `postgres-projects` data.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:173`</sub>
- [ ] `apps/app-shell-app/src/sandbox/src/pages/operations/sales/ConversationsPage.tsx` — **DECLINED — domain mismatch.** This file (and chat-app's near-identical (differs only on the line-1 `Layout` import specifier; verified 2026-07-27 by `diff` — lines 2-12 match) `chat_pages/ConversationsPage.tsx`) both wrap the same shared `Conversations` component from `apps/app-shell-app/platform/workspace-ui/src/Conversations.tsx`. Read that component: it is an omni-channel **omni-channel communications analytics** dashboard (Internal Chat/email/SMS/WhatsApp/Instagram/X response-time and channel-mix KPIs). Re-verified 2026-07-27: the domain mismatch holds decisively — the shared component's channels (`Conversations.tsx:52-58`) and KPIs (`:39-48`: avg response time, satisfaction score, resolved today, plus a pod leaderboard carrying `conversionRate`) are disjoint from the PM model, where `ProjectConversationChannel` is `"task" \| "review" \| "coordination" \| "updates"` (`project-context.ts:47-51`) and conversations are `projectId`-scoped (`:200-212`). Tenant-wide vs project-scoped. Earlier wording said "external"; corrected because `Internal Chat` is in fact the largest channel (1243 of 2847) — which does not change the conclusion.
      <sub>`.agents/Scrolls/checklists/backend-hydration-port-project-management-app-2026-07-21.md:23`</sub>

## Needs a deployed or public host (74)

Cannot be proven from local code — needs a real deployment.

- [ ] Confirm App Shell `/login`, session cookie, `/backend/session/check`, and `/backend/profile` are the only production auth/bootstrap path for `/projects/`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:17`</sub>
- [ ] Run Projects migrations on clean staging and representative existing staging databases.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:61`</sub>
- [ ] Deploy App Shell and Projects through the server-capable Next runtime; do not ship Projects as static export.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:72`</sub>
- [ ] Configure Postgres backups, point-in-time restore, migration operator access, webhook replay access, and rollback ownership.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:77`</sub>
- [ ] `bun run check:projects-launch-readiness -- --base-url https://staging.example.com --smoke-running --e2e`
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:89`</sub>
- [ ] New visitor reaches the production URL over HTTPS.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:98`</sub>
- [ ] Rollback rehearsal proves app rollback, backend rollback, DB restore/forward-fix, and webhook replay recovery.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md:112`</sub>
- [ ] Projects production flags: leave `NEXT_PUBLIC_PROJECTS_USE_LAB_SEED_DATA` unset or false, leave `NEXT_PUBLIC_PROJECTS_ALLOW_OFFLINE_FALLBACK` unset or false, and set `NODE_ENV=production` through the production build/runtime path.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:14`</sub>
- [ ] Database: production/staging Postgres host, port, database, user, password, SSL mode/params, backup credentials, restore access, and migration operator access.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:16`</sub>
- [ ] Populate private deploy config from `apps/app-shell-next/platform-ops/scripts/deploy/deploy.local.example.sh`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:27`</sub>
- [ ] Confirm `apps/app-shell-next/platform-ops/scripts/deploy/systemd/wa-aas-frontend.env.example` and `wa-aas-backend.env.example` map to deployed `/etc/wa-aas/*.env` values.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:28`</sub>
- [ ] Verify `project_management` schema objects exist in staging and the stale `public` enum path is not used.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:31`</sub>
- [ ] Visit the public staging URL over HTTPS and confirm `/projects/` redirects/authenticates correctly.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:40`</sub>
- [ ] New user signs up from the production/staging URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:65`</sub>
- [ ] Repeat the staging smoke against the production URL with live payment credentials.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:108`</sub>
- [ ] Confirm backup, restore, rollback, and webhook replay owners are assigned.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md:112`</sub>
- [ ] Close production launch rows for public origin, tenant-safe `postgres-projects` data, realtime auth, supportable ops, rollback, and browser proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md:1275`</sub>
- [ ] Confirm the backend routes listed in `services/project-management/projects-backend/README.md` are live in staging.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:128`</sub>
- [ ] Confirm `GET /backend/projects` and `GET /backend/projects/tasks` return `source="postgres-projects"` for saved production-like scopes.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:129`</sub>
- [ ] Confirm lazy backfill from `projects_state` to native rows works in staging for at least one existing workspace.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:139`</sub>
- [ ] Confirm `apps/project-management/.env.example`, `env/production/.env.example`, and private deploy config agree on backend origin, public app host, database, and realtime variables.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:154`</sub>
- [ ] Confirm production database credentials are only in private env/config and are not committed.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:156`</sub>
- [ ] Confirm the production database can restore the latest Projects state/entity snapshot in a non-production target.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:159`</sub>
- [ ] Deploy to staging with the same frontend and backend artifacts intended for production.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:227`</sub>
- [ ] Run the launch gate against staging:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:228`</sub>
- [ ] Run the live backend browser smoke if staging uses an existing server:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:237`</sub>
- [ ] Probe these backend paths from staging with an authenticated production-like session:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:246`</sub>
- [ ] Confirm staging smoke does not report fallback sources.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:252`</sub>
- [ ] Run deploy preflight:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:258`</sub>
- [ ] Dry-run the selected production deploy:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:264`</sub>
- [ ] Deploy Projects frontend and backend runtime when both changed:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:270`</sub>
- [ ] For frontend-only Projects changes, deploy only the app frontend after confirming no backend contract change:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:276`</sub>
- [ ] Validate server services after deploy:
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:282`</sub>
- [ ] Create and update one production canary task, then archive or clean it up through the normal UI/API path.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:291`</sub>
- [ ] App checks, service smokes, backend build, browser smoke, and staging launch readiness pass.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:311`</sub>
- [ ] Production-like staging returns `source="postgres-projects"` for project and task reads.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:313`</sub>
- [ ] No primary production route depends on seeded, offline, sandbox, or not-yet-implemented data.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:314`</sub>
- [ ] Backups, rollback steps, deploy pins, and support triage links are ready.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md:316`</sub>
- [ ] Decide the production URL and route ownership: public app URL, shell entry URL, `/projects/` canonical route, and redirects from marketing/signup/payment success.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:64`</sub>
- [ ] Configure production deployment for a server-capable Next.js target. Next supports Node.js server and Docker deployments for full feature support; do not treat this app as a static export. Credentialed host setup is tracked in `CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:65`</sub>
- [ ] Confirm `backendProxyMode: "remote-only"` has a production backend origin and that `/backend/profile`, `/backend/session/check`, `/backend/projects`, `/backend/projects/tasks`, `/backend/projects/state`, and `/backend/team/overview` resolve from the public URL.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:69`</sub>
- [ ] Run migrations on staging from a clean database and from a representative existing database. Verify all Projects tables, indexes, constraints, and generated state payloads.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:77`</sub>
- [ ] Confirm production responses never use `offline-mock`, `lab-seed`, or `not-yet-implemented` for launch routes.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:79`</sub>
- [ ] Complete a rollback rehearsal using `apps/project-management/PM_ROLLBACK_RUNBOOK.md`, including app rollback, backend rollback, and database restore or forward-fix.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:80`</sub>
- [ ] Add production-safe seed policy: no lab seed, legacy sandbox bridge, or localStorage-only workspace data in production except explicit degraded error state.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:90`</sub>
- [ ] Configure realtime production auth for Projects channels. Verify channel naming by workspace or organization and reject cross-workspace subscriptions.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:91`</sub>
- [ ] Production readiness probe passes against staging with live backend and E2E enabled.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:169`</sub>
- [ ] Canonical production migration source for Projects native schema.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md:177`</sub>
- [ ] Do not use generated token names from `design_system/base/tokens/generated` directly in production app CSS.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/project-management.md:35`</sub>
- [ ] Disable production use of lab seed data, offline mock data, and local-only fallback paths except for explicit degraded error handling.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:92`</sub>
- [ ] Run the canonical Drizzle migration path from `apps/project-management-app/src/app/drizzle` on a clean staging database.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:99`</sub>
- [ ] Run the same migration path on a representative existing staging database and capture the result.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:100`</sub>
- [ ] Rehearse rollback using ROLLBACK_RUNBOOK.md (`../runbooks/ROLLBACK_RUNBOOK.md`) with app, backend, and database recovery steps.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:105`</sub>
- [ ] Remove demo copy, placeholder CTAs, mock-only badges, broken links, and visible transition labels from production routes.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:116`</sub>
- [ ] Reduce drift between active app code and legacy/prototype sources before more production work lands.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:123`</sub>
- [ ] Keep generated, test, and production source boundaries explicit so future audits stay trustworthy.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:125`</sub>
- [ ] Capture staging evidence for launch-readiness, migration output, webhook handling, and rollback rehearsal.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:155`</sub>
- [ ] Legacy pages are explicitly excluded from production evidence by `apps/project-management/projects_pages/README.md`. **REOPENED 2026-07-27 — the cited path DOES NOT EXIST, and the tree moved the opposite way from the claim.** `git ls-files` shows it at `apps/project-management-app/projects_pages/` — i.e. **inside the active app**, not in a separate legacy tree, so "explicitly excluded from production evidence by a README at that path" is false twice over: wrong location, and the exclusion document is not where the row says it is. Additionally all 20 files currently show as deleted-but-unstaged (` D`) from a concurrent session, so **the present disk state is not durable evidence either** — re-check after the tree settles. To close: state where the legacy pages actually live, and point at a real exclusion document.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:168`</sub>
- [ ] Then remove production fallback paths and prove live data.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:224`</sub>
- [ ] Then run migration, tenant isolation, and rollback rehearsals.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:225`</sub>
- [ ] Only then promote from staging to production.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md:228`</sub>
- [ ] Run staging migration verification on a clean database.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md:126`</sub>
- [ ] Run staging migration verification on a representative existing database.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md:127`</sub>
- [ ] Rehearse rollback with `apps/project-management/PM_ROLLBACK_RUNBOOK.md`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md:128`</sub>
- [ ] Permission, tenant isolation, realtime, deploy, backup, and rollback proof is captured.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md:139`</sub>
- [ ] Rollback rehearsal per `apps/project-management-app/PM_ROLLBACK_RUNBOOK.md`; record evidence here and in the finish-working checklist.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md:66`</sub>
- [ ] Document the workaround in `apps/project-management-app/README.md`: dev iteration at :3003 direct; shell-integration testing against a production build (`build` + start, no HMR), which loads through the proxy fine. Root cause: `apps/app-shell-app/src/app/proxy.ts` is fetch-based and cannot forward WebSocket upgrades, so `/_next/webpack-hmr` never connects via :3000 and dev sticks at the `loading.tsx` boundary.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md:70`</sub>
- [ ] Degraded backend states need production-quality UI. Error content should render as a coherent card/panel, explain what is unavailable, and offer clear next actions.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md:20`</sub>
- [ ] Production-facing copy must not expose transition language such as "not in the live product slice yet" unless the route is explicitly non-launch and hidden.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md:21`</sub>
- [ ] Define import/export needs for workflow templates. **LEFT OPEN DELIBERATELY 2026-07-27 — read the note before redoing this.** Import/export **is built and validated**, but for workflow *definitions*, not "templates": templates are read-only code-defined built-ins, so there is nothing to export *from* them. `exportProjectWorkflow` / `serializeProjectWorkflowExport` / `parseProjectWorkflowImport` (`task-workflows.ts:1048,1120`); the parser rebuilds every node/edge field-by-field (unknown keys dropped) and refuses structural issues. Gated at two layers — `parseProjectWorkflowImport` client-side and `requireStructurallySoundGraph` server-side. **The material finding, now closed:** `POST /backend/projects/workflows` and `PUT /{id}` had *always* accepted a caller-supplied graph and written it straight to jsonb with only `publish` validating — so create-draft was already an unvalidated import path. `ProjectWorkflowService.kt` now rejects `unknown-node`/`duplicate-node-id`/`dangling-edge` before persistence (structural only, so unfinished drafts still save; publish stays the full gate). **Flip this row only if the conductor accepts definition-level scope**; read literally as "templates", it is not done.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:33`</sub>
- [ ] Add migration and rollback scripts for all new workflow tables.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:103`</sub>
- [ ] Add live E2E covering a published workflow that updates a task and survives refresh. **SPEC AUTHORED 2026-07-27, GENUINELY BLOCKED — needs a deployed origin, real credentials, and live `postgres-projects`.** Added to `scripts/e2e/project-management-smoke.spec.ts` inside the existing "project management live backend staging smoke" describe block, so the runner's `testMatch: ["project-management-smoke.spec.ts"]` **does** pick it up (this lane has a history of specs invisible to the runner — this one is not). `requestJson`'s method union widened to include `"POST"` (conductor-verified at `:1794`). **Gate direction checked and correct:** `test.skip(USE_PROJECTS_BACKEND_MOCKS, ...)` — skips when mocks are ON, runs only live, which is the opposite of the collaboration specs' `test.skip(!USE_PROJECTS_BACKEND_MOCKS, ...)`. Never executed, so the first live run may surface locator or API-shape mismatches. Command: `PROJECTS_E2E_USE_MOCKS=0 PROJECTS_E2E_BASE_URL=<origin> PROJECTS_E2E_STORAGE_STATE=<auth-state.json> bunx playwright test --config=scripts/testing/playwright.projects.config.ts -g "publishes a workflow, test-runs it against a live task"`.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:150`</sub>
- [ ] Authenticate through App Shell or a production-like session.
      <sub>`.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md:155`</sub>
- [ ] Production canary: create→update→archive one task through the normal UI/API path.
      <sub>`.agents/Scrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK_CHECKLIST_2026-07-23.md:69`</sub>

## Checklists scanned (42)

- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/APP_SHELL_PRODUCTION_FEATURE_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/BENJI_ALL_PROJECTS_VISIBILITY_CHECKLIST_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/CREDENTIAL_AND_TESTING_PASS_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/KEYSTROKE_LOCK_PROJECT_LINKAGE_CHECKLIST_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/KEYSTROKE_LOCK_WORKSPACE_TRANSFER_CHECKLIST_2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/pm-builders-workflows-checklist-2026-07-10.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM.final.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_DS_GAP_CLOSURE_2026-07-11.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PM_PRODUCTION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PRODUCTION_LAUNCH_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/project-management.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_CLIENT_REPORTING_AUTOMATION_CHECKLIST_2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_CLIENT_WEEKLY_REPORTING_FIELDS_AUDIT_2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECTS_COMPLETION_BEST_PRACTICES_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_ADMIN_DESIGN_SYSTEM_DUPLICATION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_AIRTABLE_AOP_SNAPSHOT_CHECKLIST_2026-07-27.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_CODEBASE_TASK_COLLABORATION_DATABASE_CHECKLIST_2026-07-22.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_CODEBASE_TASK_TRACKER_CHECKLIST_2026-07-22.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_DASHBOARD_REDESIGN_EXECUTION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_DATA_MAP_FIELD_COVERAGE_CHECKLIST_2026-07-30.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FEATURE_COMPLETION_CHECKLIST_2026-06-18.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_FINISH_WORKING_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_STABILIZATION_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_MARKET_PARITY_GAPS_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_ROUTING_HARDENING_CHECKLIST_2026-07-16.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_SCROLLS_BACKEND_SYNC_CHECKLIST_2026-07-20.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_SPACING_FIT_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P0_NEED_TO_HAVE_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P1_NICE_TO_HAVE_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_UI_UX_P2_INTERESTING_TO_HAVE_CHECKLIST.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_WORKLOAD_COMPLETION_CHECKLIST_2026-07-17.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_SCROLLS_MARKDOWN_SECTIONS_CHECKLIST_2026-07-30.md`
- `.agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_TASK_WORKFLOW_BUILDER_CHECKLIST.md`
- `.agents/Scrolls/checklists/APPS_PROJECT_MANAGEMENT_APP_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/backend-hydration-port-project-management-app-2026-07-21.md`
- `.agents/Scrolls/checklists/project-management-kotlin-generation-checklist-2026-07-22.md`
- `.agents/Scrolls/checklists/PROJECT_MANAGEMENT_30_DAY_TOOLTIP_ONBOARDING_STRATEGY_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PROJECT_MANAGEMENT_LAUNCH_RUNBOOK_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PROJECT_MANAGEMENT_ROUTING_REVIEW_2026_07_16_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/PROJECT_MANAGEMENT_SEVERITY_REVIEW_2026_06_15_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/SERVICE_PROJECT_MANAGEMENT.final.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
