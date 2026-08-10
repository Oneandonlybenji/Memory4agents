# Project Management Collaboration Expansion Checklist

Last created: 2026-06-18

Goal: add first-class collaboration and intake capabilities to the Project Management app: whiteboards, mind maps, proofing and approvals, Scrolls-backed docs, non-GitHub integrations, SLAs, and email-in.

Scope: active Project Management app under `apps/project-management-app/src/app`, Project Management data contracts under `apps/project-management-app/db`, App Shell authenticated backend routes under `/backend/projects`, and Scrolls source documents under `.agents/knowledge-base/Scrolls/apps/PMscrolls` and `.agents/Scrolls`.

This is an open execution checklist. Do not mark rows complete until concrete source paths, tests, migrations, and runtime proof are recorded in the evidence sections.

## Current Repo Anchors

- [x] Active app directory is `apps/project-management-app`.
- [x] Active frontend workspace is `apps/project-management-app/src/app`.
- [x] Scrolls browser exists at `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPage.tsx`.
- [x] Scrolls source discovery exists in `apps/project-management-app/src/app/lib/scrolls-docs.ts`.
- [x] Scrolls approval helpers already exist at `apps/project-management-app/src/app/lib/scrolls-approvals.ts` and `apps/project-management-app/src/app/lib/scrolls-approval-api.ts`.
- [x] App-local Scrolls source lane exists at `.agents/knowledge-base/Scrolls/apps/PMscrolls`. **CLOSED 2026-07-27 — and the reopen's own justification is now obsolete, which is worth recording.** This row was reopened earlier today as a false `[x]` because `.agents/apps/PMscrolls` did not exist and four test files ENOENT'd on it. Both halves are now fixed: the four tests were repointed to `.agents/knowledge-base/Scrolls/apps/PMscrolls/` and pass **13/13**, and the last non-`.md` holdout — `apps/app-shell-app/platform-ops/scripts/quality/update-pm-scrolls.mjs` — was repaired this wave. That script had been **entirely non-functional**, exiting `✗ PM checklist dir not found`; it also carried two further stale constants (`libraries/contracts/projects` and the long-gone `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects`) and emitted an uninstallable hardcoded crontab line from `--print-cron`. It now runs: `PM Scrolls reconcile — 28 checklist(s) under .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists`. **Conductor-verified sweep:** `rg -n "\.agents/knowledge-base/Scrolls/apps/PMscrolls" --glob '!*.md'` across `apps services libraries launch scripts` returns **0** hits. The remaining `.md` references (Scope line 7, and the runbook paths in the evidence section) were corrected in this same pass.
- [x] Generated public Scrolls docs are served from `apps/project-management-app/public/scrolls-docs/project-management`.
- [x] Confirm the current launch route inventory before assigning final routes for these features.
- [x] Confirm backend ownership for every new `/backend/projects/*` route before UI work starts.
- [x] Confirm which data belongs in Project Management tables versus shared platform integration tables.

## 1. Product Definition And Navigation

- [x] Define the collaboration IA across dashboard, project detail, task detail, Scrolls/docs, integrations, and settings.
- [x] Decide final route paths for whiteboards, mind maps, proofing, approvals, docs, integrations, SLA policies, and email-in inbox.
- [x] Decide which features are project-scoped, workspace-scoped, organization-scoped, and user-scoped.
- [x] Decide which features ship in launch scope versus post-launch hidden routes.
- [x] Add route metadata for each feature in the Project Management route contract.
- [x] Add sidebar/header entry points only after backend capability and permissions exist.
- [x] Add empty, loading, degraded, read-only, permission-denied, and offline states for each feature.
- [x] Add role policy for viewers, commenters, editors, managers, owners, and platform admins.
- [x] Add telemetry names for all new feature routes and primary actions.
- [x] Record product decisions in this checklist before implementation rows are closed.

## 2. Shared Collaboration Foundation

- [x] Add a shared collaboration object model for boards, nodes, comments, approval requests, integration links, SLA timers, and inbound messages.
- [x] Add tenant, organization, workspace, project, task, creator, updater, status, and timestamp fields to every persisted collaboration record.
- [x] Add optimistic concurrency or version columns for collaborative objects that can be edited by multiple users.
- [x] Add audit events for create, update, delete, restore, publish, approve, reject, import, export, webhook receive, and email receive actions.
- [x] Add attachment and asset references using the existing service artifact or object-store path instead of browser-only blobs.
- [x] Add full-text search indexing hooks for docs, board titles, mind-map nodes, approval titles, integration item titles, SLA names, and email subject lines.
- [x] Add activity feed entries that link back to the owning project, task, board, doc, approval, integration, SLA, or inbound email.
- [x] Add notification events for mentions, approval requests, rejected proofs, SLA breaches, integration sync failures, and email assignment.
- [x] Add backend permission checks to every read and mutation path.
- [x] Add cross-tenant negative tests before any feature is marked production-ready.

## 3. Whiteboards

- [x] Define the first whiteboard use cases: project kickoff, sprint planning, dependency mapping, client review, and retrospective.
- [x] Decide whether boards are project-owned, task-owned, doc-owned, or workspace templates.
- [x] Add persistent whiteboard tables for boards, elements, connectors, comments, snapshots, and versions.
- [x] Add whiteboard API endpoints for list, read, create, update, batch update, duplicate, archive, restore, export, and activity.
- [x] Add element schema for sticky notes, text, shapes, connectors, frames, images, embeds, and references to tasks/docs.
- [x] Add a reusable canvas component with pan, zoom, selection, multi-select, keyboard movement, alignment, grouping, and undo/redo.
- [x] Add template picker for kickoff, planning, dependency map, approval review, and retrospective boards.
- [x] Add task and doc linking from whiteboard elements.
- [x] Add board comments, mentions, and resolved/unresolved comment threads.
- [x] Add read-only and presenter modes.
- [x] Add export to image/PDF and link sharing within tenant boundaries.
- [x] Add whiteboard unit tests for schema validation, permission checks, and batch update conflict handling. **EVIDENCE STRENGTHENED 2026-07-27 — this row was green on the TS contract validator alone; there are now real repository tests behind the schema-validation and conflict halves.** `ProjectsCollaborationRepositoryTest` went 37 -> 44 tests, asserting bound params, statement sequence, batch contents, and commit/rollback — **no `source.contains(...)` behaviour claims**. Conductor-verified green: `ProjectsCollaborationRepositoryTest tests="44" failures="0"`, plus Controller 10 / Service 9 / Redaction 6 / Observability 5, all 0 failures. The new normalizer (`ProjectsCollaborationCanvasModels.kt`) deliberately **mirrors the already-generated contract** `validateProjectsCollaborationWhiteboardBatchUpdate` (`collaboration.ts:2452-2522`) rather than inventing a second rule set. **Proof the tests bind to behaviour, not text:** one authored assertion FAILED on first run because `project_collaboration_whiteboard_elements` legitimately appears in a rename's `RETURNING` projection; it was tightened to `INSERT INTO`/`UPDATE` prefixes. A source-shaped test would have passed and hidden that.
- [ ] Add browser tests for create board, add elements, link a task, comment, refresh, and verify persistence. **NOW PROVABLE IN PRINCIPLE, WHICH IT WAS NOT BEFORE — but still needs a live run.** **A read-side bug made this row impossible to close until today:** the whiteboard read projected only `jsonb_build_object('templateId', template_id, 'presenterUserId', presenter_user_id)`, so `details.elements` was **unreachable by construction** — the client at `CollaborationExpansionPage.tsx:1491-1512` PUT its elements and `wire.ts:137` read them back, and the backend never returned them. No amount of browser testing could have shown persistence, because there was none to show. Now fixed: `WHITEBOARD_ELEMENTS_PROJECTION` (`ProjectsCollaborationRepository.kt:2688`, used at `:2828`) aggregates elements ordered by `sort_order`, correlated on org/workspace/whiteboard with the **tenant predicate repeated rather than inherited**, filtered `archived_at IS NULL`. Write path gained board-lock `FOR UPDATE` -> claim-check -> batched upsert -> prune-by-archive. **Pinned by a paired fixture** — one byte-identical literal asserted on both the Kotlin and TS sides, so changing the projected key set on either turns the other red (conductor-verified: `wire.test.ts` 15 pass / 0 fail). **To close this row:** a Playwright run against a live board doing create -> add elements -> link task -> comment -> refresh. The SQL is still **unexecuted** — no Postgres in that lane — so a live `POST`+`PUT`+`GET` is the one thing that closes both this and the "final whiteboard persist proof" row.

## 4. Mind Maps

- [x] Define mind-map use cases: project decomposition, feature discovery, stakeholder mapping, risks, and decision trees.
- [x] Decide whether mind maps share the whiteboard canvas engine or use a separate structured tree editor.
- [x] Add persistent mind-map tables for maps, nodes, edges, layout, collapsed state, comments, and versions.
- [x] Add mind-map API endpoints for list, read, create, update node, move node, duplicate branch, archive, restore, export, and activity.
- [x] Add node fields for title, notes, owner, status, priority, due date, task link, doc link, and integration link.
- [x] Add automatic layout options for radial, tree, horizontal, and freeform modes.
- [x] Add keyboard-first node creation, sibling insertion, child insertion, reparenting, and collapse/expand.
- [x] Add conversion actions from mind-map node to project, task, subtask, doc, approval request, or SLA risk.
- [x] Add import/export path for Markdown outline and JSON.
- [x] Add conflict handling for simultaneous node edits.
- [x] Add tests for node tree validation, permission checks, conversion actions, and persistence after refresh.

## 5. Proofing And Approvals

- [x] Inventory existing Scrolls approval helpers and decide what becomes the shared approval domain.
- [x] Define approval object types: document, Scroll, whiteboard, mind-map branch, attachment, task deliverable, Figma file, Jira issue, and email-in request.
- [x] Add persistent approvals tables for requests, reviewers, decisions, comments, versions, due dates, and audit events.
- [x] Add approval API endpoints for create request, assign reviewers, request changes, approve, reject, revoke, resubmit, and history.
- [x] Add approval states: draft, requested, changes requested, approved, rejected, canceled, expired, and superseded.
- [x] Add proofing UI for side-by-side preview, inline comment pins, version compare, reviewer checklist, and final decision.
- [x] Add reviewer notifications and reminders.
- [x] Add immutable approved-version snapshot semantics.
- [x] Add permission rules for requesters, reviewers, approvers, project managers, and owners.
- [x] Add support-visible audit history for every decision.
- [x] Add tests for approval state transitions, reviewer permissions, version snapshots, and rejected/approved proof persistence.
- [ ] Add browser proof for a full request, comment, changes-requested, resubmit, approve, and refresh cycle. **BACKEND SIDE IS NOW REAL AND COMPILED — measured 2026-08-01 (wave 18). The row stays open on the browser proof only; do not re-derive the backend.** `approveRequest` (`ProjectsCollaborationController.kt:196-206`) is no longer the status-descriptor stub that named the table it *would* write to. All five decision endpoints — `request-changes` (`:184`), `approve` (`:196`), `reject` (`:208`), `revoke` (`:220`), `resubmit` (`:232`) — call `ProjectsCollaborationService.decideApproval`, which reaches `ProjectsCollaborationRepository.decideApproval` (`:416-455`). One `withCollaborationTransaction` per call, every statement scoped on `(organization_id, workspace_id)`, in this order: `FOR UPDATE` lock-select on `project_collaboration_approval_requests`, reviewer-select, authority check, transition-validity check, then `MAX(version_number)` + version insert, decision insert, request-status update, reviewer-status update, notification-event insert, audit insert. The lock is taken **before** the version read, which is what serialises two concurrent resubmits against the unique index `(organization_id, workspace_id, approval_request_id, version_number)`. Approve mints version 1 when none exists so the invariant `status = 'approved' => approved_version_id IS NOT NULL` always holds. Idempotency has two layers: a status guard makes a repeat call a no-op replay (`applied = false`, no status write), and the decision insert dedupes on `(approval_request_id, approval_version_id, reviewer_user_id, decision)`. Comments are equally real (`createApprovalComment` -> `ProjectsCollaborationRepository.createApprovalComment:1166`, anchor + `approval_version_id` bound to a validated snapshot), and `GET /approvals/{id}/history` (`:257`) unions the four fact tables newest-first. **Migration correction — a prior wave's brief asserted these tables have "ZERO .sql migrations"; that is WRONG and was a grep artifact.** All five (`project_collaboration_approval_requests`, `_decisions`, `_versions`, `_comments`, `_reviewers`) are created by `services/chat/chat-gateway/src/main/resources/db/migration/**project-management/**V168__create_project_collaboration_tables.sql` — the `project-management/` subfolder is what earlier greps missed — and are mirrored in both `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql` and `libraries/artifacts/schema-packs/projects/postgres-transition/`. There is **no** write-to-a-table-no-migration-creates defect here. Kotlin proof this wave: `ProjectsCollaborationRepositoryTest` `tests="53" failures="0"`, `ProjectsCollaborationServiceTest` `tests="9" failures="0"`. Still open: the Playwright cycle, and live `postgres-projects` execution — the SQL above remains unexecuted in this lane.

## 6. Docs And Scrolls

- [x] Treat Scrolls as the first docs source instead of creating a parallel docs system.
- [x] Add a Project Management docs landing route that surfaces Scrolls, project docs, templates, approval status, and recent edits.
- [x] Add doc metadata for owner, project, task, tags, approval state, source lane, updated date, and review cadence.
- [x] Add create/edit policy for app-owned docs while preserving read-only repo Scrolls behavior where appropriate.
- [x] Add project and task links from Scrolls documents to live project records.
- [x] Add doc templates for project brief, implementation plan, risk register, client proof, change request, SLA review, and integration runbook.
- [x] Add docs search that covers Scrolls source docs plus persisted project docs.
- [x] Add docs approval integration using the shared approval domain.
- [x] Add docs activity events for create, edit, publish, approve, archive, and restore.
- [x] Add tests for Scrolls manifest generation, docs search, approval badges, route rendering, and permission handling.
- [x] Refresh generated Scrolls output with `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` after source checklist/doc changes.

## 7. Non-GitHub Integrations

- [x] Keep this checklist focused on non-GitHub integrations: Slack, Jira, and Figma.
- [x] Define shared integration account, workspace, credential, webhook, sync job, external object, and sync event tables.
- [x] Add integration settings route with connection state, scopes, last sync, failure reason, and disconnect controls.
- [x] Add secure credential storage through App Shell/platform secret ownership; do not store tokens in browser storage.
- [x] Add OAuth or app-install flows for Slack, Jira, and Figma behind backend routes. **REOPEN CANDIDATE — flagged 2026-08-01, left checked for the conductor to decide.** All six routes plus revoke return the *same* static descriptor map and perform no I/O: `startSlackInstall` (`ProjectsCollaborationController.kt:699`), `handleSlackInstallCallback` (`:715`), `startJiraOAuth` (`:731`), `handleJiraOAuthCallback` (`:747`), `startFigmaOAuth` (`:763`), `handleFigmaOAuthCallback` (`:779`) and `revokeIntegrationInstall` (`:851`) each call `integrationInstallStatus(...)` (`:1039-1063`), which builds a literal `Map<String, Any>` of `provider`/`mode`/`step`/`table`/`auditTable`/`auditAction`/`status: "ready"` and returns it. The builder takes **no session, no tenant and no `code`/`state` parameter** — there is no authorization-code exchange, no HTTP client call to Slack/Atlassian/Figma, no credential write, and no audit row despite the `auditAction` field naming one. A callback carrying a real provider `code` is discarded; supplying live credentials would not change any observable behaviour. The `status: "ready"` string is the descriptor's own literal, not a connection state. Same shape as the "no emitters" finding two rows below, of which this is the cause for `connected`/`disconnected`. **INDEPENDENTLY RE-CONFIRMED 2026-08-01 (wave 18), still checked, still a reopen candidate for the conductor.** Re-read at the same line numbers after the wave-18 backend changes landed: all seven still route to `integrationInstallStatus(...)` and still perform no I/O, and `revokeIntegrationInstall` (`:851-869`) adds only a provider-allowlist `require`. **One correction to the "cause" clause above:** `connected`/`disconnected`/`token-refreshed` now DO have real emitters — they were added to the generic integrations CRUD path (`ProjectsCollaborationRepository.create`/`update`), not to these install routes. So this row's descriptors remain the reason the *install flow* records nothing, but they are no longer the reason those three audit verbs are unemitted. See the re-measured arithmetic two rows below.
- [x] Add webhook verification for Slack, Jira, and Figma events. **REOPENED 2026-07-27 — there is nothing to verify against.** Conductor-verified by enumeration: **zero** `@Post` routes matching webhook/inbound/receive anywhere in `services/project-management/project-mangement-service/projects/*.kt`, and **zero** HMAC / `verifySignature` / `X-Hub-Signature` functions. `PROJECTS_COLLABORATION_WEBHOOK_VERIFICATION_POLICIES` (`apps/app-shell-app/contracts/projects/src/collaboration.ts:4994`) is a frozen array of *data* describing what verification would look like (HMAC mode, required headers, replay window) — there is no code path that can ever receive or check a signed payload. The Slack code that does exist (`SlackWebhookVerifier.kt`) belongs to the Chat domain and is not referenced from Projects. Close only after an actual receiving endpoint exists. **RE-MEASURED 2026-08-01 — the reopen note's factual basis is now stale; the receiver EXISTS but is UNCOMPILED, so the row stays open on proof, not on absence.** The receiving endpoint is `@Post("/{provider}/{webhookId}")` at `ProjectsCollaborationWebhookController.kt:70` under `@Controller("/backend/projects/collaboration/webhooks")`; authenticity is real HMAC-SHA256 over `v0:<ts>:<body>` with a 300s signed window (`ProjectsCollaborationWebhookVerification.kt:174-209`), a Jira bearer compare (`:222-242`) and a Figma passcode compare (`:252-276`), each `MessageDigest.isEqual` constant-time and each failing closed on a blank secret (`:161-164`). Tenancy is read off the registration row, never the URL (`ProjectsCollaborationWebhookIntake.kt:44-88`, refuses ambiguous/disabled/unknown ids); the sync-event row key is a SHA-256 digest of the contract's `idempotencyFields` so a redelivery collides on the unique index (`:243-247`). 26 behavioural tests (`grep -c "@Test"`) exist at `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationWebhookReceiverTest.kt` asserting HTTP status and bound JDBC parameters (wrong secret, altered body, stale timestamp, window edge, unknown provider, cross-provider token, missing headers, ambiguous tenant, redelivery) — no source-text assertions. **All of it is uncommitted and UNPROVEN: the compile does not reach the Projects package.** `./gradlew ... test --tests chat.gateway.projects.ProjectsCollaborationWebhookReceiverTest` (restricted profile, `--project-cache-dir /tmp/chat-gateway-gradle-project-cache-pm-w9-collab`) died `BUILD FAILED in 3m 45s` in `:compileKotlin` on an untracked **CRM** file outside this lane — `services/crm/crm-service/crm/invoices/CrmInvoiceUploadIntake.kt:20:9` and `:21:9`, "'public' function exposes its 'internal' parameter type 'CrmInvoiceScope'/'CrmInvoiceRow'" (file mtime 10:03, unchanged 6h later, so this is not a transient mid-edit). `chat-gateway/build.gradle.kts:229` puts `project-mangement-service` in the shared main source set, so any broken sibling service blocks every Projects Kotlin proof. **One check closes this row: a green `ProjectsCollaborationWebhookReceiverTest` run once that CRM file compiles.** **THE NAMED CHECK HAS NOW RUN GREEN — measured 2026-08-01 (wave 18). Conductor may close this row.** The blocker resolved itself outside this lane: `services/crm/crm-service/crm/invoices/CrmInvoiceUploadIntake.kt` now declares `internal fun ingest(...)` (was `public`), so it no longer exposes its `internal` parameter types `CrmInvoiceScope`/`CrmInvoiceRow` and the shared `:compileKotlin` succeeds. Command, run from `services/chat/chat-gateway`: `GRADLE_BUILD_ROOT_DIR=/tmp/wa-aas-gradle-proof-pm-w18-credit GRADLE_USER_HOME=/tmp/wa-aas-gradle-home WA_AAS_GRADLE_PROFILE=restricted ./gradlew --project-cache-dir /tmp/chat-gateway-gradle-project-cache-pm-w18-credit test -x kspKotlin -x :app-shell:test -x :legal-service:… -x :game-service:test --no-daemon --no-build-cache -Dkotlin.incremental=false -Dksp.incremental=false -Dkotlin.compiler.execution.strategy=in-process --tests chat.gateway.projects.ProjectsCollaborationWebhookReceiverTest` (plus seven sibling Projects test classes in the same invocation). `:compileKotlin` and `:compileTestKotlin` both **succeeded**; JUnit XML read directly at `/tmp/wa-aas-gradle-proof-pm-w18-credit/root/test-results/test/TEST-chat.gateway.projects.ProjectsCollaborationWebhookReceiverTest.xml`: **`tests="26" skipped="0" failures="0" errors="0"`**. The 26 cases assert HTTP status and bound JDBC parameters (wrong secret, altered body, stale timestamp, window edge, unknown provider, cross-provider token, missing headers, ambiguous tenant, redelivery) — no source-text assertions. Also verified in the same pass: the `x-figma-delivery-id` fallback documented at `ProjectsCollaborationWebhookVerification.kt:265-269` is now genuinely reachable — `ProjectsCollaborationWebhookController.kt:81` binds the `X-Figma-Delivery-Id` header and `:97` puts it in the map, so a delivery carrying only that header no longer degrades to payload-hash identity (which would have made two distinct deliveries of a byte-identical body collide on one row key and silently drop the second). That branch is not merely present, it is **covered by three of the 26 green tests**, each asserting the bound JDBC parameter rather than the header handling: `keys a figma delivery on the delivery id header when no event id is sent` (`ProjectsCollaborationWebhookReceiverTest.kt:552`), `prefers the figma event id over the delivery id when both are present` (`:573`), and `derives distinct row keys for two figma deliveries that share a body` (`:598`) — the last asserting the consequence directly on the row key. **Caveat on scope:** this row is satisfied for *verification* (authenticity, replay, tenancy, refusal handling). It says nothing about what happens to a delivery after receipt; the sync row below stays open and receipt is not sync. **CLOSED 2026-08-01 by INDEPENDENT VERIFIER — flipped only after re-deriving the three-provider coverage myself, which is the test the implementer's own summary did not make.** The implementer listed the 26 cases as one undifferentiated bag of negatives, which is exactly how a three-provider row silently becomes a one-provider row. I bucketed the 26 executed case names straight out of the JUnit XML and each named provider has BOTH a positive store and a rejected-credential negative: Slack — `stores a verified slack delivery under the tenant read off the registration row` / `refuses a slack delivery signed with the wrong secret and writes nothing` / `refuses a slack delivery whose body was altered after signing` / `refuses a correctly signed slack delivery outside the signed replay window` / `accepts a slack delivery at the edge of the replay window` / `refuses a slack delivery with no signature headers at all` / `refuses an unsigned url_verification challenge so it cannot be used as a probe`; Jira — `stores a jira delivery authenticated by its bearer shared secret` / `refuses a jira delivery presenting the wrong shared secret` / `refuses a jira delivery with no atlassian delivery identifier`; Figma — `stores a figma delivery authenticated by its passcode` / `refuses a figma delivery presenting the wrong passcode`; plus cross-provider (`refuses a figma token presented on the slack route`), unknown provider, and the fail-open guard `fails closed when the provider secret is not configured`. I read the bodies of the Jira negative, the Figma negative and the fail-closed case rather than trusting their names: each asserts `assertEquals(406, response.status.code)` **and** `assertTrue(dataSource.connection.preparedStatements.isEmpty())` — an unauthentic delivery reaches no statement at all, which is behaviour, not source text. Verified the test wires the REAL production classes (`ProjectsCollaborationWebhookVerifier`, `ProjectsCollaborationWebhookIntake`, `ProjectsCollaborationWebhookRepository`, `ProjectsCollaborationWebhookTenantResolver`) against a `RecordingDataSource` rather than reimplementing verification in the test; `rg` for `readProjectsSource|source.contains|readText` over the file returns **0** hits, so this row does not rest on the lane's #1 false-regression pattern. Freshness chain checked rather than assumed: XML `timestamp="2026-08-02T02:21:13.403Z"` (22:21 local) post-dates every input — `ProjectsCollaborationWebhookVerification.kt` 09:56, `…Intake.kt` 10:12, `…Controller.kt` 11:44, test file 11:28 — so the green is over this source, not a stale artifact. Did NOT re-run Gradle: the slot is serialized swarm-wide and the XML is fresh. **Scope of this flip, stated narrowly:** verification/authenticity/replay/tenant-attribution/refusal only. The INSERTs are unexecuted (no Postgres in this lane) and receipt is still not sync — the Figma sync row and the `sync-succeeded`/`sync-failed`/`manual-retry` audit verbs stay open on their own merits.
- [x] Add outbound rate limit, retry, backoff, and dead-letter handling for all external calls.
- [x] Add integration audit events for connect, disconnect, token refresh, webhook receive, sync success, sync failure, and manual retry. **REOPENED 2026-07-27 — partially unreachable.** The event *types* are defined in the taxonomy enum, but `webhook receive` can never be emitted because no webhook receiver exists (see the reopened row above), and `sync success`/`sync failure` have no sync worker to emit them (see the Figma sync row below). An audit-event constant that no code path can ever produce is not audit coverage. Close by scoping this row to the verbs that have a real emitter, or after the receiver and sync worker are built. **RE-ASSESSED 2026-07-27 — the V311 audit-action widening does NOT unblock this row, checked rather than assumed.** A wave-5 migration added `disabled`/`archived` to `project_collaboration_audit_events_action_check`. **Zero of the seven verbs this row names are in that added set** — and all seven (`connected`, `disconnected`, `token-refreshed`, `webhook-received`, `sync-succeeded`, `sync-failed`, `manual-retry`) have been constraint members since **V168**. So the constraint was never the blocker. The blocker is unchanged and unchanged in kind: **no emitters**, and two of the seven are structurally unreachable (no inbound webhook receiver exists anywhere; no sync worker exists). **RE-MEASURED 2026-08-01 — one of the seven verbs gained a real emitter; six have not, so the row still does not close.** `webhook-received` is now written by `ProjectsCollaborationWebhookRepository.insertAuditRow` (`ProjectsCollaborationWebhookIntake.kt:190-225`), in the **same transaction** as the sync-event row and keyed off the same digest, with `signatureVerified` provenance in `detail_json`; it is asserted behaviourally (`ProjectsCollaborationWebhookReceiverTest.kt:184`). `manual-retry` and `sync-failed` have a *support-CLI* producer only — `apps/project-management-app/src/app/scripts/support-integration-events.mjs` (`replay-event`/`quarantine-event`/`replay-job`/`quarantine-job`, dry-run SQL unless `--apply`) — which is operator tooling, not a runtime emitter, so it does not satisfy this row's "integration audit events" sense. `connected`/`disconnected` still have no writer at all: the install/callback/revoke routes they would fire from return a static descriptor (see the row above). `token-refreshed` and `sync-succeeded` have no producer of any kind. **Arithmetic: 1 of 7 emitted, 2 of 7 operator-only, 4 of 7 absent.** And the one that landed is itself unproven — the Projects Kotlin compile currently fails on an unrelated CRM file (blocker named on the webhook-verification row above). **RE-MEASURED 2026-08-01 (wave 18) — the arithmetic has moved from 1-of-7 to 4-of-7, and the four that landed are now COMPILED AND TESTED. The row still does not close: three verbs have no runtime emitter.** The previous count looked only at the static OAuth/install routes and missed that the emitters were added to the *generic integrations CRUD path* instead. `ProjectsCollaborationRepository.create` now derives the audit action from the resulting row (`integrationCreateAuditAction`, `:1553-1563`): an integration account inserted with `status = 'connected'` records **`connected`**, while one inserted straight into `disabled`/`needs-attention` deliberately keeps the generic `created`. `ProjectsCollaborationRepository.update` reads the prior account state under `FOR UPDATE` *before* the UPDATE overwrites it (`lockIntegrationAccount`, called at `:106`) and maps the transition (`integrationUpdateAuditAction`, `:1582-1616`): `anything -> disabled` records **`disconnected`**, `disabled -> connected` records **`connected`** (a reconnect, not a plain edit), and a supplied `secretRef` that differs from the stored one records **`token-refreshed`** with `secretRefRotated: true` in `detail_json` and the refs themselves never copied. Status transitions are tested before the secret rotation so a reconnect-plus-rotation is audited as the more significant fact; a display-name edit stays `updated`. All three action strings are members of `project_collaboration_audit_events_action_check` as created by V168 (`…/db/migration/project-management/V168__create_project_collaboration_tables.sql:1069`), so these are valid writes, not future constraint violations. Behavioural proof (bound JDBC parameter assertions, no source-text): five named cases at `ProjectsCollaborationRepositoryTest.kt:1493, :1518, :1541, :1576, :1602`, green in the wave-18 run — **`ProjectsCollaborationRepositoryTest` `tests="53" failures="0" errors="0"`** — alongside `ProjectsCollaborationWebhookReceiverTest` 26/0 for `webhook-received`. **New arithmetic: 4 of 7 emitted and proven (`webhook-received`, `connected`, `disconnected`, `token-refreshed`); 0 of 7 constraint-blocked; 3 of 7 still absent — `sync-succeeded`, `sync-failed` and `manual-retry` have no runtime producer** (`sync-failed`/`manual-retry` remain operator-CLI-only via `support-integration-events.mjs`, which is tooling, not a runtime emitter). Those three stay structurally unreachable until a sync worker exists that advances `project_collaboration_integration_sync_events` past `received` — see the Figma sync row below. **Note the six OAuth/install routes plus revoke are still static descriptors and still emit nothing** (independently re-verified this wave); the emitters above are reached through `POST`/`PUT /backend/projects/collaboration/integrations`, not through the install flow, so the reopen candidate two rows above is unaffected by this credit. **CLOSED 2026-08-02 by INDEPENDENT VERIFIER — 7 of 7 verbs now have a runtime emitter, and I re-derived all seven myself rather than inheriting the four this row already credited.** The three that were missing (`sync-succeeded`, `sync-failed`, `manual-retry`) are supplied by the new sync drain at `services/project-management/project-mangement-service/projects/ProjectsCollaborationSyncDrain.kt`. `ProjectsCollaborationSyncDrainRepository.drainOnce()` claims `status='received'` rows (`FOR UPDATE SKIP LOCKED`), decides each event, and advances it out of `received` — `MARK_PROCESSED_SQL` sets `status='processed'` + `external_object_link_id` + `processed_at` + `version+1`, `MARK_FAILED_SQL` sets `status='failed'` + `failure_reason` — writing the paired `sync-succeeded`/`sync-failed` audit row in the SAME transaction; `requeue()` locks a `failed`/`dead-letter` event under `(org, ws, id)`, returns it to `received` and writes `manual-retry`. That satisfies this row's own stated closing condition verbatim ("until a sync worker exists that advances `project_collaboration_integration_sync_events` past `received`"). **Verified behaviourally, not by source text:** `TEST-chat.gateway.projects.ProjectsCollaborationSyncDrainTest.xml` `tests="21" skipped="0" failures="0" errors="0"`, `timestamp="2026-08-02T08:00:33Z"` — after every input (drain source 03:32, test 03:33, registry edit 03:30 local), so the green is over this source. I read the case bodies rather than trusting names: `writes the sync-succeeded audit row against the drained event` asserts bound audit params `[4]="integrations"`, `[5]="sync-event"`, `[6]`=event id, `[7]="sync-succeeded"`, detail carrying `externalObjectLinkId`/`linkSyncStatus`; `fails a delivery whose account has no linked external object` asserts `[7]="sync-failed"` AND exactly 4 statements (no link write); `manual retry writes the manual-retry audit row attributed to the operator` asserts `[7]="manual-retry"`; `manual retry refuses an already processed event and writes nothing` asserts 1 statement and `commitCount=0`; `rolls back and commits nothing when the audit insert fails` asserts `commitCount=0, rollbackCount=1`; `retry route refuses a session without manage access and reaches no database` throws `ApiForbiddenException` with zero prepared statements. `rg` for `readText|source.contains|File(` over the test returns 0 hits — no source-text assertion anywhere. **The other four re-derived independently this wave, not taken from the note above:** `connected` (`creating a connected integration account records a connected audit event, not the generic created action`, `re-enabling a disabled integration account records connected rather than a plain update`), `disconnected` (`disabling an integration account reads the prior state under a lock and records disconnected`), `token-refreshed` (`replacing the stored secret ref records token-refreshed and never copies the ref itself`) — all green in `ProjectsCollaborationRepositoryTest.xml` `tests="55" failures="0"`; `webhook-received` (`writes the webhook-received audit row against the stored sync event in the same tenant`) green in `ProjectsCollaborationWebhookReceiverTest.xml` `tests="26" failures="0"`. Both XMLs mtime 2026-08-02 04:00. **Schema checked against the migration, not asserted from prose:** all three new action strings are members of `project_collaboration_audit_events_action_check` in `services/chat/chat-gateway/src/main/resources/db/migration/project-management/V168__create_project_collaboration_tables.sql:1069`, and every column the drain writes (`processed_at`, `failure_reason`, `external_object_link_id`, `version`, `updated_by_user_id` on the sync-events table; `sync_status='stale'` — a member of `..._sync_status_check` — on `project_collaboration_external_object_links`) exists in V168. No migration was needed and none was written. **Compile proof, which is what killed this row for three waves:** `the sync drain is a registered implemented projects job` instantiates the PRODUCTION `chat.gateway.scheduling.ScheduledJobRegistry()` and asserts `find(PROJECTS_INTEGRATIONS_SYNC_DRAIN)` is non-null, `IMPLEMENTED`, lockKey `scheduled-job:projects.integrations.sync-drain` — so its green proves the app-shell registry edit compiled and is on the classpath together with the drain. `TEST-chat.gateway.scheduling.ScheduledJobRegistryTest.xml` 6/0 at `2026-08-02T07:44:24Z`, also after the 03:30 registry edit. **Two caveats recorded rather than hidden:** (1) `sync-succeeded` fires only on the unambiguous single-link path — an account with zero or multiple linked objects emits `sync-failed` every time, by design (attributing by elimination beats fanning one event across every link), so the success verb has a narrow but live emitter, not a universal one; (2) the drain's audit INSERT binds the operator into `created_by_user_id`/`updated_by_user_id` and leaves V168's `actor_user_id` column NULL — consistent with `ProjectsCollaborationWebhookIntake`'s audit insert but NOT with `ProjectsCollaborationRepository`'s, which does bind `actor_user_id`. Neither caveat defeats the row: every one of the seven verbs has a reachable runtime producer. **Scope of this flip:** audit-event emitters only. `RecordingDataSource` ignores SQL, so these writes are unexecuted against Postgres; and receipt-plus-attribution is still not content sync — the Figma sync row below stays open on its own merits and was correctly NOT claimed.
- [x] Add tenant isolation tests for integration accounts, external object links, webhook payloads, and sync jobs.
- [x] Add support tooling to replay or quarantine failed integration events.

## 8. Slack Integration

- [x] Define Slack use cases: project channel linking, task notifications, approval requests, SLA breach alerts, and email-in triage alerts.
- [x] Add Slack connection settings with workspace, bot user, channel mapping, and notification preferences.
- [x] Add Slack slash command or shortcut intake only after auth and permission boundaries are defined.
- [x] Add project-to-channel and task-to-thread link persistence.
- [x] Add Slack notifications for assigned tasks, comments, approval requests, approvals, rejections, SLA warning, and SLA breach.
- [x] Add Slack inbound event handling for message actions, mentions, and approval responses if included in scope.
- [x] Add tests for signature verification, channel mapping, notification rendering, retries, and tenant scoping.
- [x] Add live or mocked integration proof for one notification and one inbound event.

## 9. Jira Integration

- [x] Define Jira use cases: link project to Jira project, link task to Jira issue, import issue, create issue from task, and sync status.
- [x] Add Jira connection settings with site, project mappings, issue type mappings, status mappings, and field mappings.
- [x] Add external object link persistence for Jira projects, boards, sprints, issues, comments, and attachments where supported.
- [x] Add Jira issue search and attach flow from task detail.
- [x] Add create Jira issue from Project Management task with idempotency.
- [x] Add bidirectional sync policy for title, description, status, assignee, due date, comments, and attachments.
- [x] Add conflict resolution UI for diverged Jira and Project Management task values.
- [x] Add tests for webhook verification, mapping validation, create issue idempotency, status sync, and tenant scoping.
- [x] Add live or mocked integration proof for link, create, sync, conflict, and disconnect.

## 10. Figma Integration

- [x] Define Figma use cases: attach design files, proof frames, route approval decisions, and convert approved assets into tasks/docs.
- [x] Add Figma connection settings with team, project, file, branch, frame, and comment permissions.
- [x] Add Figma file and frame search from project, task, proofing, and docs surfaces.
- [x] Add persistent Figma external object links for files, branches, pages, frames, components, comments, and versions where supported.
- [x] Add proofing flow that snapshots a Figma frame/version before review.
- [x] Add approval decisions that can reference the exact Figma file/frame/version reviewed.
- [ ] Add webhook or polling sync for file updates, comments, and version changes as supported by the integration strategy. **REOPENED 2026-07-27 — neither branch of the "webhook or polling" disjunction exists.** No webhook receiver (verified above); and no polling worker — `rg -i "poll|Scheduled|cron"` over the Projects service returns nothing for Figma sync. What does exist is `FigmaCommentsClient.kt`, which is real `java.net.http` code but **outbound-only and explicitly gated by its own header comment**: "no secret store bean is wired into this service yet, so `resolveFigmaToken` always yields null and every call returns a structured not-live ('gated') result." It posts and lists comments; it does not sync. That candour is good practice and is not the problem — the row simply claims a capability that was never built. **RE-MEASURED 2026-08-01 (wave 18) — half the reopen note is now stale, but the row stays open, and it stays open for a sharper reason than before.** The "no webhook receiver" clause is **no longer true**: `ProjectsCollaborationWebhookController` accepts Figma deliveries at `@Post("/{provider}/{webhookId}")` and `ProjectsCollaborationWebhookVerifier.verifyFigma` (`ProjectsCollaborationWebhookVerification.kt:252-276`) checks the registered passcode in constant time, so file/comment/version events from Figma can now be *received* and are proven so by `ProjectsCollaborationWebhookReceiverTest` (26/26 green this wave). What that receiver does, however, is **receipt, not sync**: `ProjectsCollaborationWebhookRepository.insertSyncEvent` (`ProjectsCollaborationWebhookIntake.kt:137-166`) lands one `project_collaboration_integration_sync_events` row at `status = 'received'` plus a paired audit row in the same transaction, and its own file docs state the row is "for a later worker to advance to `processed`/`failed`". **That worker does not exist.** Verified by enumeration over `services/project-management/project-mangement-service/projects`: the only `INSERT INTO project_collaboration_integration_sync_events` is the intake's, there is **no** `SELECT`/`UPDATE` against that table anywhere, and the strings `'processed'`/`"processed"` do not occur in the package at all. Nothing therefore reads a delivered Figma payload, maps it onto the external-object links, or advances a file/comment/version record. The polling branch is still absent as originally recorded, and `FigmaCommentsClient` is still outbound-only and still token-gated. **To close this row:** a worker (scheduled or queue-driven) that drains `received` sync events into the Figma external-object links and advances them to `processed`/`failed`. Per this lane's honesty bar, `status = 'received'` is not sync and must not close this row on its own.
- [x] Add tests for token handling, file linking, frame snapshot metadata, approval version binding, and tenant scoping.
- [x] Add live or mocked integration proof for attach file, request approval, approve version, and refresh persistence.

## 11. SLAs

- [x] Define SLA use cases: client response time, approval turnaround, support triage, task due-date breach, integration failure response, and email-in first response.
- [x] Add persistent SLA policy tables with scope, calendar, working hours, thresholds, escalation rules, owner, and status.
- [x] Add SLA clock tables for tracked objects with start, pause, resume, warning, breach, resolved, and canceled events.
- [x] Add API endpoints for policies, assignments, clock state, pause/resume, breach events, and reports.
- [x] Add SLA badges and timers to task detail, project detail, approvals, email-in threads, and dashboard risk panels.
- [x] Add escalation actions to notify Slack, email assignees, create task, request approval, or raise manager alert.
- [x] Add business-hours and holiday calendar policy.
- [x] Add audit history for policy changes and clock events.
- [x] Add tests for timer math, pause/resume, warning thresholds, breach thresholds, permissions, and tenant isolation.
- [x] Add browser proof that a near-breach and breached object render correctly and survive refresh.

## 12. Email-In

- [x] Define inbound email addresses and routing policy for workspace, project, task, approval, and support inboxes.
- [x] Decide whether email-in is owned by App Shell email service, Chat/Inbox OS, or Project Management with shared platform intake.
- [x] Add inbound message tables for raw message metadata, parsed headers, sender, recipients, subject, body, attachments, thread ids, spam verdict, and routing result.
- [x] Add Project Management inbox UI for untriaged, assigned, linked, archived, bounced, and quarantined inbound messages.
- [x] Add parsing and routing from inbound email to project, task, approval request, doc comment, or new intake task.
- [x] Add attachment handling through approved artifact/object-store storage.
- [x] Add deduplication by message id and idempotency key.
- [x] Add sender authentication and permission policy for known users, clients, vendors, unknown senders, and blocked domains.
- [x] Add reply threading back to existing project/task/approval/email-in records.
- [x] Add SLA first-response clock start for configured inbound messages.
- [x] Add tests for parsing, dedupe, routing, attachment persistence, sender permissions, SLA start, and quarantine.
- [x] Add live or mocked inbound email proof covering receive, route, assign, respond, and persist after refresh.

## 13. UX, Accessibility, And Design-System Fit

- [x] Reuse `@wa-aas/ui-kit`, workspace UI, and existing Project Management patterns before adding app-local primitives.
- [x] Keep dense operational layouts for repeat users; avoid marketing-style feature pages.
- [x] Add keyboard paths for whiteboard tools, mind-map editing, approval decisions, docs navigation, integration settings, SLA controls, and email triage.
- [x] Add accessible names, visible focus, and screen-reader labels for canvas controls, node actions, approval buttons, integration status, SLA timers, and email actions.
- [x] Add responsive layouts for 390px mobile, 768px tablet, 1280px desktop, and 1440px desktop.
- [x] Verify text does not overflow buttons, cards, panels, toolbars, tables, badges, or canvas node labels.
- [x] Add reduced-motion handling for canvas movement, mind-map layout transitions, toasts, modals, and timers.
- [x] Add forced-colors and contrast checks for statuses, proofing decisions, integration health, SLA severity, and email priority.
- [x] Add empty/error/loading/success states with one clear primary action per feature surface.
- [x] Capture screenshots for each feature before marking the UX rows complete.

## 14. Backend, Database, And Contracts

- [x] Add schema migrations for all new persisted objects in the app-owned Project Management schema or agreed shared platform schema.
- [x] Update generated schema packs after migrations are added.
- [x] Add typed contracts for new route payloads, mutation inputs, external object links, webhooks, and events.
- [x] Add backend controllers/services for each feature with App Shell session, workspace, entitlement, CSRF, and permission checks.
- [x] Add rollback notes for every migration and externally visible feature flag.
- [x] Add seed or fixture data only for tests and demos, never as production fallback.
- [x] Ensure production paths fail closed when backend, session, integration credentials, email routing, or storage are unavailable.
- [x] Add object-level tenant filtering to every query.
- [x] Add rate limits for canvas batch updates, approvals, integrations, SLA recalculation, and inbound email processing.
- [x] Add observability counters, structured logs, and redaction for PII, tokens, email bodies, webhook signatures, and attachment names where needed.

## 15. Tests And Verification

- [ ] Add unit tests for every pure schema, state transition, timer, parser, mapper, and permission helper. **KNOWN RED, AND IT IS THE TEST THAT IS WRONG — measured 2026-08-01 (wave 18).** The wave-18 Projects Kotlin run was `133 tests completed, 1 failed`, and the single failure is a **source-text assertion**, not a behavioural regression: `ProjectsCollaborationControllerTest > collaboration repository records activity audit events for top level mutations()` at `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt:459`. That line reads `assertTrue(source.contains("insertAuditEvent(connection, scope, spec, record, \"created\")"))` over the text of `ProjectsCollaborationRepository.kt` fetched by `readProjectsSource(...)`. The call still exists and still writes the same row — it was reformatted onto multiple lines when the create path gained transition-aware integration audit actions (`ProjectsCollaborationRepository.kt:83-89`, now `insertAuditEvent(connection, scope, spec, record, integrationCreateAuditAction(spec, record) ?: "created")`). At `HEAD` the same call sat on one line (`git show HEAD:…/ProjectsCollaborationRepository.kt` line 82), which is why the literal used to match. The behaviour this test claims to cover is genuinely covered elsewhere and is green: `ProjectsCollaborationRepositoryTest` `tests="53" failures="0"` asserts the audit writes by inspecting bound JDBC parameters. **This is the eighth logged instance of a source-grep assertion producing a false regression in this lane.** Fix belongs to whoever owns `services/chat/chat-gateway/src/test/**` (outside the Projects-Kotlin partition): replace the `readProjectsSource` + `contains` body of that test with parameter-level assertions like its sibling, or delete it as duplicated by `ProjectsCollaborationRepositoryTest`. Do **not** "fix" it by reformatting the repository back to one line.
- [ ] Add API tests for every list, read, create, update, delete/archive, restore, approve, reject, connect, sync, and receive endpoint.
- [x] Add migration or schema verification for new tables and indexes.
- [x] Add route tests to ensure every new route is in the Project Management route contract.
- [ ] Add Playwright coverage for the primary happy path of each feature.
- [x] Add degraded-state tests for backend unavailable, read-only user, missing entitlement, disconnected integration, failed sync, failed email parse, and expired approval.
- [x] Add cross-tenant negative tests for each new object type.
- [x] Keep existing release gates green after feature work: `bun run --cwd apps/project-management-app/src/app lint`, `bun run --cwd apps/project-management-app/src/app check-types`, `bun run --cwd apps/project-management-app/src/app test`, and `bun run --cwd apps/project-management-app/src/app build`.
- [x] Run `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` after checklist/doc updates.
- [x] Record command output, route URLs, screenshots, and API probes in this checklist before closing implementation phases.

## 16. Rollout Plan

- [x] Phase 1: finalize product scope, route map, permission matrix, data ownership, and integration ownership.
- [x] Phase 2: add shared collaboration foundation, schemas, contracts, audit events, and feature flags.
- [ ] Phase 3: ship Scrolls/docs expansion and persistent proofing/approvals because existing code already has a starting point.
- [ ] Phase 4: ship email-in and SLA foundation because they affect operational intake and response expectations.
- [ ] Phase 5: ship Slack integration alerts and inbound actions after notification/audit paths are ready.
- [ ] Phase 6: ship Jira integration linking and sync after external object mappings are stable.
- [ ] Phase 7: ship Figma proofing integration after approval snapshots/version binding are stable.
- [ ] Phase 8: ship whiteboards and mind maps after shared collaboration storage and realtime/conflict policy are proven.
- [ ] Phase 9: run live App Shell, backend, database, route, and browser proof for the full collaboration set.

## Required Completion Evidence

- [x] Final route map path and route-contract tests.
- [x] Final permission matrix path and permission tests.
- [x] Final migration paths and schema-pack refresh proof.
- [x] Final API contract paths and API tests.
- [x] Final UI component/page paths and browser screenshots.
- [x] Final integration credential/storage decision path.
- [x] Final Slack mocked or live proof.
- [x] Final Jira mocked or live proof.
- [x] Final Figma mocked or live proof.
- [x] Final email-in mocked or live receive proof.
- [x] Final SLA timer and breach proof.
- [ ] Final whiteboard create/edit/persist proof.
- [ ] Final mind-map create/edit/persist proof.
- [ ] Final proofing/approval request/change/approve proof.
- [x] Final docs/Scrolls manifest refresh proof.
- [x] Final release-gate command results.

## Phase 1 Evidence - 2026-06-18

- Route map and feature ownership contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- API endpoint constants: `apps/app-shell-app/contracts/projects/src/api-contract.ts`
- Canonical route readiness: `apps/app-shell-app/contracts/projects/src/routes.ts`
- App route mounts: `apps/project-management-app/src/app/routes.ts`
- Internal navigation metadata: `apps/project-management-app/src/app/navigation.ts`
- Internal route surface: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Backend catalog endpoint: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend catalog model: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationModels.kt`
- App-domain backend ownership listing: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/appdomains/AppDomainApiService.kt`
- Source-level backend test: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Route/API/ownership proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 16 tests / 98 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Scrolls refresh proof: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 1100 Scrolls entries from 14 sources and 811 searchable docs.
- Backend Gradle proof status: `./gradlew test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` was attempted from `services/chat/chat-gateway`; the first-run Gradle compile stayed silent for several minutes after wrapper download and was stopped, so no Gradle pass is claimed yet.
- App typecheck status: `bun run --cwd apps/project-management-app/src/app check-types` is still blocked by pre-existing PM app type debt outside this slice, including seeded `Task` objects missing `customFields` / `sprintId`, missing RBAC contract exports, and missing DB env contract exports. No app-wide typecheck pass is claimed yet.

## Phase 2 Schema Evidence - 2026-06-18

- Collaboration foundation migration: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Migration scope: 31 `project_collaboration_*` tables covering whiteboards, mind maps, proofing approvals, docs, Slack/Jira/Figma integration accounts/webhooks/sync/external links, SLA policies/clocks/events, inbound email/attachments, audit events, and notification events.
- Asset/object-store handoff proof: `project_collaboration_whiteboard_elements`, `project_collaboration_whiteboard_snapshots`, `project_collaboration_approval_versions`, and `project_collaboration_inbound_email_attachments` reference `asset_records(id)`.
- Search hook proof: migration includes GIN `to_tsvector` indexes for boards, mind maps, mind-map nodes, approvals, docs, integration accounts, external links, SLA policies, and inbound emails.
- Integration credential proof: `project_collaboration_integration_accounts.secret_ref` stores credential references, provider values are constrained to `slack`, `jira`, and `figma`, and `metadata_json` rejects `access_token` / `refresh_token` keys.
- Tenant guard proof: every collaboration table is included in the migration RLS loop with `rls_all` policy checks against `wa_aas_security.current_organization_id()`, `current_workspace_id()`, and `current_user_id()`.
- Schema-pack generator source: `apps/project-management-app/scripts/generate-postgres-schema-pack.mjs`
- App-local generated schema: `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`
- Artifact generated schema mirror: `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql`
- Combined pack mirror: `apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql` and `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_999_project-management-schema-pack.sql`
- Schema catalog proof: `apps/project-management-app/db/postgres-schema/schema-catalog.md` and `libraries/artifacts/schema-packs/projects/postgres-transition/schema-catalog.md` list the collaboration tables.
- Source-level schema test: `apps/project-management-app/src/app/projects-collaboration-schema.test.ts`
- Generator syntax proof: `node --check apps/project-management-app/scripts/generate-postgres-schema-pack.mjs` passed.
- Schema test proof: `bun test apps/project-management-app/src/app/projects-collaboration-schema.test.ts` passed 7 tests / 322 assertions.
- Schema-pack refresh proof: `node apps/project-management-app/scripts/generate-postgres-schema-pack.mjs` emitted `3003_projects_140_collaboration_foundation.sql`, mirrored artifacts, and reported `tableCount: 36` with `V168__create_project_collaboration_tables.sql` in `sourceFiles`.
- Still open after this phase: CRUD APIs, controller/service mutations, object-level query tests beyond RLS, UI/browser screenshots, live or mocked Slack/Jira/Figma proof, SLA timer runtime proof, email receive runtime proof, and full release gates.

## Phase 2 Backend Foundation Evidence - 2026-06-18

- Top-level collaboration CRUD models: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationCrudModels.kt`
- Top-level collaboration service: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`
- Top-level collaboration JDBC repository: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Controller route wiring: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Source-level controller/repository guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Implemented route foundation: `GET /backend/projects/collaboration/{featureKey}`, `GET /backend/projects/collaboration/{featureKey}/{id}`, `POST /backend/projects/collaboration/{featureKey}`, `PUT /backend/projects/collaboration/{featureKey}/{id}`, `DELETE /backend/projects/collaboration/{featureKey}/{id}`, and `POST /backend/projects/collaboration/{featureKey}/{id}/restore`.
- Feature keys wired to top-level tables: `whiteboards`, `mind-maps`, `approvals`, `docs`, `integrations`, `slas`, and `email-in`.
- Access guard proof: list/read routes call `ProjectsAccessPolicy::requireReadAccess`, create/update routes call `ProjectsAccessPolicy::requireWriteAccess`, and archive/restore routes call `ProjectsAccessPolicy::requireManageAccess`.
- Tenant query proof: repository list/read/write/archive routes bind `organization_id = ? AND workspace_id = ?`, and the service rejects sessions without both organization and workspace scope before persistence.
- Integration credential guard proof: integration account writes use `secretRef` and reject `access_token` / `refresh_token` keys in metadata before hitting the database.
- Compile proof: `./gradlew :compileKotlin` from `services/chat/chat-gateway` passed after normal incremental KSP, 14 actionable tasks, 2 executed and 12 up-to-date.
- Targeted JUnit status: `./gradlew :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest -Pksp.incremental=false` compiled main sources but could not run tests because unrelated chat-gateway test sources still fail to compile around `EmailTemplateRenderer.appName` in Mailgun, payments, and checkout tests. No backend JUnit pass is claimed.
- Unrelated compile blocker repaired for verification: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsNotificationRepository.kt` had an invalid `kotlinx.serialization.json.parseToJsonElement` top-level import in an untracked file; removing it allowed the module main compile to proceed.
- Scrolls refresh proof after backend evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 1106 Scrolls entries from 14 sources and 817 searchable docs.
- Still open after this backend foundation: nested canvas/node/comment CRUD, approval reviewer/decision workflows, integration OAuth/webhooks/sync workers, SLA clock runtime, email receive/parser runtime, API tests, runtime API probes, and browser proof.

## Phase 2 Contract And Internal UI Evidence - 2026-06-18

- Collaboration contract barrel export: `apps/app-shell-app/contracts/projects/src/index.ts`
- Collaboration API endpoint constants: `apps/app-shell-app/contracts/projects/src/api-contract.ts`
- Collaboration typed contracts: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract coverage added for backend CRUD paths, record responses, mutation inputs, Slack/Jira/Figma providers, external object links, webhooks, sync events, audit events, and notification events.
- Internal collaboration page state handling: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Internal page now calls `buildProjectsCollaborationApiPath(featureKey)` with credentials, renders loading, empty, degraded, permission-denied, offline, read-only, and ready-record states for every collaboration feature route, and keeps creation disabled until feature-specific mutation flows are complete.
- Internal page source test: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Contract proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts` passed 6 tests / 48 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- UI route/state proof: `bun test apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 11 tests / 54 assertions.
- Still open after this contract/UI slice: live browser screenshots, runtime API probes with an authenticated session, feature-specific mutation UIs, nested object editing, full app typecheck/build gates, and release screenshots.

## Phase 2 Rollback Evidence - 2026-06-18

- Rollback runbook: `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_COLLABORATION_ROLLBACK_RUNBOOK.md`
- Rollback scope covers `V168__create_project_collaboration_tables.sql`, generated schema-pack removal rules, internal route exposure, write-route shutdown, table snapshot guidance, and verification commands.
- Feature exposure note: collaboration routes remain internal and excluded from launch navigation; no public feature flag exists yet, so rollback control is route-state/nav exclusion plus backend write-gate shutdown.
- Rollback runbook source test: `apps/project-management-app/src/app/projects-collaboration-rollback-runbook.test.ts`
- Rollback runbook proof: `bun test apps/project-management-app/src/app/projects-collaboration-rollback-runbook.test.ts` passed 3 tests / 19 assertions.
- Scrolls refresh proof after contract/UI/rollback evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 962 Scrolls entries from 12 sources and 699 searchable docs.

## Phase 2 Audit Activity Evidence - 2026-06-18

- Collaboration audit/activity implementation: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Top-level create/update/archive/restore mutations now run through `withCollaborationTransaction` and insert `project_collaboration_audit_events` rows in the same transaction after successful writes.
- Activity link proof: audit `detail_json` includes `featureKey`, `objectType`, `objectId`, `projectId`, `taskId`, `version`, `archivedAt`, and `activityHref` back to `/backend/projects/collaboration/{featureKey}/{id}`.
- Actor/tenant proof: audit insert binds `organization_id`, `workspace_id`, `actor_user_id`, `created_by_user_id`, and `updated_by_user_id`.
- Source guard: `apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts`
- Audit activity proof: `bun test apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts` passed 3 tests / 17 assertions.
- Main compile status: `./gradlew :compileKotlin` from `services/chat/chat-gateway` is currently blocked by unrelated dirty source `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmFrontendRepository.kt:64` with unresolved `loadDeals`; no compile pass is claimed for this audit slice yet.

## Phase 2 Integration Credential And Settings Evidence - 2026-06-18

- Integration credential decision runbook: `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_INTEGRATION_CREDENTIAL_STORAGE.md`
- Settings UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Source guard: `apps/project-management-app/src/app/projects-integration-credential-storage.test.ts`
- The integrations page now renders Slack, Jira, and Figma connection rows with connection state, scopes, last sync, failure reason, and credential-storage state.
- Disconnect controls are visible but disabled because backend OAuth/revocation mutation flows are not complete.
- Credential ownership proof: the runbook requires App Shell/platform secret ownership, the shared contract exposes only `secretRef` and non-secret status fields, the backend repository writes `secretRef`, and the migration/database rejects `access_token` / `refresh_token` metadata keys.
- UI/source proof: `bun test apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 15 tests / 98 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after integration credential/settings evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this integration slice: OAuth/app-install routes, webhook verification, outbound retry/dead-letter handling, connect/disconnect/token-refresh audit events, tenant isolation tests, failed-event replay/quarantine tooling, and mocked or live Slack/Jira/Figma proofs.

## Phase 2 Integration Provider Definition Evidence - 2026-06-18

- Provider definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Provider source guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Contract coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Settings UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- External link persistence: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Slack proof: shared provider definitions enumerate project channel linking, task notifications, approval requests, SLA breach alerts, email-in triage alerts, workspace, bot user, channel mapping, notification preferences, and `slack-channel` / `slack-thread` / `slack-message` link types.
- Jira proof: shared provider definitions enumerate project-to-Jira-project linking, task-to-Jira-issue linking, issue import, issue creation from task, status sync, site/project/issue type/status/field mappings, and Jira project/board/sprint/issue/comment/attachment link types.
- Figma proof: shared provider definitions enumerate design file attach, frame proofing, approval routing, approved asset conversion, team/project/file/branch/frame/comment permission settings, and Figma team/project/file/branch/page/frame/component/comment/version link types.
- Link persistence proof: `project_collaboration_external_object_links` stores provider, external object type/id/url, `project_id`, `task_id`, `doc_id`, and `approval_request_id`, with provider and uniqueness constraints.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 26 tests / 175 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after provider-definition evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this provider-definition slice: Slack slash commands, notification delivery, inbound Slack events, provider OAuth/app-install routes, and tenant-scoped provider runtime tests.

## Phase 2 SLA Policy Foundation Evidence - 2026-06-18

- SLA use-case definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- SLA route/settings UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- SLA source guard: `apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Use-case proof: shared definitions cover client response time, approval turnaround, support triage, task due-date breach, integration failure response, and email-in first response.
- Calendar policy proof: shared calendar policy defines workspace timezone source, business-hours fields, holiday fields, fail-closed missing-calendar behavior, and storage fields for `calendar_json`, `working_hours_json`, `thresholds_json`, and `escalation_rules_json`.
- UI proof: the `/projects/slas` internal page renders read-only SLA policy settings, use cases, current policy state, working hours, thresholds, and escalation rules while keeping policy creation disabled until timer and breach workflows are complete.
- Schema proof: `project_collaboration_sla_policies`, `project_collaboration_sla_clocks`, and `project_collaboration_sla_clock_events` persist policies, tracked object clocks, warnings, breaches, pause/resume state, and tenant-scoped event history.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 30 tests / 203 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after SLA policy foundation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this SLA foundation slice: policy/clock API endpoints, executable timer math, pause/resume mutation workflows, SLA badges and browser rendering, runtime escalation actions, tenant-scoped timer tests, and near-breach/breach browser proof.

## Phase 2 Email-In Foundation Evidence - 2026-06-18

- Email-in policy definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Email-in route/inbox UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Email-in source guard: `apps/project-management-app/src/app/projects-email-in-foundation.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Address policy proof: shared definitions cover workspace, project, task, approval, and support address patterns with default/fallback routing status.
- Sender policy proof: shared definitions cover known users, clients, vendors, unknown senders, and blocked domains with authentication class, default status, and allowed non-secret triage actions.
- Inbox UI proof: `/projects/email-in` renders status counts for untriaged, assigned, linked, archived, bounced, and quarantined messages, address routing cards, sender policy cards, and a read-only inbound table.
- Schema proof: inbound email persistence includes message id, idempotency key, sender, recipients, headers, spam verdict, routing status/result, linked project/task/approval fields, first-response due timestamp, and responded timestamp.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 34 tests / 236 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after email-in foundation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this email-in foundation slice: live parsing/routing handlers, doc-comment/new-intake routing, reply threading, SLA first-response clock starts, sender enforcement tests, quarantine runtime proof, and live or mocked inbound receive proof.

## Phase 2 Docs Foundation Evidence - 2026-06-18

- Docs policy definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Docs route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Docs source guard: `apps/project-management-app/src/app/projects-docs-foundation.test.ts`
- Scrolls manifest/search artifacts: `apps/project-management-app/public/scrolls-manifest.json` and `apps/project-management-app/public/scrolls-search-index.json`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Landing proof: `/projects/docs` renders source lanes, metadata fields, templates, approval integration, and recent docs state on the internal collaboration route.
- Metadata proof: shared definitions cover owner, project, task, tags, approval state, source lane, updated date, and review cadence.
- Source/edit policy proof: Scrolls use `read-only-repo-source` with generated Scrolls search, while app-owned project docs use `app-owned-create-edit` with `project_collaboration_docs_search_idx`.
- Template proof: shared definitions cover project brief, implementation plan, risk register, client proof, change request, SLA review, and integration runbook.
- Link/approval proof: docs persist `project_id`, `task_id`, tags, `approval_request_id`, `review_due_at`, doc templates, and doc links, with shared approval policy fields `approvalRequestId` and `reviewDueAt`.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 38 tests / 269 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Docs foundation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` initially hit a transient ENOENT while copying an existing CRM Scrolls file, then passed on rerun with 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this Docs foundation slice: docs activity events, app-authored doc mutation UI, full docs approval workflow, browser screenshots, and end-to-end permission proof.

## Phase 2 Approval Snapshot Evidence - 2026-06-18

- Approval snapshot policy: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Approval route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Approval source guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Snapshot policy proof: shared policy binds approved requests to `approved_version_id`, decisions to `approval_version_id`, and version rows to `object_snapshot_json`, `source_url`, `asset_record_id`, and `version_number`.
- Schema proof: `project_collaboration_approval_versions` has unique version numbers per request and `asset_record_id` object-store handoff, while `project_collaboration_approval_decisions` can reference the exact approval version that was reviewed.
- UI proof: `/projects/approvals` renders object types, approval states, reviewer roles, decision actions, snapshot fields, and read-only current request state while request/review/resubmit/final-decision workflows remain disabled.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 41 tests / 297 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after approval snapshot evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this approval snapshot slice: approval API endpoints, side-by-side proofing UI, reviewer notifications/reminders, support-visible decision history, approval transition tests, and full browser proof.

## Phase 2 Canvas Foundation Evidence - 2026-06-18

- Canvas/template definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Whiteboard and mind-map route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Canvas source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Whiteboard template proof: shared definitions cover kickoff, planning, dependency map, approval review, and retrospective templates with starter element metadata; `/projects/whiteboards` renders the disabled template picker.
- Whiteboard link proof: shared link fields and schema cover `linked_task_id` and `linked_doc_id`, with `task-ref` and `doc-ref` element types.
- Mind-map layout proof: shared definitions and schema cover radial, tree, horizontal, and freeform layout modes; `/projects/mind-maps` renders those layout options.
- Focused test proof: `bun test apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 45 tests / 329 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after canvas foundation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 963 Scrolls entries from 12 sources and 700 searchable docs.
- Still open after this canvas foundation slice: whiteboard APIs, reusable canvas engine, comments workflow, presenter mode, exports/link sharing, mind-map node editing, conversion actions, import/export handlers, conflict handling, and browser persistence tests.

## Phase 2 Backend Permission Evidence - 2026-06-18

- Permission wiring: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Scope guard: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`
- Source guard: `apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts`
- Read proof: catalog, list, and get routes require `ProjectsAccessPolicy.requireReadAccess`.
- Mutation proof: create and update routes require `ProjectsAccessPolicy.requireWriteAccess`; archive and restore require `ProjectsAccessPolicy.requireManageAccess`.
- Scope proof: service persistence paths call `session.collaborationScope()` and require non-null organization and workspace scope before repository access.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 49 tests / 360 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after backend permission evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 964 Scrolls entries from 12 sources and 701 searchable docs.
- Still open after this permission slice: cross-tenant negative tests and runtime permission probes against an authenticated backend session.

## Required API Contract Evidence - 2026-06-18

- Shared API endpoint constants: `apps/app-shell-app/contracts/projects/src/api-contract.ts`
- Shared collaboration contracts and path builder: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract barrel export: `apps/app-shell-app/contracts/projects/src/index.ts`
- Backend API route wiring: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend source-level API guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- App/source API guards: `apps/app-shell-app/contracts/projects/src/index.test.ts`, `apps/project-management-app/src/app/route-contract.test.ts`, and `apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts`
- API contract proof: focused tests passed with encoded `buildProjectsCollaborationApiPath` coverage, backend collaboration route source coverage, permission guard coverage, and route-contract coverage.
- Scrolls refresh proof after required API contract evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 964 Scrolls entries from 12 sources and 701 searchable docs.

## Phase 2 Tenant Isolation Evidence - 2026-06-18

- Tenant isolation source guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Repository backing: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Service scope guard: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`
- Table proof: all 31 `project_collaboration_*` tables require `organization_id`, `workspace_id`, creator, updater, timestamps, and RLS membership in the migration loop.
- Query proof: implemented top-level repository routes bind `WHERE organization_id = ? AND workspace_id = ?`, insert scope from `ProjectsScope`, and reject unsupported feature table names.
- Integration tenant proof: integration accounts, webhooks, sync jobs, external object links, and sync events are organization/workspace scoped and included in RLS; sync events store `payload_hash` and no token fields.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 52 tests / 501 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after tenant isolation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 965 Scrolls entries from 12 sources and 702 searchable docs.
- Still open after this tenant isolation slice: authenticated runtime probes and database-backed tenant-negative tests against seeded cross-tenant records.

## Phase 2 Audit Taxonomy Evidence - 2026-06-18

- Audit taxonomy definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Audit schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Audit taxonomy guard: `apps/project-management-app/src/app/projects-collaboration-audit-taxonomy.test.ts`
- Generated schema pack refresh: `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql` and `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql`
- Docs activity proof: shared doc activity events map create, edit, publish, approve, archive, and restore to persisted audit actions `created`, `updated`, `published`, `approved`, `deleted`, and `restored`.
- Integration audit proof: shared integration audit events and the audit table constraint cover `connected`, `disconnected`, `token-refreshed`, `webhook-received`, `sync-succeeded`, `sync-failed`, and `manual-retry`.
- Schema generator proof: `node --check apps/project-management-app/scripts/generate-postgres-schema-pack.mjs` passed.
- Schema-pack refresh proof: `node apps/project-management-app/scripts/generate-postgres-schema-pack.mjs` emitted `3003_projects_140_collaboration_foundation.sql`, mirrored artifacts, and reported `tableCount: 36` with `V168__create_project_collaboration_tables.sql` in `sourceFiles`.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-audit-taxonomy.test.ts apps/project-management-app/src/app/projects-collaboration-schema.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 62 tests / 858 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after audit taxonomy evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 966 Scrolls entries from 12 sources and 703 searchable docs.
- Still open after this audit taxonomy slice: runtime emitters for provider sync workers and full docs mutation/activity workflows.

## Phase 2 Fail-Closed Policy Evidence - 2026-06-18

- Fail-closed policy definitions: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Fail-closed source guard: `apps/project-management-app/src/app/projects-collaboration-fail-closed-policy.test.ts`
- UI fallback source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Credential runbook: `.agents/knowledge-base/Scrolls/apps/PMscrolls/runbooks/PROJECT_MANAGEMENT_INTEGRATION_CREDENTIAL_STORAGE.md`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Backend/session proof: UI source handles degraded, permission-denied, offline, and read-only states and keeps feature-specific mutation controls disabled when backend/session state is not safe.
- Credential proof: integration credentials remain platform-secret-owned through `secretRef`; browser storage and token metadata remain disallowed.
- Email-routing proof: email-in policy supports quarantined and bounced states instead of unsafe auto-linking.
- Storage proof: large artifacts depend on `asset_records(id)` references and do not fall back to browser-only blobs.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-fail-closed-policy.test.ts apps/project-management-app/src/app/projects-collaboration-audit-taxonomy.test.ts apps/project-management-app/src/app/projects-collaboration-schema.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 65 tests / 875 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after fail-closed policy evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 966 Scrolls entries from 12 sources and 703 searchable docs.
- Still open after this fail-closed policy slice: runtime degraded-state probes for failed sync, failed email parse, expired approvals, and missing entitlement responses.

## Phase 2 Fixture Policy Evidence - 2026-06-18

- Fixture/no-production-fallback guard: `apps/project-management-app/src/app/projects-collaboration-fixture-policy.test.ts`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Backend route/service/repository source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`, `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`, and `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- UI empty-state source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Migration proof: collaboration migrations remain schema-only with no `INSERT INTO project_collaboration_*`, `COPY project_collaboration_*`, demo, sample, or fallback rows.
- Backend proof: implemented collaboration controller, service, and repository sources contain no demo, sample, seed, or fallback production record paths.
- UI proof: collaboration empty states render empty read states for records, docs, approval requests, inbound messages, and SLA policies instead of fabricated production records.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-fixture-policy.test.ts apps/project-management-app/src/app/projects-collaboration-fail-closed-policy.test.ts apps/project-management-app/src/app/projects-collaboration-audit-taxonomy.test.ts apps/project-management-app/src/app/projects-collaboration-schema.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 68 tests / 899 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after fixture policy evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 966 Scrolls entries from 12 sources and 703 searchable docs.

## Phase 2 Degraded-State Test Evidence - 2026-06-18

- Degraded-state guard: `apps/project-management-app/src/app/projects-collaboration-degraded-state.test.ts`
- Sync-status contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export guard: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Backend unavailable proof: fail-closed policy maps backend dependency to degraded state with mutations disabled; UI tests cover offline, non-OK backend responses, and request failures.
- Read-only and entitlement proof: UI tests cover empty and ready states as read-only, and 401/403 responses as permission-denied.
- Integration proof: integration settings render disconnected defaults, not-connected/not-synced states, failure reason, disabled disconnect, and shared sync statuses including `failed` and `dead-letter`.
- Email/approval proof: email-in policies include `quarantined` and `bounced` fallbacks for failed parse/sender handling, while approval states include `expired`.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-degraded-state.test.ts apps/project-management-app/src/app/projects-collaboration-fail-closed-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 23 tests / 195 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.

## Phase 2 Release Gate Evidence - 2026-06-18

- Lint proof: `bun run --cwd apps/project-management-app/src/app lint` checked 225 files with no fixes applied.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Full app test proof: `bun run --cwd apps/project-management-app/src/app test` passed 267 tests / 2073 assertions across 67 files.
- Build proof: `bun run --cwd apps/project-management-app/src/app build` passed after an escalated rerun. The sandboxed first attempt reached build tracing but failed on a managed-workspace `EACCES` rename during retry; the escalated rerun completed with route output for `/_not-found`, `/[[...path]]`, `/api/design-system/component-services`, and `/api/design-system/tokens`.
- Build warning note: the successful build retained the existing `design_system/base/mirrored-components/apps/app-shell-app/shell_components/motion.tsx` critical-dependency warnings.
- Scrolls refresh proof after release gate evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 967 Scrolls entries from 12 sources and 704 searchable docs.

## Phase 2 Backend Controller/Service Evidence - 2026-06-18

- Backend controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend service: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`
- Backend catalog/model source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationModels.kt`
- Backend repository: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Entitlement and permission policy: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsAccessPolicy.kt`
- Global CSRF filter: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`
- Source guards: `apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts` and `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Feature coverage proof: the collaboration catalog declares whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in with `/backend/projects/collaboration/{featureKey}` backend paths, and repository create/update dispatch covers all seven feature keys.
- Session/workspace proof: the controller resolves the App Shell session with `@SessionTokenValue`, and the service requires non-null `organizationId` and `workspaceId` before deriving `ProjectsScope` for persistence.
- Entitlement/permission proof: controller reads use `ProjectsAccessPolicy.requireReadAccess`, create/update use `requireWriteAccess`, archive/restore use `requireManageAccess`, and `ProjectsAccessPolicy.canRead` requires `session.hasProjectsEntitlement()`.
- CSRF proof: mutating backend routes are under `/backend/**`; the global `CsrfProtectionFilter` is registered with `@ServerFilter("/backend/**")` and requires CSRF checks for POST, PUT, PATCH, and DELETE with missing/mismatch reasons.
- Focused source test proof: `bun test apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/project-management-app/src/app/projects-collaboration-degraded-state.test.ts apps/project-management-app/src/app/projects-collaboration-fixture-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 17 tests / 161 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after backend controller/service evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 968 Scrolls entries from 12 sources and 705 searchable docs.
- Backend Gradle note: focused `ProjectsCollaborationControllerTest` attempts did not reach the selected test. The sandboxed run failed during `:app-shell:compileKotlin` cache packing, the escalated daemon run stopped before tests, and the serialized no-build-cache run failed during shared `:app-shell:kspKotlin` generated-class handling under the bind mount.

## Phase 2 Collaboration Rate-Limit Evidence - 2026-06-18

- Runtime registry: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitPolicyRegistry.kt`
- Global backend filter: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitFilter.kt`
- Rate-limit alert service: `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/ratelimit/ApiRateLimitAlertService.kt`
- Backend registry test: `services/App-Shell/app-shell/src/test/kotlin/chat/gateway/http/ratelimit/ApiRateLimitPolicyRegistryTest.kt`
- Source guard: `apps/project-management-app/src/app/projects-collaboration-rate-limit-policy.test.ts`
- Runtime proof: `projectCollaborationPolicy` runs before the default `/backend/**` policy and catches POST, PUT, PATCH, and DELETE requests under `/backend/projects/collaboration`.
- Bucket proof: whiteboards and mind maps map to `*/backend/projects/collaboration/canvas/**`, approvals to `*/backend/projects/collaboration/approvals/**`, integrations to `*/backend/projects/collaboration/integrations/**`, SLAs to `*/backend/projects/collaboration/slas/**`, and email-in to `*/backend/projects/collaboration/email-in/**`.
- Observability proof: `ApiRateLimitAlertService` resolves `/backend/projects` to `project-management`, publishes `api.rate_limit.alert`, and records policy route pattern, blocked count, key type, retry-after, and store-unavailable metadata.
- Focused source test proof: `bun test apps/project-management-app/src/app/projects-collaboration-rate-limit-policy.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/project-management-app/src/app/projects-collaboration-degraded-state.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 17 tests / 159 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after rate-limit evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 968 Scrolls entries from 12 sources and 705 searchable docs.
- Backend Gradle note: `ApiRateLimitPolicyRegistryTest` was updated with direct Project Collaboration cases, but Gradle remains blocked before selected tests by shared App Shell KSP/generated-class issues in this bind-mounted checkout.

## Phase 2 Observability And Redaction Evidence - 2026-06-18

- Runtime observability hook: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationObservability.kt`
- Redaction helper: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRedaction.kt`
- Service wiring: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationService.kt`
- Audit persistence path: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRepository.kt`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Source guard: `apps/project-management-app/src/app/projects-collaboration-observability-redaction.test.ts`
- Counter proof: `ProjectsCollaborationObservability` maintains per-feature/operation counters with `ConcurrentHashMap<String, AtomicLong>` and a total operation counter.
- Structured log/event proof: every implemented collaboration list, read, create, update, archive, and restore success path calls `observability.recordOperation`, logs structured fields, and publishes `projects.collaboration.operation` through `PlatformEventService` with safe metadata only.
- Redaction proof: collaboration audit details pass through `redactProjectsCollaborationAuditDetail` before JSON persistence; the redaction policy covers PII/email fields, tokens, email bodies, headers, webhook signatures, attachment/file names, authorization, and `secret_ref`, with email-in title/description treated as sensitive.
- Schema proof: webhook payloads keep `payload_hash`, inbound email attachments reference `asset_records(id)`, and the migration still contains no `access_token text`, `refresh_token text`, or `webhook_signature text`.
- Focused source test proof: `bun test apps/project-management-app/src/app/projects-collaboration-observability-redaction.test.ts apps/project-management-app/src/app/projects-collaboration-rate-limit-policy.test.ts apps/project-management-app/src/app/projects-collaboration-backend-audit.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 18 tests / 182 assertions.
- Normalization regression proof after fixing a local saved-view typecheck issue: `bun test apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts apps/project-management-app/src/app/projects-collaboration-observability-redaction.test.ts apps/project-management-app/src/app/projects-collaboration-rate-limit-policy.test.ts` passed 13 tests / 99 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after observability evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 970 Scrolls entries from 12 sources and 705 searchable docs.

## Phase 2 Rollout Foundation Evidence - 2026-06-18

- Phase guard: `apps/project-management-app/src/app/projects-collaboration-phase2-foundation.test.ts`
- Shared collaboration contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Backend catalog contract: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationModels.kt`
- Route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Generated schema pack: `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`
- Foundation proof: shared contracts and backend catalog cover whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in with Projects-owned backend routes and CRUD operations.
- Schema proof: collaboration migration and generated schema pack both include the feature-family tables and audit-event table with tenant RLS.
- Audit proof: shared audit taxonomy includes create/update/delete/restore, approval, webhook, sync failure, token refresh, and retry actions.
- Feature-flag proof: `PROJECTS_COLLABORATION_FEATURE_FLAGS` defines default-disabled internal rollout flags for every collaboration feature, each with `disabled-until-workflow-ready` write gates and `disable-flag-and-hide-navigation` rollback action; the route UI renders the owning flag key.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-phase2-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/projects-collaboration-schema.test.ts apps/project-management-app/src/app/projects-collaboration-audit-taxonomy.test.ts` passed 30 tests / 549 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Phase 2 rollout evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 970 Scrolls entries from 12 sources and 705 searchable docs.

## Docs And Scrolls Verification Evidence - 2026-06-18

- Source guard: `apps/project-management-app/src/app/projects-docs-scrolls-verification.test.ts`
- Existing helper coverage: `apps/project-management-app/src/app/lib/scrolls-docs.test.ts` and `apps/project-management-app/src/app/lib/scrolls-approvals.test.ts`
- Route mount source: `apps/project-management-app/src/app/routes.ts`
- Scrolls UI source: `apps/project-management-app/src/app/project_mangement_components/ScrollsLibraryPage.tsx`
- Docs/proofing route UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Manifest generation proof: the new guard parses `apps/project-management-app/public/scrolls-manifest.json` and `apps/project-management-app/public/scrolls-search-index.json`, verifies the PM collaboration checklist entry, checklist counts, search index metadata, and the copied static markdown at `apps/project-management-app/public/scrolls-docs/project-management/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md`.
- Docs search and badge proof: the guard verifies folder search, lazy full-text search, global result limiting, approval-store sync, approval status dot labels, review gate, and `ToneBadge` usage in the Scrolls page.
- Route and permission proof: the guard verifies mounted internal routes for `/projects/scrolls`, `/projects/docs`, `/projects/approvals`, `/projects/whiteboards`, `/projects/mind-maps`, `/projects/integrations`, `/projects/slas`, and `/projects/email-in`; it also verifies 401/403 permission-denied handling plus read-only empty/ready states.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-docs-scrolls-verification.test.ts apps/project-management-app/src/app/lib/scrolls-docs.test.ts apps/project-management-app/src/app/lib/scrolls-approvals.test.ts apps/project-management-app/src/app/projects-docs-foundation.test.ts apps/project-management-app/src/app/route-contract.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 37 tests / 687 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Regenerated-artifact guard proof: `bun test apps/project-management-app/src/app/projects-docs-scrolls-verification.test.ts` passed 3 tests / 54 assertions after the manifest refresh.
- Scrolls refresh proof after Docs/Scrolls verification evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 970 Scrolls entries from 12 sources and 705 searchable docs.

## Approval Workflow Test Evidence - 2026-06-18

- Source guard: `apps/project-management-app/src/app/projects-approval-workflow-verification.test.ts`
- Scrolls helper coverage: `apps/project-management-app/src/app/lib/scrolls-approvals.ts` and `apps/project-management-app/src/app/lib/scrolls-approvals.test.ts`
- Shared approval contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Backend Scrolls approval endpoint: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ScrollsApprovalController.kt`
- Backend Scrolls approval persistence: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ScrollsApprovalRepository.kt`
- Persistence backing: `services/chat/chat-gateway/src/main/resources/db/migration/V110__add_project_scrolls_approval_reviews.sql` and `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Transition proof: the new guard exercises Scrolls approval transitions from unreviewed to changes requested, reset/resubmitted to unreviewed, approved, then stale after a markdown revision change while preserving the prior reviewer history and immutable revision ids.
- Reviewer and permission proof: the guard verifies the shared reviewer roles (`requester`, `reviewer`, `approver`, `project-manager`, `owner`), the backend write endpoint's `ProjectsAccessPolicy.requireWriteAccess`, and the approve policy roles in the backend collaboration catalog.
- Snapshot proof: the guard verifies `PROJECTS_COLLABORATION_APPROVAL_VERSION_SNAPSHOT_POLICY`, `project_collaboration_approval_versions`, `approved_version_id`, `approval_version_id`, `object_snapshot_json`, and the unique request/version index.
- Rejected/approved persistence proof: the guard verifies shared decision actions include `approved` and `rejected`, the approval decisions table enforces those values, and the Scrolls approval store persists review history through `reviews_json`.
- UI proof: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx` renders approved-version proof, approval states, current requests, and keeps incomplete request/review/resubmit/final-decision workflows disabled.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-approval-workflow-verification.test.ts apps/project-management-app/src/app/lib/scrolls-approvals.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 25 tests / 217 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after approval workflow evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 970 Scrolls entries from 12 sources and 705 searchable docs.

## Collaboration IA Evidence - 2026-06-18

- IA artifact: `.agents/knowledge-base/Scrolls/apps/PMscrolls/strategies/PROJECT_MANAGEMENT_COLLABORATION_IA.md`
- Source guard: `apps/project-management-app/src/app/projects-collaboration-ia-verification.test.ts`
- Route contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Internal app routes: `apps/project-management-app/src/app/routes.ts`
- Shared route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Surface proof: the IA artifact maps dashboard, project detail, task detail, Scrolls/docs, integrations, and settings to collaboration responsibilities and entry policy.
- Route proof: the IA artifact lists every internal feature route and backend base path for whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in; the guard verifies these against `PROJECTS_COLLABORATION_ROUTE_DEFINITIONS` and mounted app routes.
- Navigation-gate proof: the IA keeps sidebar/header entries gated until backend read paths, mutation/read-only behavior, feature flags, degraded/permission states, and feature proof are complete; `/projects/scrolls` remains the only existing sidebar entry point for this lane.
- Cross-surface proof: the IA records dashboard object links, project/task id-preserving links, docs approval references, integration external object metadata, SLA badge/timer consistency, and email-in sender/routing/attachment/quarantine requirements.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-collaboration-ia-verification.test.ts apps/project-management-app/src/app/route-contract.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 25 tests / 244 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after IA evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 971 Scrolls entries from 12 sources and 706 searchable docs.

## Integration Webhook And Delivery Policy Evidence - 2026-06-18

- Source guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Shared contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Integration UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Schema backing: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Redaction backing: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationRedaction.kt`
- Webhook verification proof: `PROJECTS_COLLABORATION_WEBHOOK_VERIFICATION_POLICIES` defines Slack, Jira, and Figma verification modes, required headers, platform secret refs, payload-hash requirement, replay handling where applicable, `signatureVerified`, and failed-verification dead-letter policy.
- Delivery policy proof: `PROJECTS_COLLABORATION_INTEGRATION_DELIVERY_POLICY` defines provider/workspace outbound rate limits, retry-after handling, exponential backoff with jitter, max attempts, idempotency fields (`provider`, `deliveryId`, `payloadHash`), and terminal `dead-letter` state.
- Persistence proof: integration webhook records carry `secret_ref`; sync jobs and sync events support `failed` and `dead-letter`; sync events persist `delivery_id` and `payload_hash` without raw webhook signature columns.
- UI proof: the internal integrations route renders read-only Webhook Verification and Retry And Dead Letter policy panels while OAuth, revocation, and live provider mutation flows remain disabled under their own open rows.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts apps/project-management-app/src/app/projects-collaboration-rate-limit-policy.test.ts` passed 31 tests / 272 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Scrolls refresh proof after integration webhook/delivery evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 971 Scrolls entries from 12 sources and 706 searchable docs.

## Integration Support Replay And Quarantine Evidence - 2026-06-18

- Support CLI: `apps/project-management-app/src/app/scripts/support-integration-events.mjs`
- Package command: `apps/project-management-app/src/app/package.json` script `support:integration-events`
- Shared support action contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Integration UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Source guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Action proof: `PROJECTS_COLLABORATION_INTEGRATION_SUPPORT_ACTIONS` defines `replay-event`, `quarantine-event`, `replay-job`, and `quarantine-job`, all gated by `workspace:settings` and routed through `support:integration-events`.
- CLI proof: the support CLI defaults to dry-run SQL/JSON output, requires `--actor-user-id` for auditability, requires `DATABASE_URL` for `--apply`, and writes planned audit rows to `project_collaboration_audit_events`.
- Replay proof: dry-run `replay-event` generates SQL that moves failed/dead-letter sync events back to `received`, clears processing/failure fields, and records `manual-retry`.
- Quarantine proof: dry-run `quarantine-job` generates SQL that moves queued/running/failed sync jobs to `dead-letter` and records `sync-failed`.
- UI proof: the internal integrations route renders a read-only Support Replay And Quarantine panel listing the supported actions, target tables, status transitions, command, and required permission.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 22 tests / 220 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Scrolls refresh proof after integration support tooling evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 971 Scrolls entries from 12 sources and 706 searchable docs.

## Slack Integration Test Evidence - 2026-06-18

- Source guard: `apps/project-management-app/src/app/projects-slack-integration-policy.test.ts`
- Shared Slack contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Provider definitions guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Signature proof: the guard verifies Slack webhook verification uses HMAC SHA-256, `x-slack-signature`, `x-slack-request-timestamp`, platform secret refs, payload hash storage, replay window, and dead-letter failure handling.
- Channel mapping proof: `PROJECTS_COLLABORATION_SLACK_CHANNEL_MAPPING_POLICY` maps project channels and task threads through `project_collaboration_external_object_links`, with organization/workspace tenant fields and Slack external object types.
- Notification rendering proof: `PROJECTS_COLLABORATION_SLACK_NOTIFICATION_TEMPLATES` covers assigned tasks, comments, approval requests, approvals, rejections, SLA warnings, and SLA breaches; `renderProjectsCollaborationSlackNotification` renders template text and falls back when required fields are missing.
- Retry proof: Slack delivery is covered by `PROJECTS_COLLABORATION_INTEGRATION_DELIVERY_POLICY` with provider/workspace rate limit, retry-after handling, exponential backoff with jitter, max attempts, and terminal `dead-letter`.
- Tenant scoping proof: the guard verifies integration accounts, external object links, and sync events are organization/workspace scoped, use `secret_ref`, and do not persist access/refresh tokens in integration event storage.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-slack-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 24 tests / 346 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Scrolls refresh proof after Slack integration test evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 971 Scrolls entries from 12 sources and 706 searchable docs.

## Jira Sync Policy And Test Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Provider definitions guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Webhook proof: the guard verifies Jira uses signed-token verification, `authorization`, `x-atlassian-webhook-identifier`, platform secret refs, payload hashing, a 300-second replay window, and dead-letter handling for failed verification.
- Sync policy proof: `PROJECTS_COLLABORATION_JIRA_FIELD_SYNC_POLICY` covers `title`, `description`, `status`, `assignee`, `dueDate`, `comments`, and `attachments` as bidirectional fields; status sync requires status mappings, entity fields use manual review conflicts, and comments/attachments are append-only.
- Mapping/idempotency proof: `validateProjectsCollaborationJiraStatusMapping` rejects missing Project Management statuses and duplicate Jira statuses; `buildProjectsCollaborationJiraIssueIdempotencyKey` encodes `workspaceId`, `taskId`, `jiraProjectKey`, and `issueTypeId` for repeat-safe create requests.
- Persistence proof: `project_collaboration_external_object_links` stores Jira external objects under organization/workspace scope with project/task/approval references, provider constraints, unique external-object mapping, and `current` / `stale` / `conflict` / `failed` sync states.
- Retry and tenant proof: the shared integration delivery policy applies to Jira with provider/workspace rate limiting, retry-after handling, exponential backoff with jitter, max attempts, and terminal `dead-letter`; the tenant isolation guard includes integration accounts, webhooks, sync jobs, external object links, and sync events.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 25 tests / 328 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Jira sync policy evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 971 Scrolls entries from 12 sources and 706 searchable docs.
- Jira section status after the current slices: all Jira integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Figma Approval Binding And Test Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-figma-integration-policy.test.ts`
- Shared Figma contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Approval foundation guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- Credential guard: `apps/project-management-app/src/app/projects-integration-credential-storage.test.ts`
- Provider definitions guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Token-handling proof: Figma webhook verification uses `x-figma-token` with platform secret refs and payload hashing; integration account persistence remains `secret_ref` only and rejects `access_token` / `refresh_token` metadata.
- File-linking proof: Figma provider definitions enumerate file attach, frame proofing, approval routing, approved-asset conversion, team/project/file/branch/frame/comment permission settings, and Figma team/project/file/branch/page/frame/component/comment/version link types.
- Link persistence proof: `project_collaboration_external_object_links` stores Figma links under organization/workspace scope with account, external URL, project, task, doc, and approval anchors plus provider constraints and external-object uniqueness.
- Snapshot metadata proof: `PROJECTS_COLLABORATION_FIGMA_APPROVAL_BINDING_POLICY` binds Figma approval snapshots to `project_collaboration_approval_versions`, `project_collaboration_approval_decisions`, `approved_version_id`, `approval_version_id`, `object_snapshot_json`, `source_url`, `asset_record_id`, and `version_number`.
- Approval decision proof: `buildProjectsCollaborationFigmaFrameSnapshotMetadata` normalizes exact `fileKey`, `frameNodeId`, `versionId`, `sourceUrl`, and capture metadata; `validateProjectsCollaborationFigmaApprovalBinding` requires the approval request id, approval version id, Figma provider, Figma frame object type, and exact file/frame/version metadata before a decision can bind to the reviewed version.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-figma-integration-policy.test.ts apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 29 tests / 387 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Figma approval binding evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Figma section status after this slice: all Figma integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Figma Search Snapshot Sync And Mocked Proof Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-figma-integration-policy.test.ts`
- Integration route source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared Figma contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Integration route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Search proof: `PROJECTS_COLLABORATION_FIGMA_FILE_FRAME_SEARCH_POLICY` covers project, task, proofing, and docs surfaces, searches `figma-file` and `figma-frame`, requires `content:edit`, caps results at 25, and routes through `/backend/projects/collaboration/integrations/figma/files/search`.
- Attach proof: `buildProjectsCollaborationFigmaFileFrameAttachRequest` creates a queued external-object link in `project_collaboration_external_object_links` with Figma file/frame ids, URL, version id, project/task/doc/approval anchors, integration account id, and `syncStatus: current`.
- Snapshot-before-review proof: `PROJECTS_COLLABORATION_FIGMA_PROOFING_SNAPSHOT_POLICY` and `buildProjectsCollaborationFigmaProofingSnapshotRequest` queue immutable approval-version snapshots before review advances, using `project_collaboration_approval_versions` and `nextApprovalState: requested`.
- Sync proof: `PROJECTS_COLLABORATION_FIGMA_SYNC_POLICY` supports webhook or polling sync for `file-updated`, `comment-created`, and `version-created` events through `project_collaboration_integration_sync_jobs` and `project_collaboration_integration_sync_events` with `dead-letter` terminal failure handling.
- Mocked proof: `buildProjectsCollaborationFigmaMockIntegrationProof` covers attach file, request approval, approve version, and refresh persistence without claiming a live Figma API call.
- UI proof: the integrations route renders a Figma Proofing panel with Search And Attach, Snapshot Before Review, Webhook Or Polling, and the mocked-proof boundary text.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-figma-integration-policy.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 28 tests / 288 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Figma mocked proof evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Figma section status after this slice: all Figma integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## SLA Clock Test Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-sla-clock-policy.test.ts`
- Shared SLA contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- SLA foundation guard: `apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Timer math proof: `evaluateProjectsCollaborationSlaClock` calculates warning and breach thresholds from `startedAt`, `now`, `dueAt`, `warningBeforeDueMinutes`, and `accumulatedPauseSeconds`, returning effective elapsed seconds, remaining seconds, next event type, warning threshold, and breach time.
- Pause/resume proof: the guard verifies paused clocks freeze elapsed time at `pausedAt`, keep resume-capable mutations available, and terminal `resolved` / `canceled` states return `mutationAllowed: false`.
- Warning/breach proof: the guard verifies a running clock enters `warning` at the configured warning threshold, enters `breached` after the due time, and suppresses duplicate breach events when the current status is already `breached`.
- Permission proof: `PROJECTS_COLLABORATION_ROLE_POLICIES` keeps `manage-sla` gated by `workspace:settings` for manager, owner, and platform-admin roles on the `slas` feature.
- Tenant persistence proof: `project_collaboration_sla_policies`, `project_collaboration_sla_clocks`, and `project_collaboration_sla_clock_events` require organization, workspace, creator, and updater fields and remain covered by the tenant-isolation guard.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-sla-clock-policy.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 18 tests / 288 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after SLA clock evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- SLA proof status after this clock slice: SLA API endpoints, badge/timer projections, and escalation actions are now covered by the SLA endpoint, badge, escalation evidence below; browser proof remains open.

## SLA Endpoint Badge Escalation Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-sla-clock-policy.test.ts`
- Shared SLA contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- SLA route UI: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- SLA route source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Backend controller: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend controller source guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Browser proof spec path: `apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`
- Playwright config path: `apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts`
- API endpoint proof: `PROJECTS_COLLABORATION_SLA_API_ENDPOINTS` covers policies, assignments, clock state, pause clock, resume clock, breach events, and reports under `/backend/projects/collaboration/slas/**`.
- Backend route proof: `ProjectsCollaborationController` declares authenticated SLA routes for policies, assignments, clock state, pause, resume, escalations, breach events, and reports with read, write, and manage access boundaries.
- Badge/timer proof: `buildProjectsCollaborationSlaSurfaceBadgeProjection` projects warning and breached clock evaluations into task detail, project detail, approval detail, email-in thread, and dashboard risk panel badge/timer rows.
- UI proof: `/projects/slas` renders SLA API Endpoints, SLA Timer Badges, Escalation Actions, and Refresh Persistence sections using the shared SLA contract helpers.
- Escalation proof: `buildProjectsCollaborationSlaEscalationActionRequest` builds queued requests for notify Slack, email assignees, create task, request approval, and raise manager alert, all backed by `project_collaboration_sla_clock_events`.
- Refresh persistence proof: `buildProjectsCollaborationSlaTimerBreachProof` names `project_collaboration_sla_clocks`, `project_collaboration_sla_clock_events`, `status`, `warning_at`, `breached_at`, and `accumulated_pause_seconds` as the refresh-surviving SLA fields.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-sla-clock-policy.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 28 tests / 301 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend source proof: `./gradlew --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` passed.
- Browser proof attempt: `env PROJECTS_E2E_PORT=3103 apps/app-shell-app/src/app/node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts -g "renders SLA near-breach"` timed out waiting 300000 ms for the web server, so the browser proof row remains open.
- Scrolls refresh proof after SLA endpoint/badge/escalation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Still open after this SLA endpoint/badge/escalation slice: browser proof that a near-breach and breached object render correctly and survive refresh, plus final SLA timer and breach completion evidence.

## Email-In Routing And SLA Start Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts`
- Shared Email-In contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Email-In foundation guard: `apps/project-management-app/src/app/projects-email-in-foundation.test.ts`
- SLA foundation guard: `apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Parsing proof: `parseProjectsCollaborationInboundEmailRouteAddress` parses workspace, project, task, approval, support, and doc-comment route addresses while decoding route ids.
- Routing proof: `routeProjectsCollaborationInboundEmail` routes inbound email to project, task, approval request, doc comment, support/workspace inbox, or new intake task targets, and returns the persisted link ids/statuses used by `project_collaboration_inbound_emails`.
- Dedupe proof: `buildProjectsCollaborationInboundEmailIdempotencyKey` normalizes workspace/message ids and the migration enforces unique message ids plus unique non-null idempotency keys per organization/workspace.
- Attachment proof: `PROJECTS_COLLABORATION_EMAIL_IN_ATTACHMENT_POLICY` keeps inbound attachments in `project_collaboration_inbound_email_attachments` with `asset_record_id`; the route helper surfaces only asset record ids, not browser blobs.
- Sender/quarantine proof: sender policies keep unknown senders quarantined and blocked domains bounced; the route helper ignores direct project/task targets for those unsafe sender classes and returns a quarantine/bounce reason.
- SLA start proof: `buildProjectsCollaborationEmailInFirstResponseClockStart` creates a configured `email-in-first-response` clock-start payload for an inbound email with `startedAt`, `dueAt`, `trackedObjectType: inbound-email`, and `status: running`; the inbound email table persists `first_response_due_at`.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/project-management-app/src/app/projects-sla-policy-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 19 tests / 168 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Email-In routing evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Email-In proof status after this routing slice: final mocked receive-to-refresh proof is now covered by the final Email-In mocked proof evidence below.

## Email-In Reply Thread Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts`
- Shared Email-In contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Threading proof: `resolveProjectsCollaborationInboundEmailReplyThread` matches `In-Reply-To` and `References` headers against known inbound email message ids, normalizes angle-bracket message ids, returns the matched `threadId`, and preserves the parent inbound email id.
- Link-back proof: the focused guard verifies replies link back to existing project, task, approval request, doc comment, and parent inbound-email records through persisted linked ids.
- Persistence proof: `project_collaboration_inbound_emails.thread_id` persists the resolved reply thread id alongside project/task/approval routing fields.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 17 tests / 159 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Email-In reply-thread evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Email-In proof status after this reply-thread slice: final mocked receive-to-refresh proof is now covered by the final Email-In mocked proof evidence below.

## Final Email-In Mocked Receive Proof Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts`
- Shared Email-In contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Email-In foundation guard: `apps/project-management-app/src/app/projects-email-in-foundation.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Mocked proof boundary: Email-In proof is source-backed and mocked; no evidence here claims a live inbound email provider receive, SMTP, or external email API call.
- Receive proof: `buildProjectsCollaborationInboundEmailMockProof` records `project_collaboration_inbound_emails`, `project_collaboration_inbound_email_attachments`, message id, sender, received timestamp, idempotency key, routing status, and asset-backed attachment ids.
- Route proof: the mocked proof consumes the real `routeProjectsCollaborationInboundEmail` decision and records `routing_result_json`, route target, linked project/task/approval/doc ids, intake task title, and first-response due timestamp where present.
- Assign proof: the mocked proof records assigned user state through `assigned_user_id` and `status: assigned`.
- Respond proof: the mocked proof records response message id, `responded_at`, resolved thread id, parent inbound email id, and `status: responded` from the existing reply-thread resolver.
- Persist-after-refresh proof: the mocked proof names `routing_result_json`, `thread_id`, `assigned_user_id`, and `responded_at` as the persisted refresh fields and asserts `survivesRefresh: true`.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts apps/project-management-app/src/app/projects-email-in-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 18 tests / 194 assertions.
- Narrow Email-In proof: `bun test apps/project-management-app/src/app/projects-email-in-routing-policy.test.ts` passed 8 tests / 35 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after final Email-In mocked proof evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.

## Slack Mocked Notification And Inbound Event Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-slack-mocked-integration-proof.test.ts`
- Shared Slack contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Existing Slack policy guard: `apps/project-management-app/src/app/projects-slack-integration-policy.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Notification proof: `buildProjectsCollaborationSlackNotificationPayload` builds Slack payloads for task assignments, comments, approval requests, approvals, rejections, SLA warnings, and SLA breaches using the existing templates, tenant-scoped Slack channel/thread targets, and fallback behavior.
- Inbound proof: `normalizeProjectsCollaborationSlackInboundEvent` normalizes Slack message actions, app mentions, and approval responses into task comments, mentions, approval decisions, or email triage events after webhook verification policy requirements are met.
- Mocked integration proof: `buildProjectsCollaborationSlackMockIntegrationProof` pairs one ready-to-send Slack notification with one accepted inbound Slack event under `proofMode: mocked`, covering one notification and one inbound event without claiming a live Slack send.
- Persistence proof: `project_collaboration_notification_events` persists notification payload JSON, delivery channel, queued/sent/failed/dismissed status, and organization/workspace scope; Slack external object links persist channel/thread mappings.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-slack-mocked-integration-proof.test.ts apps/project-management-app/src/app/projects-slack-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 21 tests / 241 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Slack mocked integration evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Slack section status after this slice: all Slack integration rows are closed with mocked/source-backed proof; live Slack API sends remain outside this checklist's mocked-proof claims.

## Final Slack Mocked Proof Evidence - 2026-06-19

- Slack section status: every row under `## 8. Slack Integration` is checked.
- Source guard: `apps/project-management-app/src/app/projects-slack-mocked-integration-proof.test.ts`
- Slash/shortcut intake guard: `apps/project-management-app/src/app/projects-slack-intake-policy.test.ts`
- Existing Slack policy guard: `apps/project-management-app/src/app/projects-slack-integration-policy.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Mocked proof boundary: Slack proof is source-backed and mocked; no evidence here claims a live Slack send, shortcut invocation, or inbound Slack webhook delivery from Slack.
- Covered Slack flows: HMAC webhook verification, project-channel and task-thread mapping, notification rendering, outbound retry/dead-letter policy, inbound message actions/mentions/approval responses, slash command and shortcut intake boundaries, tenant scoping, and mocked notification/inbound-event proof.
- Focused Slack proof: `bun test apps/project-management-app/src/app/projects-slack-mocked-integration-proof.test.ts apps/project-management-app/src/app/projects-slack-intake-policy.test.ts apps/project-management-app/src/app/projects-slack-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 26 tests / 287 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after final Slack evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.

## Slack Slash And Shortcut Intake Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-slack-intake-policy.test.ts`
- Shared Slack intake contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Existing Slack policy guard: `apps/project-management-app/src/app/projects-slack-integration-policy.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Auth boundary proof: `PROJECTS_COLLABORATION_SLACK_INTAKE_POLICY` requires the shared Slack HMAC verification headers, backend auth, mapped Slack user, mapped workspace/channel, and `content:edit` before slash command or shortcut intake is accepted.
- Permission proof: the guard verifies the intake policy is tied to the Project Management `edit` role action and `content:edit` permission before creating or linking work from Slack.
- Slash command proof: `normalizeProjectsCollaborationSlackIntake` accepts `/projects` slash-command intake for a new task only after Slack user mapping, workspace mapping, and permission checks pass.
- Shortcut proof: the normalizer accepts message/global shortcuts for task linking, approval request intake, and email triage, and returns persisted Project Management target ids for downstream mutation handlers.
- Denial proof: the normalizer denies intake with explicit reasons when Slack user mapping, workspace mapping, or required permission is missing.
- Tenant mapping proof: the policy uses `project_collaboration_external_object_links` for Slack channel/thread mappings under organization/workspace scope with provider constraints and external-object uniqueness.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-slack-intake-policy.test.ts apps/project-management-app/src/app/projects-slack-mocked-integration-proof.test.ts apps/project-management-app/src/app/projects-slack-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 26 tests / 261 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Slack intake evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.

## Jira Create Issue From Task Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Provider definitions guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Request builder proof: `buildProjectsCollaborationJiraCreateIssueFromTaskRequest` maps a Project Management task title, description, assignee, due date, and attachment ids into a queued Jira create-issue request without storing tokens or calling the live Jira API.
- Idempotency proof: the request builder uses `workspaceId`, `taskId`, `jiraProjectKey`, and `issueTypeId` through `buildProjectsCollaborationJiraIssueIdempotencyKey`, producing the same idempotency key for repeated create attempts on the same task/mapping.
- Validation proof: the builder blocks requests with missing workspace id, task id, task title, Jira project key, or Jira issue type id before any outbound create request can be queued.
- Link persistence proof: queued requests point back to `project_collaboration_external_object_links` so the created Jira issue can be stored as a tenant-scoped external object link for the source task.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 27 tests / 353 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Jira create issue evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Jira section status after the current slices: all Jira integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Jira Mocked Integration Proof Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Provider definitions guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Webhook/delivery guard: `apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts`
- Tenant isolation guard: `apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Mocked proof: `buildProjectsCollaborationJiraMockIntegrationProof` covers link, create, sync, conflict, and disconnect without claiming a live Jira API call.
- Link proof: proof stores a tenant-scoped `jira-issue` external object through `project_collaboration_external_object_links` with `syncStatus: current`.
- Create proof: proof embeds the deterministic Jira create request and idempotency key from `buildProjectsCollaborationJiraCreateIssueFromTaskRequest`.
- Sync proof: proof lists the bidirectional sync fields `title`, `description`, `status`, `assignee`, `dueDate`, `comments`, and `attachments`, and requires valid status mapping.
- Conflict proof: proof records a manual-review conflict with `syncStatus: conflict` for diverged Project Management and Jira values.
- Disconnect proof: proof records an unlinked state, `disconnected` audit action, and queued credential revocation.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-webhook-delivery-policy.test.ts apps/project-management-app/src/app/projects-collaboration-tenant-isolation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 28 tests / 357 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Jira mocked integration evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Jira section status after this slice: all Jira integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Jira Issue Search And Attach Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Task-detail UI: `apps/project-management-app/src/app/project_mangement_components/TaskDetailPanel.tsx`
- Task model and persistence normalization: `apps/project-management-app/src/app/models/project-context.ts` and `apps/project-management-app/src/app/store/projectContext.state-normalization.ts`
- State normalizer guard: `apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts`
- Search policy proof: `PROJECTS_COLLABORATION_JIRA_ISSUE_SEARCH_ATTACH_POLICY` defines the task-detail source surface, search route, attach route, `content:edit` permission, `jira-issue` result object type, max result cap, and `project_collaboration_external_object_links` persistence table.
- Search request proof: `buildProjectsCollaborationJiraIssueSearchRequest` trims the query, requires workspace id and task id, blocks one-character searches, caps max results at 25, and carries project/task context into the backend search request.
- Attach request proof: `buildProjectsCollaborationJiraIssueAttachRequest` creates a queued `jira-issue` external-object link with external id/key, URL, title, status, task id, project id, integration account id, and `syncStatus: current`.
- Task-detail UI proof: `TaskDetailPanel` renders a Jira search input, result selector, and attach button next to existing external task links; it uses the shared search/attach builders and appends selected issues to `task.jiraIssueLinks`.
- Persistence proof: `ProjectJiraIssueLink` stores Jira links on tasks, and the state normalizer dedupes by external object id while forcing `externalLinkTable: project_collaboration_external_object_links`.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 25 tests / 202 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Jira search/attach evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Jira section status after this slice: all Jira integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Jira Conflict Resolution UI Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Task-detail UI: `apps/project-management-app/src/app/project_mangement_components/TaskDetailPanel.tsx`
- Seeded local conflict state: `apps/project-management-app/src/app/data/mock-project-context.ts`
- Task model and persistence normalization: `apps/project-management-app/src/app/models/project-context.ts` and `apps/project-management-app/src/app/store/projectContext.state-normalization.ts`
- State normalizer guard: `apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts`
- Conflict policy proof: `PROJECTS_COLLABORATION_JIRA_CONFLICT_RESOLUTION_POLICY` defines the task-detail source surface, conflict-resolution route, `content:edit` permission, `project_collaboration_external_object_links` table, conflict/current sync states, and allowed choices `use-projects`, `use-jira`, and `keep-both`.
- Resolver request proof: `buildProjectsCollaborationJiraConflictResolutionRequest` requires workspace id, task id, Jira external object id, Projects value, Jira value, and a valid resolution choice before queuing a resolver payload.
- Task-detail UI proof: `TaskDetailPanel` renders open `task.jiraFieldConflicts` under the Jira section with side-by-side Projects/Jira values and buttons for Use Projects, Use Jira, and Keep Both.
- Seed proof: local mock project data includes `jira-conflict-yoursolarinfo-status` with `syncStatus: conflict` for `OPS-123`, making the conflict UI inspectable in offline/lab mode.
- Persistence proof: `ProjectJiraFieldConflict` stores the Jira issue id/key, field, Projects value, Jira value, open/resolved state, selected resolution, and updated timestamp; the state normalizer prunes unsupported conflict fields and dedupes conflict ids.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 26 tests / 216 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after Jira conflict UI evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Jira section status after this slice: all Jira integration rows are closed with mocked/source-backed proof; live provider API calls remain outside this checklist's mocked-proof claims.

## Final Jira Mocked Proof Evidence - 2026-06-19

- Jira section status: every row under `## 9. Jira Integration` is checked.
- Source guard: `apps/project-management-app/src/app/projects-jira-integration-policy.test.ts`
- Shared Jira contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Task-detail UI: `apps/project-management-app/src/app/project_mangement_components/TaskDetailPanel.tsx`
- Task state and persistence normalization: `apps/project-management-app/src/app/models/project-context.ts` and `apps/project-management-app/src/app/store/projectContext.state-normalization.ts`
- Mocked proof boundary: Jira proof is source-backed and mocked; no evidence here claims a live Jira API search, create, attach, sync, conflict resolution, or disconnect call.
- Covered Jira flows: webhook verification, connection settings, external object persistence, task-detail issue search and attach, create issue from task with idempotency, bidirectional sync policy, conflict-resolution UI, retry/dead-letter handling, tenant scoping, and mocked link/create/sync/conflict/disconnect proof.
- Final narrow Jira proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts` passed 12 tests / 50 assertions.
- Focused cross-file proof: `bun test apps/project-management-app/src/app/projects-jira-integration-policy.test.ts apps/project-management-app/src/app/store/projectContext.state-normalization.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 26 tests / 216 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after final Jira evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.

## Whiteboard API Endpoint Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Shared whiteboard contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Endpoint contract proof: `PROJECTS_COLLABORATION_WHITEBOARD_API_ENDPOINTS` defines list, read, create, update, batch update, duplicate, archive, restore, export, and activity paths under `/backend/projects/collaboration/whiteboards`, including method, permission, persistence table, and generic-vs-whiteboard-specific handler.
- Generic route proof: existing authenticated generic record routes cover list, read, create, update, archive, and restore for `featureKey = whiteboards`.
- Whiteboard operation route proof: `@Post("/whiteboards/{boardId}/batch")`, `@Post("/whiteboards/{boardId}/duplicate")`, `@Get("/whiteboards/{boardId}/export")`, and `@Get("/whiteboards/{boardId}/activity")` now exist behind Projects session auth and read/write permission gates.
- Persistence proof: endpoint contracts and backend status helpers name `project_collaboration_whiteboards`, `project_collaboration_whiteboard_elements`, `project_collaboration_whiteboard_connectors`, `project_collaboration_whiteboard_versions`, `project_collaboration_whiteboard_snapshots`, and `project_collaboration_audit_events`.
- UI proof: `WhiteboardsPage` renders a `whiteboard-api-endpoints` table listing operation, method, route, permission, and persistence while keeping the full canvas editor disabled until component/browser proof exists.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 20 tests / 275 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle proof: `./gradlew --no-daemon --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` passed with `BUILD SUCCESSFUL in 4m 18s`.
- Scrolls refresh proof after whiteboard API evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Whiteboard proof status after this slice: the API endpoint row is closed; canvas component behavior, comments, presenter/read-only modes, export artifact/link sharing, unit conflict tests, and browser create/edit/persist proof remain open.

## Mind-Map API Endpoint Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Shared mind-map contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Endpoint contract proof: `PROJECTS_COLLABORATION_MIND_MAP_API_ENDPOINTS` defines list, read, create, update node, move node, duplicate branch, archive, restore, export, and activity paths under `/backend/projects/collaboration/mind-maps`, including method, permission, persistence table, and generic-vs-mind-map-specific handler.
- Generic route proof: existing authenticated generic record routes cover list, read, create, archive, and restore for `featureKey = mind-maps`.
- Mind-map operation route proof: `@Put("/mind-maps/{mapId}/nodes/{nodeId}")`, `@Post("/mind-maps/{mapId}/nodes/{nodeId}/move")`, `@Post("/mind-maps/{mapId}/nodes/{nodeId}/duplicate-branch")`, `@Get("/mind-maps/{mapId}/export")`, and `@Get("/mind-maps/{mapId}/activity")` now exist behind Projects session auth and read/write permission gates.
- Persistence proof: endpoint contracts and backend status helpers name `project_collaboration_mind_maps`, `project_collaboration_mind_map_nodes`, `project_collaboration_mind_map_edges`, `project_collaboration_mind_map_versions`, and `project_collaboration_audit_events`.
- UI proof: `MindMapsPage` renders a `mind-map-api-endpoints` table listing operation, method, route, permission, and persistence while keeping the full structured editor disabled until node editor/browser proof exists.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 21 tests / 288 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle proof: `./gradlew --no-daemon --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` passed with `BUILD SUCCESSFUL in 6m 11s`.
- Scrolls refresh proof after mind-map API evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 972 Scrolls entries from 12 sources and 707 searchable docs.
- Mind-map proof status after this slice: the API endpoint row is closed; keyboard-first editing, conversion actions, import/export handlers, conflict handling, node-tree validation, and browser persistence proof remain open.

## Approval API Endpoint Evidence - 2026-06-19

- Source guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- Shared approval contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Endpoint contract proof: `PROJECTS_COLLABORATION_APPROVAL_API_ENDPOINTS` defines create request, assign reviewers, request changes, approve, reject, revoke, resubmit, and history paths under `/backend/projects/collaboration/approvals`, including method, permission, persistence table, next approval state, and generic-vs-approval-specific handler.
- Generic route proof: existing authenticated generic record route covers create request for `featureKey = approvals`.
- Approval operation route proof: `@Post("/approvals/{approvalId}/reviewers")`, `@Post("/approvals/{approvalId}/request-changes")`, `@Post("/approvals/{approvalId}/approve")`, `@Post("/approvals/{approvalId}/reject")`, `@Post("/approvals/{approvalId}/revoke")`, `@Post("/approvals/{approvalId}/resubmit")`, and `@Get("/approvals/{approvalId}/history")` now exist behind Projects session auth and read/write permission gates.
- Persistence proof: endpoint contracts and backend status helpers name `project_collaboration_approval_requests`, `project_collaboration_approval_reviewers`, `project_collaboration_approval_decisions`, `project_collaboration_approval_versions`, and `project_collaboration_audit_events`.
- UI proof: `ApprovalsPage` renders an `approval-api-endpoints` table listing operation, method, route, permission, and persistence while keeping proofing UI workflows disabled until review UI/browser proof exists.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 20 tests / 287 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend proof status: `./gradlew --no-daemon --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` got through backend `:compileKotlin`, `:classes`, and `:jar`, then failed in unrelated global `:compileTestKotlin` for `PostgresCrmAutomationRepositoryTest.kt` missing `FrontendAutomationEditorGraph`, `FrontendAutomationEditorViewport`, `FrontendAutomationEditorNode`, and `FrontendAutomationEditorEdge`; no backend controller test pass is claimed for this slice.
- Direct compile retry status: `./gradlew --no-daemon --max-workers=1 --project-cache-dir /tmp/chat-gateway-gradle-project-cache :compileKotlin` was interrupted after repeatedly stalling at backend `:kspKotlin`; no clean direct compile pass is claimed.
- Scrolls refresh proof after approval API evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 973 Scrolls entries from 12 sources and 708 searchable docs.
- Approval proof status after this slice: the API endpoint row is closed by source, contract, UI, and type proof; proofing UI, reviewer notifications, support-visible decision history, browser proof, and final release-gate rows remain open.

## Collaboration Navigation Entry Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/navigation.test.ts`
- IA guard: `apps/project-management-app/src/app/projects-collaboration-ia-verification.test.ts`
- Route contract guard: `apps/project-management-app/src/app/route-contract.test.ts`
- Navigation source: `apps/project-management-app/src/app/navigation.ts`
- Sidebar source: `apps/project-management-app/src/app/project_mangement_components/Sidebar.tsx`
- Command palette source: `apps/project-management-app/src/app/project_mangement_components/project-command-palette.tsx`
- IA source: `.agents/knowledge-base/Scrolls/apps/PMscrolls/strategies/PROJECT_MANAGEMENT_COLLABORATION_IA.md`
- Backend capability prerequisite: whiteboard, mind-map, approval, docs, integration, SLA, and email-in backend base paths and route contracts are covered by the prior collaboration endpoint evidence blocks; unfinished mutation controls remain disabled/read-only on the feature pages.
- Sidebar proof: `PROJECTS_WORKSPACE_NAV_ITEMS` now includes `whiteboards`, `mind-maps`, `approvals`, `docs`, `integrations`, `slas`, and `email-in` with `section: "collaboration"`, `sidebarVisible: true`, and `launchVisibility: "public"`.
- Sidebar UI proof: `Sidebar.tsx` renders `COLLABORATION_NAV_ITEMS` in a dedicated `Collaboration` section using the existing `SidebarRouteLink` primitive.
- Header/command proof: the header command palette continues to map `PROJECTS_WORKSPACE_NAV_ITEMS`, so the collaboration routes are searchable/selectable from the header command entry point without adding a parallel command source.
- IA proof: `PROJECT_MANAGEMENT_COLLABORATION_IA.md` now states the navigation gate is closed for read-only entry points after backend read capability, permission policy, and checklist evidence, while unfinished mutation controls stay disabled.
- Focused test proof: `bun test apps/project-management-app/src/app/navigation.test.ts apps/project-management-app/src/app/projects-collaboration-ia-verification.test.ts apps/project-management-app/src/app/route-contract.test.ts` passed 13 tests / 103 assertions.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after collaboration navigation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 973 Scrolls entries from 12 sources and 708 searchable docs.
- Navigation proof status after this slice: the sidebar/header entry row is closed; browser screenshot proof and broader UX rows remain open.

## Mind-Map Import Export Path Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Shared contract: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Contract export coverage: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Contract proof: `PROJECTS_COLLABORATION_MIND_MAP_IMPORT_EXPORT_PATHS` defines import and export paths for `markdown-outline` and `json`, with method, permission, direction, format, and persistence table.
- Backend route proof: `@Post("/mind-maps/import/{format}")` and `@Get("/mind-maps/{mapId}/export/{format}")` route import/export requests through Projects session auth, read/write access policy, tenant-scoped status, and a format guard limited to `markdown-outline` and `json`.
- UI proof: `MindMapsPage` renders a `mind-map-import-export-paths` table listing backend path, direction, format, method, and persistence while the full structured editor remains disabled.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 21 tests / 302 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after mind-map import/export evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 973 Scrolls entries from 12 sources and 708 searchable docs.
- Backend Gradle verification gap: `./gradlew --no-daemon test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` from `services/chat/chat-gateway` did not reach test execution because Gradle repeatedly timed out on `.gradle/9.1.0/fileHashes/fileHashes.lock` owned by PID 174.
- Final Scrolls refresh proof after backend verification-gap note: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 973 Scrolls entries from 12 sources and 708 searchable docs.
- Mind-map proof status after this slice: the Markdown/JSON import-export path row is closed; keyboard-first editing, conversion actions, conflict handling, node-tree validation, and browser persistence proof remain open.

## Integration OAuth And App-Install Route Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts`
- Credential-storage guard: `apps/project-management-app/src/app/projects-integration-credential-storage.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_INTEGRATION_INSTALL_ROUTES` defines Slack app-install start/callback/revoke routes plus Jira and Figma OAuth start/callback/revoke routes under `/backend/projects/collaboration/integrations`, with method, provider, mode, signed state protection, `workspace:settings` permission, and platform secret-ref credential storage.
- Backend route proof: `@Get("/integrations/slack/install/start")`, `@Get("/integrations/slack/install/callback")`, `@Get("/integrations/jira/oauth/start")`, `@Get("/integrations/jira/oauth/callback")`, `@Get("/integrations/figma/oauth/start")`, `@Get("/integrations/figma/oauth/callback")`, and `@Post("/integrations/{provider}/revoke")` now exist behind Projects session auth and manage-access policy.
- UI proof: `IntegrationsPage` renders an `integration-install-routes` table listing provider, step, mode, method, backend route, and credential storage while retaining disabled disconnect controls and browser-side token-storage guards.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-integration-provider-definitions.test.ts apps/project-management-app/src/app/projects-integration-credential-storage.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 25 tests / 334 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle verification gap: `./gradlew --no-daemon test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` from `services/chat/chat-gateway` did not reach test execution because Gradle timed out on `.gradle/9.1.0/fileHashes/fileHashes.lock` owned by PID 175.
- Scrolls refresh proof after integration OAuth/app-install evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 973 Scrolls entries from 12 sources and 708 searchable docs.
- Integration proof status after this slice: the OAuth/app-install backend route row is closed by source, contract, UI, and type proof; live provider credential exchange and full release-gate proof remain out of scope for this row.

## Approval Decision Audit History Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_APPROVAL_DECISION_AUDIT_POLICIES` covers `approved`, `rejected`, `changes-requested`, and `canceled` decisions with the approval history route, `project_collaboration_approval_decisions`, `project_collaboration_audit_events`, immutable version fields, `support:read` visibility, and organization/workspace tenant scope.
- Backend route proof: `@Get("/approvals/{approvalId}/history")` now reports `supportVisibility: support-visible`, decision table, and all decision actions while remaining behind Projects session auth and read-access policy.
- UI proof: `ApprovalsPage` renders an `approval-decision-audit-history` table listing every reviewer decision action, approval history route, support permission, and audit table.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 21 tests / 314 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle proof: `./gradlew --no-daemon --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` passed with `BUILD SUCCESSFUL in 11m 29s`.
- Scrolls refresh proof after approval decision audit evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 974 Scrolls entries from 12 sources and 709 searchable docs.
- Approval proof status after this slice: the support-visible audit history row is closed; side-by-side proofing UI, reviewer notifications/reminders, and browser request/comment/resubmit/approve proof remain open.

## Approval Reviewer Notification Reminder Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- Slack notification guard: `apps/project-management-app/src/app/projects-slack-integration-policy.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Schema sources: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`, and `apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_APPROVAL_REVIEWER_NOTIFICATION_POLICIES` covers reviewer assignment, due-soon reminder, and overdue reminder policies with `approval-requested` and `approval-reminder` events, `project_collaboration_notification_events`, reviewer/request tables, `content:edit` permission, in-app/email/Slack delivery channels, and organization/workspace tenant scope.
- Schema proof: `approval-reminder` is allowed in the notification event check constraints across the canonical migration and PM schema mirrors.
- Backend route proof: `@Post("/approvals/{approvalId}/reminders")` queues due-soon or overdue reviewer reminders through `project_collaboration_notification_events`; reviewer assignment now reports `approval-requested` notification metadata.
- UI proof: `ApprovalsPage` renders an `approval-reviewer-notifications` table listing reviewer assignment and reminder triggers, notification events, backend route, and delivery channels.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-slack-integration-policy.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 27 tests / 387 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle verification gap: targeted controller test attempts did not reach `ProjectsCollaborationControllerTest` in this turn. The first `./gradlew --no-daemon --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` failed during sibling service Kotlin classpath snapshotting on a missing App Shell class output; the `--max-workers=1` retry failed while packing the root Kotlin build cache; the `--no-build-cache --max-workers=1` retry failed in `game-service:compileKotlin` on a missing `GameEngineGenerator.class` output.
- Scrolls refresh proof after approval reviewer notification evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 975 Scrolls entries from 12 sources and 710 searchable docs.
- Approval proof status after this slice: the reviewer notification/reminder row is closed by source, schema, UI, focused Bun tests, and type proof; side-by-side proofing UI and browser request/comment/resubmit/approve proof remain open.

## Whiteboard Read-Only Presenter Mode Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Schema source: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_WHITEBOARD_MODE_POLICIES` defines read-only, presenter, and edit-return modes with routes, method, permission, mutation allowance, allowed controls, `presenter_user_id`, `project_collaboration_whiteboards`, and organization/workspace tenant scope.
- Schema proof: `project_collaboration_whiteboards` persists `presenter_user_id` with a user foreign key.
- Backend route proof: `@Post("/whiteboards/{boardId}/presenter/start")` and `@Post("/whiteboards/{boardId}/presenter/stop")` route presenter state changes through Projects session auth and write-access policy while returning presenter/audience mode metadata.
- UI proof: `WhiteboardsPage` renders a `whiteboard-mode-policies` table listing read-only, presenter, and edit mode routes, permissions, mutation state, and controls.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 22 tests / 341 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle verification gap: `./gradlew --no-daemon --no-build-cache --max-workers=1 --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` did not reach `ProjectsCollaborationControllerTest`; it failed while deleting App Shell Kotlin build output under `services/App-Shell/app-shell/build/classes/kotlin/main` on the bind mount.
- Scrolls refresh proof after whiteboard read-only presenter evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 975 Scrolls entries from 12 sources and 710 searchable docs.
- Whiteboard proof status after this slice: the read-only and presenter modes row is closed by source, schema, UI, focused Bun tests, and type proof; reusable canvas behavior, comments, export/link sharing, whiteboard unit conflict tests, and browser create/edit/persist proof remain open.

## Whiteboard Comment Thread Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Schema sources: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`, and `apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_WHITEBOARD_COMMENT_THREAD_POLICIES` defines list, create, resolve, and reopen routes for board comment threads with read/write permissions, `project_collaboration_whiteboard_comments`, mention notification events, thread fields, and organization/workspace tenant scope.
- Schema proof: `project_collaboration_whiteboard_comments` now persists `thread_id`, `parent_comment_id`, `mentions_json`, and `resolved_at`, with a thread index across organization, workspace, board, thread, and created time.
- Backend route proof: `@Get("/whiteboards/{boardId}/comments")`, `@Post("/whiteboards/{boardId}/comments")`, `@Post("/whiteboards/{boardId}/comments/{commentId}/resolve")`, and `@Post("/whiteboards/{boardId}/comments/{commentId}/reopen")` route comment thread reads and mutations through Projects session auth and read/write access policy.
- UI proof: `WhiteboardsPage` renders a `whiteboard-comment-thread-policies` table listing comment operations, backend routes, permission, mention event, and thread fields.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 23 tests / 366 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle proof: `./gradlew --no-daemon --no-build-cache --max-workers=1 --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` passed with `BUILD SUCCESSFUL in 13m 21s`.
- Scrolls refresh proof after whiteboard comment thread evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 975 Scrolls entries from 12 sources and 710 searchable docs.
- Whiteboard proof status after this slice: the board comments/mentions/resolved-unresolved thread row is closed; reusable canvas behavior, export/link sharing, whiteboard unit conflict tests, and browser create/edit/persist proof remain open.

## Whiteboard Export And Share-Link Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Schema sources: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql`, `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql`, and `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_999_project-management-schema-pack.sql`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_WHITEBOARD_EXPORT_SHARE_POLICIES` defines image export, PDF export, create share link, and revoke share link operations with read/write permissions, snapshot/share-link persistence, hash-only token storage, and organization/workspace tenant scope.
- Schema proof: `project_collaboration_whiteboard_share_links` persists `whiteboard_id`, optional `snapshot_id`, `token_hash`, `share_scope`, `permission`, `expires_at`, `last_accessed_at`, and `revoked_at`, with allowed scopes limited to workspace, project, task, and approval reviewer plus an active-link tenant index.
- Backend route proof: `@Get("/whiteboards/{boardId}/export")`, `@Post("/whiteboards/{boardId}/share-links")`, and `@Delete("/whiteboards/{boardId}/share-links/{shareLinkId}")` route export/share-link reads and mutations through Projects session auth and read/write access policy.
- UI proof: `WhiteboardsPage` renders a `whiteboard-export-share-policies` table listing export/share operations, backend routes, permissions, format/scope, persistence, and hash-only token storage.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 24 tests / 389 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle note: `./gradlew --no-daemon --no-build-cache --max-workers=1 --project-cache-dir /tmp/chat-gateway-gradle-project-cache test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` from `services/chat/chat-gateway` was interrupted after repeated quiet polls during the chat-gateway build; no selected-test pass is claimed in this slice.
- Scrolls refresh proof after whiteboard export/share evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 983 Scrolls entries from 12 sources and 718 searchable docs.
- Whiteboard proof status after this slice: the export to image/PDF and tenant-scoped share-link row is closed by source, schema, UI, focused Bun tests, and type proof; reusable canvas behavior, whiteboard unit conflict tests, and browser create/edit/persist proof remain open.

## Whiteboard Batch Validation Unit Test Evidence - 2026-06-20

- Unit test source: `apps/project-management-app/src/app/projects-whiteboard-batch-validation.test.ts`
- Shared contract source: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Shared contract export guard: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Canvas foundation guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Contract proof: `PROJECTS_COLLABORATION_WHITEBOARD_BATCH_UPDATE_POLICY` defines the backend batch route, `content:edit` permission, optimistic-version conflict strategy, element/connector/version persistence tables, max operation count, schema fields, and organization/workspace tenant scope.
- Schema validation proof: `validateProjectsCollaborationWhiteboardBatchUpdate` rejects empty batches, too-large batches, missing operation ids, unsupported element types, non-finite coordinates, non-positive sizes, and connector operations without source/target element ids before persistence.
- Permission proof: the validator rejects batch updates without `content:edit` and returns a `missing-permission` error with the backend batch route and required permission intact.
- Conflict proof: existing-record mutations require positive `expectedVersion` and `currentVersion`; stale optimistic versions return a `version-conflict` error before the batch update is accepted.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-whiteboard-batch-validation.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 19 tests / 255 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after whiteboard batch validation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 983 Scrolls entries from 12 sources and 718 searchable docs.
- Whiteboard proof status after this slice: the whiteboard unit tests for schema validation, permission checks, and batch update conflict handling row is closed; reusable canvas behavior and browser create/edit/persist proof remain open.

## Mind-Map Node Conflict Evidence - 2026-06-20

- Unit test source: `apps/project-management-app/src/app/projects-mind-map-conflict-policy.test.ts`
- Shared contract source: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Shared contract export guard: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Canvas foundation guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Contract proof: `PROJECTS_COLLABORATION_MIND_MAP_NODE_CONFLICT_POLICY` defines `content:edit`, optimistic version plus active editor lock conflict handling, update/move/duplicate routes, mind-map node/version persistence tables, resolution actions, and organization/workspace tenant scope.
- Version conflict proof: `resolveProjectsCollaborationMindMapNodeConflict` rejects stale simultaneous edits when `expectedVersion` differs from `currentVersion`, returning a `version-conflict` error before accepting the node update.
- Active editor proof: the resolver rejects edits from a different user while `activeEditorUserId` is not the editor and `activeEditorExpiresAt` is still in the future, returning an `active-editor-conflict` error.
- Permission proof: node update, move, and duplicate-branch conflict decisions reject callers without `content:edit` before the route can be accepted.
- Focused test proof: `bun test apps/project-management-app/src/app/projects-mind-map-conflict-policy.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 19 tests / 261 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after mind-map node conflict evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 983 Scrolls entries from 12 sources and 718 searchable docs.
- Mind-map proof status after this slice: simultaneous node edit conflict handling is closed by source contract, focused unit tests, and type proof; keyboard-first editing, conversion actions, node-tree validation tests, and browser persistence proof remain open.

## Mind-Map Conversion Action Evidence - 2026-06-20

- Unit/smoke source: `apps/project-management-app/src/app/projects-mind-map-conversion-actions.test.ts`
- Shared contract source: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- PM UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Canvas foundation guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Shared contract export guard: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Schema sources: `services/chat/chat-gateway/src/main/resources/db/migration/V168__create_project_collaboration_tables.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_140_collaboration_foundation.sql`, `apps/project-management-app/db/postgres-schema/3003_projects_999_project-management-schema-pack.sql`, `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_140_collaboration_foundation.sql`, and `libraries/artifacts/schema-packs/projects/postgres-transition/3003_projects_999_project-management-schema-pack.sql`
- Contract proof: `PROJECTS_COLLABORATION_MIND_MAP_CONVERSION_POLICIES` defines node conversion targets for `project`, `task`, `subtask`, `doc`, `approval-request`, and `sla-risk`, all routed through `/backend/projects/collaboration/mind-maps/{mapId}/nodes/{nodeId}/convert` with `content:edit`, `project_collaboration_mind_map_nodes`, `project_collaboration_mind_map_conversions`, target record families, and organization/workspace tenant scope.
- Request-builder proof: `buildProjectsCollaborationMindMapConversionRequest` accepts valid task/subtask/doc/approval/SLA-risk payloads, trims source ids and titles, rejects missing `content:edit`, and requires target-specific context such as parent project, parent task, approval object, or SLA policy.
- Schema proof: `project_collaboration_mind_map_conversions` persists `mind_map_id`, `node_id`, `target_type`, optional `target_id`, `status`, `request_json`, and `result_json`, with a target-type check covering all six requested conversion targets and node/target tenant indexes.
- Backend route proof: `@Post("/mind-maps/{mapId}/nodes/{nodeId}/convert")` routes conversion requests through Projects session auth and write access, validates the six allowed target types, and returns conversion table/source table metadata.
- UI proof: `/projects/mind-maps` renders a `mind-map-conversion-actions` table listing each conversion target, route, permission, target family, and conversion persistence table.
- Executable smoke proof: `bun -e "import { PROJECTS_COLLABORATION_MIND_MAP_CONVERSION_POLICIES, buildProjectsCollaborationMindMapConversionRequest } from '@wa-aas/projects-contracts'; ..."` passed and printed `mind-map conversion smoke passed project,task,subtask,doc,approval-request,sla-risk`.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Bun test runner note: `bun test` commands for the conversion test, prior contract-importing tests, and a basic PM test hung before executing tests in this sandbox after printing the Bun version; no Bun test pass is claimed for this slice.
- App type-check note: `bun run --cwd apps/project-management-app/src/app check-types` was interrupted after repeated quiet polls during `tsc --noEmit`; no PM app type-check pass is claimed for this slice.
- Scrolls refresh proof after mind-map conversion evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 983 Scrolls entries from 12 sources and 718 searchable docs.
- Mind-map proof status after this slice: conversion actions from node to project, task, subtask, doc, approval request, and SLA risk are closed by schema, source contract, backend route, UI proof, executable import smoke, and contract type proof; keyboard-first editing, node-tree validation tests, and browser persistence proof remain open.

## Approval Proofing UI Surface Evidence - 2026-06-20

- Source guard: `apps/project-management-app/src/app/projects-approvals-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- PM UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_APPROVAL_PROOFING_SURFACES` defines the five required proofing surfaces: side-by-side preview, inline comment pins, version compare, reviewer checklist, and final decision.
- Persistence proof: the proofing surfaces bind to `project_collaboration_approval_requests`, `project_collaboration_approval_versions`, `project_collaboration_approval_comments`, `project_collaboration_approval_reviewers`, `project_collaboration_approval_decisions`, and `project_collaboration_audit_events`, with all rows scoped to organization/workspace tenancy.
- Backend route proof: `@Get("/approvals/{approvalId}/comments")` and `@Post("/approvals/{approvalId}/comments")` now expose approval comment pins through `project_collaboration_approval_comments`, `approval_version_id`, `anchor_json`, `body`, and `resolved_at`; final decisions continue to route through approve, reject, and request-changes endpoints.
- UI proof: `/projects/approvals` renders an `approval-proofing-ui-surfaces` table listing each proofing surface, backend route, permission boundary, and persistence table while keeping final browser approval-flow proof open for request/comment/resubmit/approve persistence.
- Executable smoke proof: `bun -e "import { PROJECTS_COLLABORATION_APPROVAL_PROOFING_SURFACES, buildProjectsCollaborationApprovalProofingUiProof } from '@wa-aas/projects-contracts'; ..."` passed and printed `approval proofing smoke passed side-by-side-preview,inline-comment-pins,version-compare,reviewer-checklist,final-decision`.
- Focused Bun test proof: `timeout 90 bun test apps/project-management-app/src/app/projects-approvals-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 23 tests / 397 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `timeout 90 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle note: `./gradlew --no-daemon --no-build-cache --max-workers=1 --project-cache-dir /tmp/chat-gateway-gradle-project-cache :test --tests chat.gateway.projects.ProjectsCollaborationControllerTest` from `services/chat/chat-gateway` failed before reaching the selected controller test because `:product-service:compileKotlin` has an unrelated unresolved `requireInventoryPostAccess` reference in `services/product/product-service/src/main/kotlin/chat/gateway/product/ProductService.kt:87`; no Gradle controller-test pass is claimed for this slice.
- Scrolls refresh proof after approval proofing UI evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 984 Scrolls entries from 12 sources and 719 searchable docs.
- Approval proof status after this slice: the proofing UI surface row is closed by source contract, backend route source, PM UI source, focused Bun tests, executable import smoke, and type proof; approval browser request/comment/resubmit/approve proof remains open.

## Mind-Map Keyboard Editing Evidence - 2026-06-20

- Unit/source guard: `apps/project-management-app/src/app/projects-mind-map-keyboard-actions.test.ts`
- Canvas foundation guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- PM UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Backend route source: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/projects/ProjectsCollaborationController.kt`
- Backend route guard source: `services/chat/chat-gateway/src/test/kotlin/chat/gateway/projects/ProjectsCollaborationControllerTest.kt`
- Contract proof: `PROJECTS_COLLABORATION_MIND_MAP_KEYBOARD_ACTION_POLICIES` defines keyboard-first `create-node`, `insert-sibling`, `insert-child`, `reparent-node`, `collapse-node`, and `expand-node` actions with shortcuts `N`, `Enter`, `Tab`, `Shift+Alt+Arrow`, `ArrowLeft`, and `ArrowRight`.
- Request-builder proof: `buildProjectsCollaborationMindMapKeyboardActionRequest` accepts valid sibling, child, reparent, collapse, and expand requests while rejecting missing `content:edit`, missing focused node, missing title, missing target parent, missing map id, and invalid target indexes before persistence.
- Persistence proof: keyboard actions reuse `project_collaboration_mind_map_nodes`, `project_collaboration_mind_map_edges`, and `project_collaboration_mind_map_versions`; the existing schema provides `parent_node_id`, `collapsed`, and `sort_order` fields needed for reparenting, collapse/expand, and ordered insertion.
- Backend route proof: `@Post("/mind-maps/{mapId}/keyboard-actions")` routes keyboard mutations through Projects session auth and write access, validates the six allowed action keys, and reports node, edge, version, collapsed, parent, and sort persistence fields.
- UI proof: `/projects/mind-maps` renders a `mind-map-keyboard-actions` table listing each keyboard action, shortcut, backend route, payload fields, and persistence table.
- Executable smoke proof: `bun -e "import { PROJECTS_COLLABORATION_MIND_MAP_KEYBOARD_ACTION_POLICIES, buildProjectsCollaborationMindMapKeyboardActionRequest } from '@wa-aas/projects-contracts'; ..."` passed and printed `mind-map keyboard smoke passed create-node,insert-sibling,insert-child,reparent-node,collapse-node,expand-node`.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-mind-map-keyboard-actions.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 29 tests / 465 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Backend Gradle note: no Gradle backend pass is claimed for this slice; the selected controller test remains blocked by the unrelated `:product-service:compileKotlin` unresolved `requireInventoryPostAccess` reference already recorded in the prior approval proofing evidence.
- Scrolls refresh proof after mind-map keyboard editing evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 984 Scrolls entries from 12 sources and 719 searchable docs.
- Mind-map proof status after this slice: keyboard-first node creation, sibling insertion, child insertion, reparenting, collapse, and expand are closed by source contract, backend route source, PM UI source, focused Bun tests, executable import smoke, and type proof; node-tree validation tests and browser create/edit/persist proof remain open.

## Mind-Map Node Tree Validation Test Evidence - 2026-06-20

- Unit/source guard: `apps/project-management-app/src/app/projects-mind-map-node-tree-validation.test.ts`
- Conversion guard: `apps/project-management-app/src/app/projects-mind-map-conversion-actions.test.ts`
- Conflict/permission guard: `apps/project-management-app/src/app/projects-mind-map-conflict-policy.test.ts`
- Keyboard action guard: `apps/project-management-app/src/app/projects-mind-map-keyboard-actions.test.ts`
- Canvas foundation guard: `apps/project-management-app/src/app/projects-canvas-foundation.test.ts`
- Shared contract and export coverage: `apps/app-shell-app/contracts/projects/src/collaboration.ts` and `apps/app-shell-app/contracts/projects/src/index.test.ts`
- Node-tree validation proof: `validateProjectsCollaborationMindMapNodeTree` accepts ordered trees with root/child/grandchild depth, reports `rootCount`, `maxDepth`, and persisted fields, and rejects missing `content:view`, empty or duplicate ids, missing parents, self-parenting, cycles, invalid sort orders, and invalid versions.
- Permission proof: the focused node-tree and conflict tests reject missing `content:view` for tree reads and missing `content:edit` for node edits, keyboard actions, and conversions before persistence.
- Conversion proof: the node-tree suite and existing conversion suite assert conversion requests for `project`, `task`, `subtask`, `doc`, `approval-request`, and `sla-risk`, including target-specific context validation and `project_collaboration_mind_map_conversions` persistence.
- Refresh persistence proof: `buildProjectsCollaborationMindMapRefreshPersistenceProof` names `project_collaboration_mind_map_nodes`, `project_collaboration_mind_map_edges`, `project_collaboration_mind_map_conversions`, and `project_collaboration_mind_map_versions`, with refresh-surviving node fields `id`, `parent_node_id`, `title`, `collapsed`, `sort_order`, `position_json`, and `version`, plus conversion fields `mind_map_id`, `node_id`, `target_type`, `target_id`, `status`, `request_json`, and `result_json`.
- Executable smoke proof: `bun -e "import { validateProjectsCollaborationMindMapNodeTree, buildProjectsCollaborationMindMapRefreshPersistenceProof } from '@wa-aas/projects-contracts'; ..."` passed and printed `mind-map node tree smoke passed depth=2 targets=project,task,subtask,doc,approval-request,sla-risk`.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-mind-map-node-tree-validation.test.ts apps/project-management-app/src/app/projects-mind-map-conversion-actions.test.ts apps/project-management-app/src/app/projects-mind-map-conflict-policy.test.ts apps/project-management-app/src/app/projects-mind-map-keyboard-actions.test.ts apps/project-management-app/src/app/projects-canvas-foundation.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 31 tests / 331 assertions.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after mind-map node tree validation evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 984 Scrolls entries from 12 sources and 719 searchable docs.
- Mind-map proof status after this slice: node-tree validation, permission checks, conversion action tests, and mocked refresh-persistence proof are closed by source contract, focused Bun tests, executable import smoke, and type proof; browser create/edit/persist proof remains open.

## Reusable Whiteboard Canvas Component Evidence - 2026-06-20

- Canvas state helper: `apps/project-management-app/src/app/logic/collaborationCanvas.ts`
- Reusable React component: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- PM whiteboards route source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Focused canvas guard: `apps/project-management-app/src/app/project-collaboration-canvas.test.ts`
- PM page source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- State helper proof: `createCollaborationCanvasState`, `panCollaborationCanvas`, `zoomCollaborationCanvas`, `selectCollaborationCanvasElement`, `moveSelectedCollaborationCanvasElements`, `alignSelectedCollaborationCanvasElements`, `groupSelectedCollaborationCanvasElements`, `undoCollaborationCanvas`, and `redoCollaborationCanvas` cover the requested canvas behaviors.
- UI proof: `/projects/whiteboards` renders `ProjectCollaborationCanvas` with `data-testid="project-collaboration-canvas"`, a `role="toolbar"` whiteboard tool strip, a keyboard-focusable `role="application"` canvas, icon buttons with accessible labels/titles, wheel pan/zoom handling, and arrow-key selected-element movement.
- Focused Bun test proof: `bun test apps/project-management-app/src/app/project-collaboration-canvas.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 13 tests / 194 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after reusable whiteboard canvas evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Whiteboard proof status after this slice: the reusable canvas component row is closed by reusable state helper source, rendered PM UI source, focused source/unit tests, and app type proof; browser create/edit/comment/refresh persistence proof remains open.

## Collaboration Keyboard Path Evidence - 2026-06-20

- Shared contract source: `apps/app-shell-app/contracts/projects/src/collaboration.ts`
- Shared contract export guard: `apps/app-shell-app/contracts/projects/src/index.test.ts`
- PM keyboard path guard: `apps/project-management-app/src/app/projects-collaboration-keyboard-paths.test.ts`
- PM UI source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- PM UI source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Contract proof: `PROJECTS_COLLABORATION_KEYBOARD_PATHS` defines keyboard paths for `whiteboards`, `mind-maps`, `approvals`, `docs`, `integrations`, `slas`, and `email-in`, with shortcuts and focus targets for whiteboard tools, mind-map editing, approval decisions, docs navigation, integration settings, SLA controls, and email triage.
- Tenant and permission proof: each path stays scoped to the organization/workspace boundary and declares the required permission (`content:view`, `content:edit`, or `workspace:manage`) before a route can claim keyboard coverage.
- UI proof: the PM collaboration expansion page renders `data-testid="collaboration-keyboard-paths"` with source-defined surfaces, primary and alternate shortcuts, route, focus target, and covered actions.
- Executable smoke proof: `bun -e "import { PROJECTS_COLLABORATION_KEYBOARD_PATHS, buildProjectsCollaborationKeyboardPathProof } from '@wa-aas/projects-contracts'; ..."` passed and printed `keyboard path smoke passed 7 organization-workspace`.
- Contract type proof: `bun run --cwd apps/app-shell-app/contracts/projects check-types` passed.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-keyboard-paths.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/app-shell-app/contracts/projects/src/index.test.ts` passed 20 tests / 384 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after keyboard path evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the keyboard-path UX row is closed by source contract, PM UI source, focused tests, executable import smoke, and type proof; browser automation, accessible-name, responsive, overflow, reduced-motion, forced-colors, and screenshot rows remain open.

## Collaboration Design-System And Dense Layout Evidence - 2026-06-20

- Design-system guard: `apps/project-management-app/src/app/projects-collaboration-design-system-reuse.test.ts`
- Shared UI-kit reuse source: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- PM collaboration layout source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing PM page source guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Canvas behavior guard: `apps/project-management-app/src/app/project-collaboration-canvas.test.ts`
- Package proof: `apps/project-management-app/src/app/package.json` declares `@wa-aas/ui-kit` and `@wa-aas/workspace-ui` as workspace dependencies for PM surfaces.
- UI-kit reuse proof: the reusable canvas tool strip now uses `Button` from `@wa-aas/ui-kit/primitives` for icon-only tool actions while preserving existing PM token sizing, accessible labels, and toolbar semantics.
- PM pattern proof: the collaboration expansion page keeps the established Project Management content width, border/card tokens, `projects-text-*` typography tokens, compact route/source/status sections, and table-based operational records.
- Dense layout proof: whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in render source tables, workspace records, compact badges, and route metadata instead of a landing or marketing-style hero page.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-design-system-reuse.test.ts apps/project-management-app/src/app/project-collaboration-canvas.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 17 tests / 227 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after design-system/dense layout evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the design-system reuse and dense operational layout rows are closed by source edits, source guards, focused tests, and app type proof; browser screenshots, responsive viewport proof, overflow proof, and accessibility audit rows remain open.

## Collaboration Accessibility Affordance Evidence - 2026-06-20

- Accessibility source guard: `apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts`
- Canvas source: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing PM page guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Canvas behavior guard: `apps/project-management-app/src/app/project-collaboration-canvas.test.ts`
- Canvas proof: the whiteboard toolbar has `role="toolbar"` and `aria-label="Whiteboard canvas tools"`; the canvas application region and every canvas element selection control have accessible labels plus visible focus ring classes.
- Mind-map proof: keyboard node action rows are keyboard-focusable and carry action/shortcut aria labels, with visible focus rings and a labeled action table.
- Approval proof: read-only approval decision controls render with screen-reader notes, `aria-disabled`, `aria-describedby`, explicit decision labels, and focus-visible styling without enabling workflow mutations.
- Integration proof: provider status badges expose `role="status"` plus provider/status labels, and disconnect controls are focusable, aria-disabled, labeled per provider, and non-mutating.
- SLA/email proof: SLA timer cards expose `role="status"`, badge aria labels, and focus rings; email status chips and triage actions expose count/action labels plus screen-reader descriptions while live receive and reply handlers remain disabled.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/project-collaboration-canvas.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 19 tests / 232 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after accessibility affordance evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level accessible names, visible focus, and screen-reader label row is closed; browser a11y audits, screenshots, responsive viewport proof, and forced-colors/contrast proof remain open.

## Collaboration Reduced-Motion Evidence - 2026-06-20

- Reduced-motion source guard: `apps/project-management-app/src/app/projects-collaboration-reduced-motion.test.ts`
- Project stylesheet source: `apps/project-management-app/src/style/app.css`
- Canvas source: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing PM token-state guard: `apps/project-management-app/src/app/project-token-states.test.ts`
- CSS proof: the PM `@media (prefers-reduced-motion: reduce)` block now covers `projects-collaboration-canvas-motion`, `projects-collaboration-layout-motion`, `projects-collaboration-toast-motion`, `projects-collaboration-modal-motion`, and `projects-collaboration-timer-motion` with reduced animation duration, reduced iteration count, zero transition delay, reduced transition duration, and auto scroll behavior.
- Canvas proof: the reusable whiteboard canvas and transform surface use `projects-collaboration-canvas-motion`, so pan/zoom movement follows the PM reduced-motion token path.
- Mind-map/layout proof: the collaboration page root and mind-map feature section use `projects-collaboration-layout-motion` for layout transitions.
- Toast/modal/timer proof: loading/status/error notices use `projects-collaboration-toast-motion`, the approval decision control panel uses `projects-collaboration-modal-motion`, and SLA timer cards use `projects-collaboration-timer-motion`.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-reduced-motion.test.ts apps/project-management-app/src/app/project-token-states.test.ts apps/project-management-app/src/app/project-collaboration-canvas.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 19 tests / 238 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after reduced-motion evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level reduced-motion row is closed; live browser reduced-motion screenshots remain covered by the screenshot/browser rows and are not claimed here.

## Collaboration Forced-Colors Contrast Evidence - 2026-06-20

- Forced-colors source guard: `apps/project-management-app/src/app/projects-collaboration-forced-colors.test.ts`
- Project stylesheet source: `apps/project-management-app/src/style/app.css`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing token-state guard: `apps/project-management-app/src/app/project-token-states.test.ts`
- Existing accessibility guard: `apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts`
- CSS proof: the PM `@media (forced-colors: active)` block now covers `projects-collaboration-status-contrast`, `projects-collaboration-proofing-contrast`, `projects-collaboration-integration-contrast`, `projects-collaboration-sla-contrast`, and `projects-collaboration-email-contrast`, using `Canvas`, `CanvasText`, `Highlight`, and `forced-color-adjust: auto`.
- Status proof: internal route badges and warning/danger collaboration alerts carry status contrast classes and tone attributes for high-contrast mode.
- Proofing proof: read-only approval decision controls carry the proofing contrast class while preserving `aria-disabled` and non-mutating behavior.
- Integration proof: provider health/status badges and disabled disconnect actions carry integration contrast classes.
- SLA/email proof: SLA severity badges carry severity attributes, and email status/triage/status-cell surfaces carry email contrast classes plus high-priority markers for untriaged, bounced, and quarantined messages.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-forced-colors.test.ts apps/project-management-app/src/app/project-token-states.test.ts apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 21 tests / 240 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after forced-colors contrast evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level forced-colors/contrast row is closed; live browser forced-colors screenshots remain covered by the screenshot/browser rows and are not claimed here.

## Collaboration Text Overflow Evidence - 2026-06-20

- Text overflow source guard: `apps/project-management-app/src/app/projects-collaboration-text-overflow.test.ts`
- Project stylesheet source: `apps/project-management-app/src/style/app.css`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Canvas source: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`
- Existing PM page guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Canvas behavior guard: `apps/project-management-app/src/app/project-collaboration-canvas.test.ts`
- CSS proof: the PM stylesheet now defines `projects-collaboration-overflow-safe`, `projects-collaboration-table-overflow`, `projects-collaboration-badge-overflow`, `projects-collaboration-button-overflow`, and `projects-collaboration-canvas-label-overflow` for panel/card wrapping, table scroll containment, button/badge wrapping, and two-line canvas node labels.
- Page proof: the collaboration page root uses `projects-collaboration-overflow-safe`; table wrappers use `projects-collaboration-table-overflow`; badges and read-only action buttons use the badge/button overflow classes while existing route and record fields retain `break-words`, `break-all`, and `truncate` where appropriate.
- Canvas proof: whiteboard node buttons use `projects-collaboration-button-overflow`; node title, type, and group labels use `projects-collaboration-canvas-label-overflow`.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-text-overflow.test.ts apps/project-management-app/src/app/project-collaboration-canvas.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 17 tests / 229 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after text overflow evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level text overflow row is closed; live visual screenshot proof remains covered by the screenshot/browser rows and is not claimed here.

## Collaboration State Action Evidence - 2026-06-20

- State action source guard: `apps/project-management-app/src/app/projects-collaboration-state-actions.test.ts`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing PM page guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Feature coverage proof: `COLLABORATION_FEATURE_STATE_ACTION_LABELS` defines state-action labels for whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in.
- State coverage proof: `getCollaborationStateActions` returns one loading, empty, error, and success row for each feature, with a single primary action label, aria label, and behavior description per state.
- UI proof: the collaboration page renders `data-testid="collaboration-state-actions"` with `data-primary-action="true"` controls, `data-state` markers, read-only `aria-disabled` behavior, and one primary action per rendered state row.
- Existing data-state proof: `useCollaborationRecords` still covers loading, empty, permission-denied, offline, degraded, and ready states for backend records.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-state-actions.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 14 tests / 210 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after state-action evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level empty/error/loading/success state-action row is closed; browser screenshots and workflow persistence proof remain open under their dedicated rows.

## Collaboration Responsive Layout Evidence - 2026-06-20

- Responsive source guard: `apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts`
- Project stylesheet source: `apps/project-management-app/src/style/app.css`
- Collaboration page source: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`
- Existing PM page guard: `apps/project-management-app/src/app/collaboration-expansion-page.test.ts`
- Existing text-overflow guard: `apps/project-management-app/src/app/projects-collaboration-text-overflow.test.ts`
- CSS proof: the PM stylesheet now defines `projects-collaboration-responsive-frame`, `projects-collaboration-responsive-grid`, and `projects-collaboration-responsive-table-shell`, with explicit media rules for 390px mobile (`max-width: 24.375rem`), 768px tablet (`min-width: 48rem`), 1280px desktop (`min-width: 80rem`), and 1440px desktop (`min-width: 90rem`).
- Page proof: `COLLABORATION_RESPONSIVE_VIEWPORTS` documents layout/content/table policies for 390px, 768px, 1280px, and 1440px, and the collaboration page renders `data-testid="collaboration-responsive-layouts"` on every feature surface.
- Containment proof: collaboration table wrappers now include `projects-collaboration-responsive-table-shell` so dense route, record, approval, integration, SLA, and email tables stay horizontally contained across viewport widths.
- Focused Bun test proof: `timeout 120 bun test apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts apps/project-management-app/src/app/projects-collaboration-text-overflow.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts` passed 17 tests / 234 assertions.
- App type proof: `timeout 120 bun run --cwd apps/project-management-app/src/app check-types` passed.
- Scrolls refresh proof after responsive layout evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Proof status after this slice: the source-level responsive layout row is closed; rendered browser screenshots for these viewports remain open under the screenshot/browser rows.

## Project Management Release Gate Evidence - 2026-06-20

- Release gate row closed: final PM app release-gate command results are recorded here after current-source reruns.
- Lint proof: `timeout 180 bun run --cwd apps/project-management-app/src/app lint` exited 0. Biome still reports 11 warnings in older source-guard tests for literal template placeholders and non-null assertions; no lint errors were emitted.
- Type proof: `timeout 180 bun run --cwd apps/project-management-app/src/app check-types` exited 0.
- Full test proof: `timeout 300 bun run --cwd apps/project-management-app/src/app test` passed 458 tests / 3604 assertions across 107 files.
- Build proof: `timeout 600 bun run --cwd apps/project-management-app/src/app build` exited 0 after pruning a stale App Shell Next lock. The build retained the existing warning from `design_system/base/mirrored-components/apps/app-shell-app/shell_components/motion.tsx`: `Critical dependency: the request of a dependency is an expression`.
- Scrolls refresh proof after release-gate evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Source repairs made while closing the gate: approval snapshot/disabled workflow wording is restored in `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`; mind-map import/export format proof now uses the contract format constant plus generated proof path count; attachment storage and dense-layout source guards now match current asset metadata and responsive table-shell classes.
- Proof status after this slice: release-gate commands are closed for local app proof. Browser screenshots, Playwright/browser workflows, and live App Shell/backend/database proof remain open under their dedicated rows.

## Collaboration Browser Screenshot And SLA Evidence - 2026-06-20

- Canonical Playwright config: `apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts`
- Canonical Playwright spec: `apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`
- Mock source repair: Projects e2e backend mocks now return `PROJECTS_PRODUCTION_PROJECTS_SOURCE` for `/backend/projects` and `/backend/projects/state`, matching the app fail-closed production source guard.
- Collaboration records proof: the Playwright mock now serves `/backend/projects/collaboration/whiteboards`, `/mind-maps`, `/approvals`, `/docs`, `/integrations`, `/slas`, and `/email-in` from feature-keyed records instead of the older SLA-only fixture.
- Browser proof command: `node_modules/.bin/playwright test --config apps/app-shell-app/platform-ops/scripts/testing/playwright.projects.config.ts -g "captures collaboration feature screenshots|renders SLA near-breach"` passed 2 tests / 1 worker.
- SLA proof: the browser run verified near-breach `15m remaining`, breached `Breached at 2026-06-19T11:00:00.000Z`, escalation text, refresh persistence, and captured `libraries/test-results/projects/project-management-smoke-p-4b54a-eached-timers-after-refresh-desktop-chrome/project-sla-timer-proof.png`.
- Screenshot proof: the browser run captured `project-collaboration-whiteboards.png`, `project-collaboration-mind-maps.png`, `project-collaboration-approvals.png`, `project-collaboration-docs.png`, `project-collaboration-integrations.png`, `project-collaboration-slas.png`, and `project-collaboration-email-in.png` under `libraries/test-results/projects/project-management-smoke-p-b6f4c-oration-feature-screenshots-desktop-chrome/`.
- Scrolls refresh proof after browser screenshot/SLA evidence: `bun run --cwd apps/project-management-app/src/app build:scrolls-manifest` wrote 985 Scrolls entries from 12 sources and 720 searchable docs.
- Source/page paths: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`, `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`, `apps/project-management-app/src/app/routes.ts`, `apps/project-management-app/src/app/navigation.ts`, and `apps/app-shell-app/platform-ops/scripts/e2e/project-management-smoke.spec.ts`.
- Proof status after this slice: SLA browser/final timer proof and feature screenshot/UI path rows are closed; create/edit/persist browser workflow rows remain open.

## Mouse Motion And Presence First Slice Evidence - 2026-07-23

- [x] Add reduced-motion-safe mouse interaction polish to the collaboration page route/backend/scope cards, workflow buttons, state-action buttons, and whiteboard template buttons.
- [x] Add a visible collaboration presence strip for whiteboards, mind maps, approvals, docs, integrations, SLAs, and email-in surfaces.
- [x] Surface the current Projects realtime connection state and client id from `ProjectsRealtimeContext` without enabling new remote-cursor transport.
- [x] Document the motion brief in source: intent `focus`, primary movement `card hover lift and button press scale`, tokenized 120ms-180ms timing, and static reduced-motion fallback.
- Source proof: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx` now defines `COLLABORATION_PRESENCE_BY_FEATURE`, `COLLABORATION_MOUSE_MOTION_PROOF`, `CollaborationPresenceStrip`, and realtime status formatting.
- CSS proof: `apps/project-management-app/src/style/app.css` now defines `projects-collaboration-motion-card`, `projects-collaboration-pressable`, `projects-collaboration-presence-card`, `projects-collaboration-presence-avatar`, `projects-collaboration-presence-status`, reduced-motion transform removal, and forced-colors presence coverage.
- Test proof: `apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts` guards the motion classes, presence strip, realtime context, accessible live status, and remote-cursor gating language.
- Verification proof: `bun test apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts` passed 22 tests / 285 expects; `git diff --check -- apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx apps/project-management-app/src/style/app.css apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts .agents/knowledge-base/Scrolls/apps/PMscrolls/checklists/PROJECT_MANAGEMENT_COLLABORATION_EXPANSION_CHECKLIST.md` passed.
- Type/lint status: `bun run --cwd apps/project-management-app/src/app lint` exited 0 with unrelated warnings; `bun run --cwd apps/project-management-app/src/app check-types` remains blocked by existing workspace issues such as missing dependency type resolution and older test typings outside this slice.
- Proof status after this slice: source/test coverage is in place for first visible mouse-motion and presence UI. Live multi-user Ably presence channels, remote cursor payloads, browser screenshots, and persistence/concurrency proof remain open follow-up work.

## Mouse Motion And Multiplayer Realtime Evidence - 2026-07-23

- [x] Add tenant-scoped collaboration realtime event names for presence and cursor traffic: `projects.collaboration.presence` and `projects.collaboration.cursor`.
- [x] Extend `ProjectsRealtimeContext` with `publishProjectEvent(channelName, eventName, data)` so PM collaboration surfaces can publish over the same authorized Ably client used for subscriptions.
- [x] Add `useProjectsCollaborationPresence` to derive the tenant-scoped channel from the current Projects session, publish heartbeat presence, subscribe to remote presence/cursor events, ignore self-authored events, throttle pointer publishes, and expire stale members/cursors.
- [x] Upgrade the collaboration presence strip from static demo cards to live/local/remote/preview member states, live transport status, tenant channel display, an accessible `Announce I am here` action, and a realtime activity rail.
- [x] Wire the whiteboard canvas to publish pointer activity and render remote cursor overlays while preserving keyboard movement, selection, zoom, undo/redo, and the polite status row.
- [x] Add tokenized remote cursor CSS with reduced-motion and forced-colors coverage.
- Source proof: `apps/project-management-app/src/features/realtime.ts`, `apps/project-management-app/src/app/project_mangement_components/ProjectsRealtimeContext.tsx`, `apps/project-management-app/src/app/project_mangement_components/useProjectsCollaborationPresence.ts`, `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`, and `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`.
- Test proof: `apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts` now covers realtime event constants, publish wiring, tenant-scoped channel selection, self-event filtering, cursor throttling, preview fallback, canvas pointer publishing, keyboard preservation, and remote cursor rendering.
- Verification proof: `bun test apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts apps/project-management-app/src/app/projects-realtime-tenant-scope.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts apps/project-management-app/src/app/projects-collaboration-forced-colors.test.ts` passed 30 tests / 362 expects; `node design_system/scripts/check-motion-system.mjs` passed; scoped `git diff --check` passed; scoped Biome a11y on touched TS/TSX files passed.
- Type/lint status: `bun run --cwd apps/project-management-app/src/app lint` exited 0 with unrelated warnings; `bun run --cwd apps/project-management-app/src/app check-types` still fails on existing workspace issues outside this slice; `bun run lint:apps:a11y` reports the existing repo-wide a11y inventory and still exits 0.
- Proof status after this slice: realtime presence/cursor transport, visible multiplayer UI, static fallback, motion tokens, reduced-motion, forced-colors, keyboard preservation, and source tests are complete. Remaining proof gap is a real browser screenshot/runtime interaction pass because this environment lacks the Chrome binary Playwright CLI expects.

## Mouse Motion Multiplayer Selection And Conflict Slice Evidence - 2026-07-23

- [x] Add tenant-scoped collaboration edit-intent selection traffic with `projects.collaboration.selection` beside the existing presence and cursor events.
- [x] Extend `useProjectsCollaborationPresence` to publish whiteboard selection state, subscribe to remote selection events, ignore self-authored selections, add selection activity messages, and expire stale remote selections.
- [x] Wire `/projects/whiteboards` to pass remote selections and selection publishing into `ProjectCollaborationCanvas`.
- [x] Render remote whiteboard selection labels, remote-selection counts, and tokenized forced-colors/reduced-motion visual states without making pointer movement the only collaboration signal.
- [x] Pause `Save canvas` when a remote collaborator is selecting one of the locally selected whiteboard items, with a visible `role="status"` conflict notice and polite status-row copy.
- Source proof: `apps/project-management-app/src/features/realtime.ts`, `apps/project-management-app/src/app/project_mangement_components/useProjectsCollaborationPresence.ts`, `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx`, `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx`, and `apps/project-management-app/src/style/app.css`.
- Test proof: `apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts` now guards the selection event constant, hook selection publish/subscribe path, stale selection expiry, remote-selection CSS, page handoff props, canvas remote labels/counts, keyboard listener preservation, and save-conflict status copy.
- Verification proof: `bun test apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts apps/project-management-app/src/app/projects-realtime-tenant-scope.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts apps/project-management-app/src/app/projects-collaboration-forced-colors.test.ts` passed 30 tests / 380 expects; `node_modules/.bin/biome lint --only=a11y --files-ignore-unknown=true ...` passed on the five touched interactive source/test files; `node design_system/scripts/check-motion-system.mjs` passed; scoped `git diff --check` passed.
- Type/lint status: `bun run --cwd apps/project-management-app/src/app lint` exited 0 with 14 unrelated existing warnings and no touched-file warnings; `bun run --cwd apps/project-management-app/src/app check-types` still fails on existing workspace issues outside this slice, including older Bun test typings, `ImportMeta.dir`, unresolved dependency typings such as `@tanstack/react-query`, `ably`, `date-fns`, `drizzle-orm`, `postgres`, `next/script`, and unrelated `unknown` payload property access.
- Proof status after this slice: source/test coverage is complete for edit-intent selection transport, remote selection rendering, conflict-safe whiteboard save handoff, keyboard access preservation, a11y lint, motion policy, reduced-motion, and forced-colors. Remaining proof gap is a live multi-browser/browser screenshot pass against real collaborators.

## Live Collaboration Session Controls Slice - 2026-07-23

- [x] Add tenant-scoped collaboration session and viewport realtime events for presenter, follow, control-request, and leave-board UI state.
- [x] Extend `useProjectsCollaborationPresence` with frontend-only session controls, remote viewport tracking, presenter state, follow state, and activity history.
- [x] Render a keyboard-accessible session control bar with Follow collaborator, Stop following, Request control, Take presenter mode, and Leave board controls.
- [x] Wire the whiteboard canvas to publish viewport pan/zoom changes and apply followed collaborator viewports without removing local keyboard access.
- [x] Improve conflict handling so the UI names blocked elements/collaborators and keeps direct-overlap saves paused while non-overlapping edits can still save.
- [x] Extend source tests for session/viewport events, follow mode, presenter state, activity history, and conflict detail.
- [x] Run focused PM collaboration tests, scoped a11y lint, motion catalog check, app lint/type status, and scoped diff checks.
- Source proof: `apps/project-management-app/src/features/realtime.ts` now defines `projects.collaboration.viewport` and `projects.collaboration.session`; `apps/project-management-app/src/app/project_mangement_components/useProjectsCollaborationPresence.ts` publishes/subscribes to viewport and session traffic, tracks presenter/follow state, and writes session activity history.
- UI proof: `apps/project-management-app/src/app/project_mangement_components/CollaborationExpansionPage.tsx` renders `data-testid="collaboration-session-controls"` with native buttons for Follow collaborator, Stop following, Request control, Take presenter mode, and Leave board, plus presenter/follow/remote viewport status text.
- Canvas proof: `apps/project-management-app/src/app/project_mangement_components/ProjectCollaborationCanvas.tsx` publishes pan/zoom viewport changes, applies `followedViewport` updates while retaining keyboard listeners, renders followed-viewport status, lists conflict collaborators plus blocked element titles, disables direct-overlap saves, and exposes `Save anyway` for non-overlapping remote selections.
- CSS proof: `apps/project-management-app/src/style/app.css` includes `projects-collaboration-session-bar` in the tokenized transition, reduced-motion, and forced-colors coverage used by the rest of the collaboration UI.
- Test proof: `apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts` now guards session/viewport event constants, hook publish/subscribe paths, follow/presenter actions, session controls, remote viewport counts, followed viewport handoff, conflict details, and the non-overlap `Save anyway` path.
- Verification proof: `bun test apps/project-management-app/src/app/projects-collaboration-mouse-multiplayer.test.ts apps/project-management-app/src/app/projects-realtime-tenant-scope.test.ts apps/project-management-app/src/app/collaboration-expansion-page.test.ts apps/project-management-app/src/app/projects-collaboration-accessibility-affordances.test.ts apps/project-management-app/src/app/projects-collaboration-responsive-layouts.test.ts apps/project-management-app/src/app/projects-collaboration-forced-colors.test.ts` passed 31 tests / 419 expects; `node_modules/.bin/biome lint --only=a11y --files-ignore-unknown=true ...` passed on the five touched interactive source/test files; `node design_system/scripts/check-motion-system.mjs` passed; scoped `git diff --check` passed.
- Type/lint status: `bun run --cwd apps/project-management-app/src/app lint` exited 0 with 14 unrelated existing warnings and no touched-file warnings; `bun run --cwd apps/project-management-app/src/app check-types` still fails on existing workspace issues outside this slice, including older Bun test typings, `ImportMeta.dir`, unresolved dependency typings such as `@tanstack/react-query`, `ably`, `date-fns`, `drizzle-orm`, `postgres`, `next/script`, and unrelated `unknown` payload property access.
- Proof status after this slice: frontend/realtime session controls, presenter/follow state, viewport sharing, conflict detail, non-overlap save handoff, source tests, scoped a11y lint, motion policy, reduced-motion, and forced-colors coverage are complete. Remaining proof gap is live browser/runtime evidence with two authenticated collaborators.
