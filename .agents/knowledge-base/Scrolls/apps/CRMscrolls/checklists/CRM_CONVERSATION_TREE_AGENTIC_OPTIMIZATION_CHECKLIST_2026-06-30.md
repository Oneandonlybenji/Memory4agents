# CRM Conversation Tree Agentic Optimization Checklist

Date: 2026-06-30
Owner: CRM
Source strategy: [CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_STRATEGY_2026-06-30.md](../strategies/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_STRATEGY_2026-06-30.md)
Status: Partial. P0 local Sheet-import normalization, preview, validation, compile-to-CRM-automation proof, app-local importer CLI, frontend import metadata preservation, backend repository save/readback proof, source-level backend metadata persistence, source-level reply trigger entrypoints, backend dry-run proof, backend publish gating, and backend live-send opt-in/suppression/channel-scope runtime guardrails landed with a scrubbed fixture and focused tests. Backend HTTP request/response proof, browser UI proof, direct database readback, inbound-provider runtime hook proof, live-send provider proof, and optimizer-apply proof remain open.

## Evidence Snapshot

Current evidence from 2026-06-30:

| Evidence | Result |
| --- | --- |
| `apps/crm-app/src/features/growth/data/conversation-tree-sheet-import.sample.json` | Added scrubbed representative Google Sheet export fixture with 5 conversation-tree rows. |
| `apps/crm-app/src/features/growth/logic/conversationTreeSheetImport.ts` | Added canonical row normalization, alias mapping, import preview, row validation, unsafe-send warning, compile-to-`Automation` draft logic, and `workflowMetadata.sheetImport` lineage output. |
| `apps/crm-app/src/features/growth/logic/automationWorkspace.ts` | Preserves typed Sheet-import metadata through existing save normalization and compile-plan preparation. Added deterministic workflow signatures, dry-run evidence metadata, publish-readiness blocking when evidence is missing/failed/stale, live-send publish blocking when SMS/email steps lack explicit opt-in and suppression/unsubscribe checks, and helpers for creating evidence from dry-run results. |
| `apps/crm-app/src/features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx` | Added source-inspector rendering for Sheet source name, tab, mapping version, accepted rows, branch count, and required CRM fields on imported drafts. |
| `apps/crm-app/src/features/growth/pages/conversation-optimizer-logic.ts` | Added conversation-tree optimizer input artifacts, node/edge outcome scoring, review-gated proposal artifact generation, review item diffs, approval/rejection application planning, and a hard `activeTreeMutationAllowed: false` policy for generated optimizer suggestions. |
| `apps/crm-app/scripts/import-conversation-tree-sheet.mjs` | Added app-local importer entrypoint that accepts `--sample` or `--input <json>`, validates rows, compiles a draft automation payload, and can write JSON output. |
| `apps/crm-app/package.json` and `apps/crm-app/src/app/package.json` | Added `conversation-tree:import` script aliases for the CRM app package roots. |
| `apps/crm-app/src/features/growth/models/automations.ts` | Added `sheet-import` to `AutomationWorkflowSource`, typed `AutomationSheetImportMetadata`, and typed `AutomationDryRunEvidence`. |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableFrontendModels.kt` | Added typed `FrontendAutomationWorkflowMetadata`, `FrontendAutomationSheetImportMetadata`, and `FrontendAutomationDryRunEvidence` DTOs. |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationJsonModels.kt` | Added `workflowMetadata` to persisted automation `definition_json`. |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepository.kt` and `PostgresCrmFrontendRepository.kt` | Carry `workflowMetadata` through automation save/readback and full CRM model load. Repository publish/status activation require completed dry-run evidence and live-send opt-in/suppression policy. |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt` | Added runtime blocking for live `send_sms` / `send_email` steps when the run context marks the contact as suppressed, unsubscribed, opted out, or do-not-contact, or when a live run declares a channel outside the message step's SMS/email scope; dry-runs remain planning-only. |
| `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt` | Includes `workflowMetadata.sheetImport` and `workflowMetadata.dryRunEvidence` in `/backend/crm/automations` API response mapping. |
| `services/chat/chat-gateway/src/test/kotlin/chat/gateway/integrations/airtable/frontend/PostgresCrmAutomationRepositoryTest.kt` | Added focused repository coverage for saving the imported conversation tree draft into `crm_automations` with `manual_trigger`, nested `trueSteps`/`falseSteps`, Sheet-import metadata in `definition_json`, and readback assertions. Added source-level dry-run coverage for the imported tree taking the `conversation.intent = interested` branch, writing planned side effects only, and inserting a `crm_automation_runs` summary. Added source-level publish rejection coverage when completed dry-run evidence is missing and when SMS/email live-send steps lack opt-in/suppression policy. Added source-level live-run coverage that suppressed contacts and channel-scope mismatches block SMS side effects and record blocked steps. |
| `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt` | Added source-level `onSmsReplied` and `onEmailReplied` entrypoints that dispatch `sms_replied` / `email_replied` automations with normalized conversation reply context. Git currently reports `services/crm/crm-service/` as untracked in this checkout, so ownership/tracking must be resolved before treating this as PR-ready. |
| `bun run conversation-tree:import -- --sample --check` from `apps/crm-app` | PASS, compiled scrubbed sample into draft `solar-q3-chatbot` automation with 5 accepted rows, 0 rejected rows, 1 branch, 2 terminal nodes, and 4 compiled steps. |
| `bun run conversation-tree:import -- --sample --preview --json` from `apps/crm-app/src/app` | PASS, printed deterministic preview JSON with `mappingVersion: conversation-tree-sheet-v1`, `acceptedCount: 5`, and no issues. |
| `bun run conversation-tree:import -- --sample --output /tmp/crm-conversation-tree-import.json --check` from `apps/crm-app` | PASS, wrote compiled draft payload to `/tmp/crm-conversation-tree-import.json`; output includes `workflowMetadata.sheetImport`. |
| `rg -n "sheetImport\|sourceName\|mappingVersion\|acceptedCount" /tmp/crm-conversation-tree-import.json` | PASS, confirmed CLI output contains Sheet lineage metadata in the compiled automation draft. |
| `bun test ../features/growth/logic/conversationTreeSheetImport.test.ts ../features/growth/logic/automationWorkspace.test.ts` from `apps/crm-app/src/app` | PASS, 17 tests / 77 assertions. |
| `bun test ../features/growth/logic/automationWorkspace.test.ts` from `apps/crm-app/src/app` | PASS, 15 tests / 57 assertions, including publish blocking without dry-run evidence, publish readiness with completed matching evidence, stale evidence rejection after workflow edits, and SMS/email live-send publish blocking without opt-in/suppression checks. |
| `bun test ../features/growth/pages/conversation-optimizer-logic.test.ts` from `apps/crm-app/src/app` | PASS, 5 tests / 37 assertions covering optimizer review-state filtering, transcript input artifacts, conversation-tree outcome input artifacts, scoring, generated review item diffs, proposal artifacts, and approval/rejection application planning. |
| `../../../../node_modules/.bin/biome lint ../features/growth/logic/conversationTreeSheetImport.ts ../features/growth/logic/conversationTreeSheetImport.test.ts ../features/growth/logic/automationWorkspace.ts ../features/growth/logic/automationWorkspace.test.ts ../features/growth/models/automations.ts ../features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx ../features/growth/data/conversation-tree-sheet-import.sample.json ../../scripts/import-conversation-tree-sheet.mjs ../../scripts/README.md package.json ../../package.json` from `apps/crm-app/src/app` | PASS, 10 changed files checked with no warnings. |
| `../../../../node_modules/.bin/biome lint ../features/growth/logic/automationWorkspace.ts ../features/growth/logic/automationWorkspace.test.ts ../features/growth/models/automations.ts ../features/growth/components/WorkflowBuilder/SolidWorkflowBuilder.solid.tsx ../features/growth/components/WorkflowBuilder/solid-workflow-builder-logic.ts` from `apps/crm-app/src/app` | PASS, 5 changed files checked with no warnings. |
| `../../../../node_modules/.bin/biome lint ../features/growth/logic/automationWorkspace.ts ../features/growth/logic/automationWorkspace.test.ts` from `apps/crm-app/src/app` | PASS, 2 live-send guardrail files checked with no warnings. |
| `../../../../node_modules/.bin/biome lint ../features/growth/pages/conversation-optimizer-logic.ts ../features/growth/pages/conversation-optimizer-logic.test.ts` from `apps/crm-app/src/app` | PASS, 2 changed optimizer files checked with no warnings. |
| `./gradlew :compileKotlin -x kspKotlin` from `services/chat/chat-gateway` | PASS, Kotlin compile completed without KSP after the backend metadata and reply-trigger source changes. |
| `git diff --check` | PASS, no whitespace errors in the current diff. |
| `bun run check-types` from `apps/crm-app/src/app` | INCONCLUSIVE, `tsc --noEmit` stayed silent for multiple intervals and was stopped with exit 130; do not treat typecheck as passed. |
| `./gradlew :test -x kspKotlin --no-build-cache --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest` from `services/chat/chat-gateway` | PRIOR PASS before the imported-tree dry-run test was added; build successful in 5m27s. Current reruns did not reach the test task after adding dry-run coverage. |
| `./gradlew :test --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest` from `services/chat/chat-gateway` | BLOCKED without `-x kspKotlin`. Non-skipped runs did not reach the test task. Failure modes observed: root `:kspKotlin` `IndexOutOfBoundsException: Index 166 out of bounds for length 3` originating at `ChatService`; Gradle cache packing failure for `:compileKotlin`; stale/unreadable app-shell output at `services/App-Shell/app-shell/build/classes/kotlin/main/chat/gateway/assets/AssetUploadIntentResponse.class`; forced `--no-build-cache --rerun-tasks` rebuild stayed silent in app-shell KSP and was stopped with exit 130. |
| `./gradlew :kspKotlin --no-daemon --no-build-cache --no-parallel --max-workers=1 -Dkotlin.compiler.execution.strategy=in-process -Dorg.gradle.vfs.watch=false` from `services/chat/chat-gateway` | PASS, regenerated main Micronaut/KSP metadata after stale `FrontendAutomationWorkflowMetadata` introspection caused a `NoSuchMethodError` in the focused repository test. |
| `./gradlew :test -x kspKotlin -x kspTestKotlin --no-daemon --no-build-cache --no-parallel --max-workers=1 -Dkotlin.compiler.execution.strategy=in-process -Dorg.gradle.vfs.watch=false --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest` from `services/chat/chat-gateway` | PASS, 19 focused repository/runtime tests completed after KSP regeneration, including imported-tree save/readback, imported-tree dry-run branch proof, publish dry-run evidence rejection, live-send opt-in/suppression rejection, terminal suppression block, and channel-scope block. |
| `./gradlew :test -x kspKotlin -x kspTestKotlin --no-daemon --no-build-cache --no-parallel --max-workers=1 -Dkotlin.compiler.execution.strategy=in-process -Dorg.gradle.vfs.watch=false -Dkotlin.incremental=false --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest` from `services/chat/chat-gateway` | BLOCKED while attempting additional restore-version proof. The build did not reach the target test task; it failed in `:customer-success-service:compileKotlin` while transforming App Shell classes with `Cannot allocate memory`. The unproven restore-version test was not kept in the diff. |

## Completion Definition

- [x] A Google Sheet campaign export can be normalized into a canonical conversation-tree fixture.
  - Evidence: `conversation-tree-sheet-import.sample.json` plus `normalizeConversationTreeSheetRows`.
  - Limitation: fixture is scrubbed/representative; the user's actual Google Sheet has not been fetched or imported.
- [x] The normalized fixture compiles into a deterministic CRM `Automation` draft.
  - Evidence: `compileConversationTreeSheetAutomation` test asserts draft id, status, trigger, nested branches, `sheet-import` metadata, Sheet lineage metadata, and compiled-plan counts.
- [x] The importer validates row-level errors with Sheet row numbers and actionable messages.
  - Evidence: focused test covers duplicate nodes, missing parents, unsupported node types, invalid JSON, and unsafe-send warnings.
- [ ] Imported conversation trees save through `/backend/crm/automations` as CRM-owned drafts.
- [ ] Imported trees can be edited in the existing CRM WorkflowBuilder without a parallel runtime.
- [x] Dry-run proof shows branch decisions and planned side effects without live sends.
  - Evidence: `PostgresCrmAutomationRepositoryTest` passes for imported `solar-q3-chatbot` dry-run taking the `conversation.intent = interested` branch, recording `planned.send_sms` / `planned.add_tag`, and excluding live `send_sms` / `add_tag` side effects.
- [ ] Runtime trigger proof exists for at least one real inbound campaign event.
- [x] Agentic optimization suggestions are review-gated and never mutate an active production tree directly.
  - Evidence: `conversation-optimizer-logic.test.ts` asserts proposal approval gates and `activeTreeMutationAllowed: false`.
- [ ] Approved optimizer changes publish a new automation version with rollback proof.
- [x] Browser, backend, database, runtime, live-send, and optimizer proof lanes are recorded separately.
  - Evidence: Evidence Snapshot and guardrail rows keep source/test proof, frontend proof, backend Gradle proof, database readback, runtime trigger proof, live-send proof, browser proof, and optimizer proof as separate statuses instead of rounding them into one pass/fail claim.

## Current Repo Anchors

- CRM app owner: `apps/crm-app`.
- Automation UI route: `/crm/automations`.
- Conversation optimizer route: `/crm/chat-optimizer`.
- Frontend automation model: `apps/crm-app/src/features/growth/models/automations.ts`.
- Workflow builder palette: `apps/crm-app/src/features/growth/components/WorkflowBuilder/config.ts`.
- App-local Sheet importer CLI: `apps/crm-app/scripts/import-conversation-tree-sheet.mjs`.
- Automation API wrapper: `apps/crm-app/src/features/crm-core/automations-api.ts`.
- Frontend normalization and compile-plan logic: `apps/crm-app/src/features/growth/logic/automationWorkspace.ts`.
- Conversation-to-CRM rollup logic: `apps/crm-app/src/features/people/utils/conversation-crm-flow.ts`.
- Conversation optimizer helper: `apps/crm-app/src/features/growth/pages/conversation-optimizer-logic.ts`.
- Backend automation endpoints: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt`.
- Backend runtime validation and dry-run execution: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt`.
- Backend real-send trigger service: `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt`.
- Automation version/run migration: `services/chat/chat-gateway/src/main/resources/db/migration/crm/V92__add_crm_automation_versions_and_runs.sql`.

## P0: Normalize Sheet Input And Produce Import Preview

- [x] Capture a representative campaign Sheet export as a local fixture.
  - Target shape: CSV or JSON export with stable sample rows.
  - Proof lane: source proof.
  - Evidence: `apps/crm-app/src/features/growth/data/conversation-tree-sheet-import.sample.json`, 5 rows, `Conversation Tree` tab, scrubbed sample data.

- [x] Define the canonical import schema for Sheet rows.
  - Required canonical fields: `tree_key`, `node_key`, `node_type`.
  - Supported optional fields: `parent_node_key`, `branch_label`, `channel`, `message_body`, `condition_field`, `condition_operator`, `condition_value`, `crm_field_updates`, `tags_to_add`, `list_action`, `goal_event`, `safety_policy`, `success_metric`.
  - Proof lane: source proof.
  - Evidence: `ConversationTreeCanonicalField`, `ConversationTreeSheetNormalizedRow`, and `ConversationTreeSheetImportInput` in `conversationTreeSheetImport.ts`.

- [x] Add column-mapping support from arbitrary Sheet headers into canonical fields.
  - Include mapping aliases for campaign-specific headers.
  - Preserve unknown columns in import metadata instead of dropping them silently.
  - Proof lane: source proof.
  - Evidence: `FIELD_ALIASES`, `normalizeConversationTreeSheetRows`, and test "normalizes arbitrary campaign Sheet headers into canonical fields".

- [x] Validate row-level import errors.
  - Reject duplicate `node_key`.
  - Reject missing root or missing parent references.
  - Reject unreachable nodes.
  - Reject unsupported `node_type`.
  - Reject invalid JSON in `crm_field_updates`.
  - Flag message nodes without message text.
  - Flag unsafe live-send defaults.
  - Proof lane: source proof.
  - Evidence: `buildConversationTreeSheetPreview` plus tests "rejects duplicate nodes, missing parents, unsupported types, and invalid field update JSON" and "flags unsafe send defaults without rejecting otherwise valid draft rows".

- [x] Generate an import preview artifact.
  - Include row count, accepted count, rejected count, inferred trigger, branch count, terminal node count, required CRM fields, detected channels, and safety policy summary.
  - Proof lane: source proof.
  - Evidence: `ConversationTreeSheetImportPreview` and test "builds a deterministic import preview from the scrubbed sample Sheet export".

- [x] Compile the accepted rows into a deterministic CRM `Automation` JSON draft.
  - `id`: stable tree key or generated CRM automation record key.
  - `trigger`: `manual_trigger`, `api_trigger`, `webhook_received`, `sms_replied`, `email_replied`, `contact_created`, or `list_joined`.
  - `steps`: nested `AutomationStep[]`.
  - `workflowMetadata.source`: extend to include `sheet-import`.
  - `compiledPlan`: generated through existing compile-plan logic.
  - Proof lane: source proof.
  - Evidence: `compileConversationTreeSheetAutomation` and test "compiles accepted Sheet rows into a CRM Automation draft with nested branches".

## P1: Save Imported Trees As CRM Automation Drafts

- [x] Extend the frontend automation metadata model for Sheet imports.
  - File: `apps/crm-app/src/features/growth/models/automations.ts`.
  - Add `sheet-import` or equivalent to `AutomationWorkflowSource`.
  - Preserve source Sheet metadata without making the Sheet the runtime authority.
  - Proof lane: source proof.
  - Evidence: `AutomationWorkflowSource` includes `sheet-import`; `AutomationSheetImportMetadata` captures source, tab, mapping, row counts, branch counts, required fields, channels, safety policies, and unknown columns; importer/workspace tests assert the metadata is compiled and preserved before save.
  - Limitation: full CRM app typecheck is inconclusive in this run; source-level backend persistence and focused repository proof pass, but backend HTTP request/response proof is not complete.

- [x] Add an importer entrypoint.
  - Preferred location: CRM automation/growth tooling near `/crm/automations`.
  - Accept local fixture first; defer live Google Sheets API fetch until the mapping is stable.
  - Proof lane: source proof.
  - Evidence: `apps/crm-app/scripts/import-conversation-tree-sheet.mjs`, `conversation-tree:import` package scripts, `bun run conversation-tree:import -- --sample --check`, and `bun run conversation-tree:import -- --sample --output /tmp/crm-conversation-tree-import.json --check`.
  - Limitation: CLI emits preview/compiled draft JSON only; backend persistence is intentionally still covered by the next backend-proof row.

- [ ] Save imported trees through the existing automation backend.
  - Use `createCrmAutomation` and `updateCrmAutomation`.
  - Endpoint owner: `/backend/crm/automations`.
  - Initial status: `draft`.
  - Proof lane: backend proof.
  - Progress: added backend DTO/repository/controller support for preserving `workflowMetadata.sheetImport`; added `PostgresCrmAutomationRepositoryTest` coverage for an imported `solar-q3-chatbot` draft saving through `crm_automations` with nested branches and Sheet lineage metadata.
  - Evidence: `./gradlew :compileKotlin -x kspKotlin` passes.
  - Evidence: `./gradlew :test -x kspKotlin -x kspTestKotlin --no-daemon --no-build-cache --no-parallel --max-workers=1 -Dkotlin.compiler.execution.strategy=in-process -Dorg.gradle.vfs.watch=false --tests chat.gateway.integrations.airtable.frontend.PostgresCrmAutomationRepositoryTest` passes after `:kspKotlin` regeneration.
  - Open proof: no `/backend/crm/automations` HTTP request/response smoke is recorded yet.

- [ ] Keep imported source metadata visible in the UI.
  - Show Sheet/source name, tab, mapping version, imported row count, rejected row count, imported by, and imported at.
  - Proof lane: browser proof.
  - Progress: Solid WorkflowBuilder inspector source now renders Sheet source name, tab, mapping version, accepted rows, branch count, and required CRM fields from `workflowMetadata.sheetImport`.
  - Progress: backend source path now preserves `workflowMetadata.sheetImport` through automation save/readback and API mapping.
  - Blocker: no browser/Playwright proof yet.
  - Evidence to record: screenshot or Playwright assertion after backend metadata persistence is confirmed.

- [ ] Confirm imported trees open in the existing WorkflowBuilder.
  - Do not create a parallel chatbot editor for P1.
  - Existing node palette should represent imported send, condition, delay, tag/list, memory, AI, agent, and goal nodes.
  - Proof lane: browser proof.
  - Evidence to record: route, automation id, visible node count, and no route/runtime errors.

- [ ] Preserve automation lifecycle behavior.
  - Save, update, publish, versions, restore, dry-run, execute, status, delete, and runs must continue using existing backend endpoints.
  - Proof lane: backend proof.
  - Progress: focused repository proof covers imported draft save/readback, publish snapshot creation, version listing, run listing, run detail lookup, dry-run summary persistence, status update, and delete.
  - Open proof: restore, HTTP lifecycle smoke, browser lifecycle smoke, and direct database readback remain open.

## P2: Connect Conversation Runtime Triggers

- [ ] Add or verify dispatch hooks for inbound campaign events.
  - Required first trigger: choose one of `sms_replied`, `email_replied`, `webhook_received`, or `api_trigger`.
  - Current known limitation: `CrmAutomationTriggerService` auto-fires `contact_created` only for real send steps.
  - Proof lane: runtime proof.
  - Progress: added source-level `onSmsReplied` and `onEmailReplied` dispatch entrypoints in `CrmAutomationTriggerService`.
  - Progress: Kotlin compile without KSP passes after this source change.
  - Blocker: inbound provider bridge wiring is not proven; provider handlers still need to call these entrypoints with an authenticated CRM session/workspace policy.
  - Blocker: no focused runtime test covers an inbound provider event invoking these entrypoints yet.

- [ ] Normalize inbound runtime context.
  - Required keys: `conversation.id`, `conversation.channel`, `conversation.latest_message`, `contact.record_key`, `campaign.key`, `source.message_id`, `last_message`.
  - Optional key: `conversation.intent`.
  - Proof lane: runtime proof.
  - Progress: `conversationReplyContext` populates `conversation.channel`, `conversation.id`, `conversation.latest_message`, `last_message`, `source.message_id`, `campaign.key`, and optional `conversation.intent`; `runTriggeredAutomation` already adds `contact.record_key`.
  - Blocker: no focused test payload or runtime `FrontendAutomationRunRequest.context` proof yet.

- [ ] Dry-run a conversation event through the imported tree.
  - Confirm the expected branch is taken.
  - Confirm planned side effects are recorded without sending SMS/email/webhooks.
  - Proof lane: backend proof and database proof.
  - Progress: added repository-level test coverage for an imported `solar-q3-chatbot` dry-run with `conversation.intent = interested`, expected `book_call` true branch, `planned.send_sms` / `planned.add_tag`, no live `send_sms` / `add_tag`, and `INSERT INTO crm_automation_runs` summary assertions.
  - Evidence: focused backend repository/runtime test passes with the imported-tree dry-run coverage.
  - Open proof: no `/dry-run` HTTP response or direct database readback is recorded yet.

- [ ] Execute a controlled non-send or review-gated run.
  - Start with `crm.control.log`, tag/list update, or review-gated reply suggestion before live send.
  - Proof lane: backend proof and database proof.
  - Evidence to record: `/execute` response, run detail, and DB readback.

- [ ] Persist message/reply proposals as review-gated artifacts.
  - Use chat conversation-control artifacts/actions or service-run review items where applicable.
  - Proof lane: optimizer proof.
  - Progress: `buildConversationTreeOptimizerProposalArtifact` creates a review-role `conversation_tree_optimizer_proposals` artifact with generated review items, before/after diffs, approval gate metadata, and rollback target.
  - Evidence: focused optimizer test asserts artifact ref, review role, review-required payload, generated review item id, and approval/rejection application plans.
  - Open proof: no backend artifact persistence or CRM review queue item id is recorded yet.

- [ ] Block unsafe live sends by default.
  - SMS/email sends require opt-in, suppression checks, and explicit activation.
  - Generated copy requires human approval unless a specific low-risk policy says otherwise.
  - Proof lane: backend proof.
  - Evidence to record: negative test for unapproved live-send attempt.

## P3: Agentic Optimization Loop

- [ ] Build optimizer input artifacts from campaign outcomes.
  - Include transcripts, CRM rollups, delivery/read/reply signals, opt-outs, booked calls, qualified outcomes, and manual handoffs.
  - Reuse the `/crm/chat-optimizer` service-run pattern for `communication-matrix` and `conversation.analyze`.
  - Proof lane: optimizer proof.
  - Progress: `buildConversationTreeOptimizerInputArtifact` now creates `conversation_tree_optimizer_input` artifacts for CRM automations with required signals for transcripts, CRM rollups, delivery, read, reply, opt-out, booked call, qualified outcome, and manual handoff.
  - Progress: generated manual service-run request uses `communication-matrix` / `conversation.analyze`, source entity type `crm_automation`, and options that require review and block active-tree mutation.
  - Evidence: focused optimizer test asserts artifact ref, service-run request, required signals, and mutation policy.
  - Open proof: no persisted backend service-run id is recorded yet.

- [x] Score every node and edge.
  - Metrics: reply rate, positive intent rate, conversion rate, no-response timeout, opt-out/complaint risk, manual takeover rate, branch confidence.
  - Proof lane: optimizer proof.
  - Progress: `scoreConversationTreeOutcome` computes reply rate, positive intent rate, conversion rate, no-response rate, opt-out rate, complaint rate, manual takeover rate, branch confidence, risk, and recommended change types from conversation-tree outcome metrics.
  - Evidence (2026-08-01): `bun test ./conversation-optimizer-logic.test.ts` from `apps/crm-app/src/features/growth/pages` passed 5/5 tests with 37 assertions, including `builds conversation-tree optimizer input artifacts with required campaign outcome signals`, `scores conversation tree nodes and generates review-gated change proposals`, and `stores optimizer proposals as review artifacts and gates approval application`.
  - Proof boundary: this proves source-tested scoring only; it does not prove persisted backend optimizer output, approved live apply, browser behavior, provider integration, or production behavior.
  - Open proof: no persisted score artifact or backend service-run output is recorded yet.

- [ ] Generate candidate changes as review items.
  - Allowed change types: add branch, merge branch, rewrite message, adjust condition threshold, add tag/list/field update, add human-review checkpoint, pause risky node.
  - Proof lane: optimizer proof.
  - Progress: `buildConversationTreeOptimizerReviewItems` generates review-required items with ids, allowed change types, evidence, before/after diffs, rollback targets, and `applyTarget: "new-draft-version"`.
  - Evidence: focused optimizer test asserts generated review item ids, pause/review/rewrite proposals, before/after diffs, confidence, risk, and evidence metrics.
  - Open proof: no CRM review queue persistence is recorded yet.

- [ ] Gate all optimizer changes on approval.
  - Agent suggestions must not edit active production trees directly.
  - Approved suggestions create a draft or new version.
  - Rejected suggestions remain auditable.
  - Proof lane: optimizer proof.
  - Progress: generated proposal artifacts include `approvalGate.required: true`, `activeTreeMutationAllowed: false`, approved target `new-draft-version`, and rejected target `audit-only`.
  - Progress: `planConversationTreeOptimizerApplication` returns approved changes as `create-draft-version`, rejected changes as `no-op`, and always keeps `activeTreeMutationAllowed: false`.
  - Evidence: focused optimizer test asserts approve and reject application plans.
  - Open proof: no live review queue approve/reject action or applied backend mutation is recorded yet.

- [ ] Publish approved changes as a new automation version.
  - Preserve run-history continuity.
  - Store rollback target.
  - Proof lane: backend proof and database proof.
  - Evidence to record: version id, published snapshot, and previous version id.

- [ ] Add canary or A/B rollout control.
  - Limit traffic by list, tag, campaign, percentage, or internal-only contact set.
  - Proof lane: runtime proof.
  - Evidence to record: canary rule and first run details.

## P4: Controlled Live Rollout

- [ ] Run an internal-contact live rehearsal.
  - Use one known test contact and one known campaign context.
  - Proof lane: browser proof, backend proof, database proof, and live-send proof if a provider send is enabled.
  - Evidence to record: route, contact id, run id, branch, and provider result.

- [ ] Enable one live channel at a time.
  - Start with the channel used by the Sheet campaign only.
  - Do not enable SMS, email, chat, WhatsApp, and voice in one release.
  - Proof lane: live-send proof.
  - Evidence to record: channel flag, sending-domain/provider status, and run result.

- [ ] Monitor safety thresholds.
  - Track opt-outs, failed sends, complaints, negative sentiment, repeated no-response, manual takeover rate, and provider errors.
  - Proof lane: runtime proof and optimizer proof.
  - Evidence to record: threshold config and first monitoring output.

- [ ] Auto-pause risky trees.
  - Define threshold breach behavior before live send.
  - Pause the automation or route to review instead of continuing live sends.
  - Proof lane: backend proof.
  - Evidence to record: simulated or real threshold breach result.

- [ ] Prove rollback.
  - Restore the previous automation version.
  - Confirm the active version changes back.
  - Confirm new inbound events use the restored version.
  - Proof lane: backend proof, database proof, and runtime proof.
  - Evidence to record: restore response, version readback, and dry-run/execute result after restore.

## Data Model And Migration Checks

- [x] Prefer existing automation tables before adding persistence.
  - Use `crm_automations` for tree definitions.
  - Use `crm_automation_versions` for immutable snapshots.
  - Use `crm_automation_runs` for dry-run and execution evidence.
  - Use service-run artifacts and review queues for optimizer inputs/outputs.
  - Proof lane: source proof.
  - Evidence: P0 compiler emits the existing frontend `Automation` model and does not add new persistence or migrations.

- [ ] Add import lineage persistence only if metadata is insufficient.
  - Candidate table: `crm_conversation_tree_imports`.
  - This table must not own the graph; it should own source lineage only.
  - Proof lane: source proof and database proof.
  - Progress: source-level no-new-table decision implemented by storing lineage under `crm_automations.definition_json.workflowMetadata.sheetImport`; direct DB readback remains open.

- [ ] Keep `definition_json` shape valid.
  - Every step needs a stable id.
  - Nested branches must use supported `trueSteps` and `falseSteps`.
  - Trigger shape must match backend validation.
  - Proof lane: source proof and database proof.
  - Progress: source proof exists through the compiled automation fixture, frontend unit tests, backend DTO/repository mapping, and `./gradlew :compileKotlin -x kspKotlin`. Database readback is still open.

## Guardrails

- [x] Imported trees default to `draft`.
  - Evidence: `compileConversationTreeSheetAutomation` and focused test assert `status: "draft"`.
- [x] Publish requires dry-run evidence.
  - Progress: frontend publish readiness now requires completed dry-run evidence with a deterministic workflow signature; stale evidence after a workflow edit blocks publish.
  - Progress: Solid workflow builder records dry-run evidence after a successful `/dry-run` call and keeps it in draft metadata for publish readiness.
  - Progress: backend repository publish/status activation source now rejects publish without completed dry-run evidence.
  - Evidence: focused frontend test asserts no-evidence block, completed-evidence readiness, and stale-evidence rejection; focused backend repository test asserts publish rejection without completed dry-run evidence.
- [x] Agent-generated copy requires human approval before live use.
  - Progress: optimizer proposal artifacts and application plans require review and block direct active-tree mutation for generated suggestions.
  - Evidence: focused optimizer test asserts proposal approval gate and `activeTreeMutationAllowed: false`.
- [x] SMS/email live send requires explicit opt-in and suppression checks.
  - Progress: frontend publish readiness blocks `send_sms` and `send_email` steps unless they declare explicit opt-in and suppression/unsubscribe policy.
  - Progress: backend repository publish source mirrors the same recursive live-send safety check before saving a published version.
  - Evidence: focused frontend test asserts dry-run evidence alone is insufficient when SMS/email send steps lack opt-in/suppression checks; focused backend repository test asserts publish rejection when SMS/email live-send steps lack opt-in/suppression policy.
- [x] Unsubscribe and suppression are terminal and non-bypassable.
  - Progress: backend runtime source now blocks live `send_sms` / `send_email` side effects when context contains terminal suppression, unsubscribe, opt-out, or do-not-contact state.
  - Progress: repository/runtime test coverage is written for a suppressed contact producing a blocked step and no SMS side effect.
  - Evidence: focused backend repository/runtime test passes for a suppressed contact producing a blocked step and no `send_sms` side effect.
- [x] Every optimizer proposal stores evidence, confidence, risk, and rollback target.
  - Progress: generated conversation-tree optimizer review items include evidence metrics, branch confidence, risk, before/after diff, and rollback target.
  - Evidence: focused optimizer test asserts evidence, confidence/risk classification, and rollback target.
- [ ] Version history and restore remain available after optimizer changes.
  - Progress: frontend API helpers expose `listCrmAutomationVersions` and `restoreCrmAutomationVersion`; Solid Workflow Builder loads version history and restores a selected version into the draft.
  - Progress: backend repository source includes version snapshots on publish, version listing, and `restoreVersion` that reloads a stored snapshot as a draft.
  - Blocker: restore has not been exercised through browser/backend proof in this checklist run. An attempted focused restore-version repository test did not reach the target test task because the Gradle graph failed in `:customer-success-service:compileKotlin` while transforming App Shell classes with `Cannot allocate memory`; the unproven restore test was not kept.
- [x] Live execution remains channel-scoped.
  - Progress: backend runtime source now blocks live SMS/email side effects when a run context declares a channel outside the step's SMS/email scope.
  - Progress: repository/runtime test coverage is written for an email-channel context attempting an SMS step and recording a blocked step with no `send_sms` side effect.
  - Evidence: focused backend repository/runtime test passes for an email-channel context attempting an SMS step and recording a blocked step with no `send_sms` side effect.
- [x] Raw Sheet data is never trusted as runtime state without normalization and validation.
  - Evidence: compile path consumes normalized accepted rows and throws when rejected rows remain.

## Required Proof Summary

- [x] Source proof: parser, schema, compile-plan, model tests, and local importer command.
  - Evidence: focused parser/schema/compile tests pass; changed-file Biome lint passes; `conversation-tree:import --sample --check` compiles the fixture through the app-local command.
  - Limitation: full app typecheck is inconclusive in this run.
- [ ] Backend proof: `/backend/crm/automations` create/update/publish/dry-run/execute/runs.
  - Progress: repository save/readback and imported-tree dry-run coverage executed in the focused 19-test backend run after `:kspKotlin` regeneration.
  - Progress: focused backend proof also covers publish rejection without dry-run evidence, live-send opt-in/suppression rejection, terminal suppression blocking, and channel-scope blocking.
  - Open proof: no `/backend/crm/automations` HTTP create/update/publish/dry-run/execute/runs smoke is recorded yet; restore-version proof remains blocked by the unrelated Gradle sibling-service/App Shell classpath snapshot memory failure.
- [ ] Database proof: `crm_automations`, `crm_automation_versions`, `crm_automation_runs`, and optional import-lineage rows.
- [ ] Browser proof: `/crm/automations` and `/crm/chat-optimizer` display imported tree and review state.
- [ ] Runtime proof: inbound event triggers intended branch with expected context.
- [ ] Live-send proof: provider confirms delivery or records failure.
- [ ] Optimizer proof: suggestion artifact, review item, approved apply, new version, rollback path.
  - Progress: source-tested optimizer proposal artifact, generated review item, approve/reject application plan, and rollback target exist.
  - Open proof: no backend-persisted suggestion artifact, CRM review queue item, approved apply, new automation version, or rollback execution is recorded yet.

## Recommended First Work Order

1. [x] Create or request a scrubbed export from the campaign Google Sheet.
2. [x] Add canonical row schema and fixture tests.
3. [x] Build a local importer that emits `Automation` JSON only.
   - Evidence: `bun run conversation-tree:import -- --sample --output /tmp/crm-conversation-tree-import.json --check`.
4. [x] Add branch nesting and validation tests.
5. [ ] Save one imported draft through `/backend/crm/automations`.
6. [ ] Dry-run the imported tree against a known contact context.
7. [ ] Display import metadata in `/crm/automations`.
8. [ ] Run `/crm/chat-optimizer` as advisory-only and store suggestions as review items.
