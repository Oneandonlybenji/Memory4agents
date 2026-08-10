# Chatbot Conversation Control Checklist

Goal: turn the existing communication-matrix and chat reply-intelligence path into a verified control plane where chatbots can safely draft, route, send, escalate, and update conversations through audited backend tools.

## Current Evidence

- [x] Communication matrix rows are loaded from `airtable_cache.communication_matrix_json` by the chat gateway.
  Evidence: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/PostgresChatAppFrontendRepository.kt`.
- [x] Matrix rows are combined with outbound chat-message performance to build `replyIntelligence`.
  Evidence: `loadReplyIntelligence`, `loadCommunicationMatrix`, `loadMessagePerformance`, `buildAutoReplies`, and `buildTemplates` in `PostgresChatAppFrontendRepository.kt`.
- [x] Chat quick replies consume `replyIntelligence` as suggestions.
  Evidence: `apps/chat-app/chat_components/QuickRepliesPanel.tsx`.
- [x] The communication-matrix service can analyze a transcript into fields, metrics, missing fields, review items, and a handoff artifact.
  Evidence: `services/chat/communication-matrix/src/analyze.js`.
- [x] The chat tool gateway exposes communication-matrix analysis as a dry-run service.
  Evidence: `ChatToolRunService.analyzeCommunicationMatrix` sets `liveCapable = false`.
- [x] Shared chat contracts now define and validate a versioned conversation-control decision payload.
  Evidence: `libraries/contracts/chat/src/conversation-control.ts`; `bun test src` and `bun run check-types` passed from `libraries/contracts/chat`.
- [x] Chat gateway now has internal communication-matrix policy mapping and conservative decision-engine scaffolding.
  Evidence: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/control/*`; escalated `bun run --cwd services/chat/chat-gateway check-types` passed after stale KSP recovery; focused `./gradlew test --tests 'chat.gateway.chat.control.*' -x :app-shell:test --no-daemon` passed from `services/chat/chat-gateway`, including message-performance ranking, workspace policy ceilings, emergency kill switch, human-review triggers, and conversation/contact/channel/rule cooldown coverage.
- [x] Chat gateway now persists conversation-control actions and exposes session-authorized action create/execute endpoints.
  Evidence: `services/chat/chat-gateway/src/main/resources/db/migration/V122__add_chat_conversation_control_actions.sql`, `ChatConversationControlActionStore.kt`, `ChatConversationControlExecutionService.kt`, and `ChatController.kt`; escalated `bun run --cwd services/chat/chat-gateway check-types` passed; focused `./gradlew test --tests 'chat.gateway.chat.control.*' -x :app-shell:test --no-daemon` passed from `services/chat/chat-gateway`, including audit events for created, queued, approved, executed, skipped, failed, and rolled-back action states plus `auto_send_reply`, `assign_owner`, `schedule_follow_up`, and `escalate` execution validation.
- [x] Conversation-control actions now persist decision metadata for support lookup, retention/privacy policy, actor, workspace, conversation, rule, and source-message linkage where available.
  Evidence: `ChatConversationControlDecisionService.kt` emits source/linkage metadata; `V122__add_chat_conversation_control_actions.sql`, `ChatConversationControlActionStore.kt`, `ChatConversationControlExecutionModels.kt`, and `ChatController.kt` persist and return it; focused `./gradlew test --tests 'chat.gateway.chat.control.*' -x :app-shell:test --no-daemon` passed from `services/chat/chat-gateway`.
- [x] Runtime proof exists that a live authenticated workspace returns non-empty `replyIntelligence` from real matrix rows and recent chat logs.
  Evidence: authenticated dev-admin `GET /backend/chat-app` returned `replyIntelligence.source = communication-matrix+chat-logs` with two matrix-backed auto replies/templates after seeding approved draft and approve-to-send rows plus recent chat logs for workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`.
- [ ] Runtime proof exists that communication-matrix analysis artifacts are persisted for a live conversation request.
- [x] Runtime proof exists that any chatbot action actually changes conversation state through an authorized backend tool.
  Evidence: authenticated CSRF-protected `POST /backend/chat/chats/00000000-0000-0000-0000-00000000c001/conversation-control/actions` returned HTTP 200 for decision `runtime-draft-1`, persisted action `7a030fa1-218e-40ae-b3b0-124f8083e521` with `status = drafted`, `approvalStatus = not_required`, rule/workspace/actor/support lookup metadata, and left `chat_messages` at `messages=2, outbound=1`.

## P0. Define The Conversation-Control Contract

- [x] Define a versioned `ConversationControlDecision` contract in shared chat contracts.
- [x] Include decision types: `draft_reply`, `auto_send_reply`, `assign_owner`, `mark_read`, `schedule_follow_up`, `escalate`, `archive`, `request_human_review`, and `no_action`.
- [x] Include required decision metadata: `decisionId`, `conversationId`, `workspaceId`, `ruleId`, `source`, `confidence`, `reason`, `requiresApproval`, `expiresAt`, and `idempotencyKey`.
- [x] Include target action metadata for channel, assignee, message body, template id, schedule time, escalation target, and state transition.
- [x] Add schema validation for the decision contract.
- [x] Add contract tests that reject missing workspace/conversation scope, unsupported decision types, and action payloads without idempotency keys.

## P0. Promote Matrix Rows Into Policy Rules

- [x] Normalize current matrix fields into explicit policy inputs: `Trigger`, `Intent`, `Use Case`, `Communication Type`, `Channell`, `Persona`, `CTA Type`, `Approved`, `Is Approved?`, `Communication Status`, `Message Signature Key`, and `Performance Tag`.
- [x] Add or map policy fields for `automationLevel`, `requiresHumanApproval`, `cooldown`, `stopConditions`, `escalationTarget`, `allowedChannels`, `businessHoursOnly`, and `maxSendsPerConversation`.
- [x] Treat unapproved, draft, inactive, archived, or ambiguous rows as suggestion-only rules.
- [x] Require explicit approval before any row can produce `auto_send_reply`.
- [x] Keep matrix alt copy variants available for drafting, but require a selected final body before sending.
- [x] Add parser tests for Airtable field spelling drift, including existing misspellings like `Channell` and `Respose Type`.

## P0. Build The Backend Decision Engine

- [x] Add a backend service that accepts a conversation snapshot plus matrix policy rows and returns `ConversationControlDecision[]`.
- [x] Rank rules using approved policy state, trigger match, channel match, persona/use-case match, recent message context, and message-performance score.
- [x] Add deterministic conflict resolution when multiple rules match the same conversation.
- [x] Add idempotency checks so the same trigger cannot repeatedly send or mutate a conversation.
- [x] Add cooldown checks per conversation, contact, channel, and matrix rule.
- [x] Add stop-condition checks for opt-out language, closed conversations, payment/account lockout, workspace deactivation, missing provider credentials, and human-review requirements.
- [x] Add unit tests for trigger matching, conflict resolution, idempotency, cooldowns, stop conditions, and approval gating.

## P0. Tool-Backed Execution

- [x] Add backend tools/endpoints for allowed conversation mutations instead of letting the chatbot imply state changes in free text.
- [x] Implement `draft_reply` persistence without sending.
- [x] Implement `send_reply` with provider/channel validation, entitlement checks, abuse controls, and delivery audit metadata.
- [x] Implement `assign_owner` with workspace membership and role validation.
- [x] Implement `mark_read`, `archive`, and status transitions through the authoritative chat repository.
- [x] Implement `schedule_follow_up` with durable scheduled-job or workflow state.
- [x] Implement `escalate` with human owner/team routing.
- [x] Require CSRF/session authorization for all UI-triggered execution.
- [x] Add cross-tenant negative tests for every execution endpoint.

## P0. Human Review And Safety Gates

- [x] Add an action queue for decisions that require approval.
- [x] Require human approval for unknown speaker roles, sensitive inferences, untrusted channel data, low-confidence decisions, unapproved matrix rows, and first-run automation.
- [x] Add a workspace-level setting for allowed automation modes: `suggest_only`, `draft_only`, `approve_to_send`, and `auto_send_limited`.
- [x] Add per-rule override settings that cannot exceed workspace-level automation mode.
- [x] Add an emergency kill switch that prevents all automated outbound sends.
- [x] Add audit events for decision created, queued, approved, executed, skipped, failed, and rolled back.
- [x] Add tests proving blocked states do not send messages.

## P1. Chat UI Control Surface

- [x] Extend quick replies to show the rule source, channel, intent, use case, and performance reason.
- [x] Add a conversation action panel for pending chatbot decisions.
- [x] Show clear states: `suggested`, `drafted`, `needs approval`, `scheduled`, `sent`, `failed`, `skipped`, and `expired`.
- [x] Add approve/send, edit draft, reject, assign, escalate, and undo/rollback controls where supported.
- [x] Show why an action was blocked when policy or safety gates prevent execution.
- [x] Add UI tests for suggestion-only, draft-only, approve-to-send, and blocked auto-send states.

## P1. Assistant Integration

- [x] Update assistant prompts so the model asks for structured action decisions from backend context instead of inventing actions.
- [x] Include matrix-derived policy context in assistant requests only as bounded, scoped context.
- [x] Make assistant responses cite proposed actions as pending decisions, not completed work.
- [x] Add JSON parsing/validation for any LLM-generated draft suggestions before they can become action-queue items.
- [x] Add fallback behavior when the LLM provider is dry-run, unavailable, or returns invalid action JSON.
- [x] Add tests that the assistant never reports a send, archive, assignment, or escalation unless the backend execution result confirms it.

## P1. Runtime And Persistence

- [x] Persist decisions, approvals, execution attempts, and final action outcomes.
- [x] Link every decision to the matrix rule, conversation, actor, workspace, source message, and service-run artifact where applicable.
- [x] Store communication-matrix analysis artifacts for transcript-based decisions.
- [x] Add retention and privacy policy metadata to action and analysis artifacts.
- [x] Add observability counters for generated decisions, auto-send candidates, human-review blocks, execution failures, and provider errors.
- [x] Add support lookup fields so support can explain why a chatbot did or did not act.

## P1. Live Runtime Proof

- [x] Seed or sync at least one approved communication-matrix row that is eligible for drafting.
  Evidence: live `airtable_cache.communication_matrix_json` seed includes approved active `draft-follow-up` email row; authenticated `GET /backend/chat-app` surfaced it in `replyIntelligence.autoReplies` and `replyIntelligence.templates`.
- [x] Seed or sync at least one approved communication-matrix row that is eligible for approve-to-send.
  Evidence: live `airtable_cache.communication_matrix_json` seed includes approved active `approve-to-send` email row; authenticated `GET /backend/chat-app` surfaced it in `replyIntelligence.autoReplies` and `replyIntelligence.templates`.
- [x] Seed or sync at least one unapproved/draft row and prove it remains suggestion-only.
  Evidence: live seed includes draft/unapproved `unapproved-suggestion`; authenticated `GET /backend/chat-app` returned only the approved `draft-follow-up` and `approve-to-send` rows in matrix-backed reply intelligence.
- [x] Verify authenticated `GET /backend/chat-app` returns non-empty `replyIntelligence` sourced from `communication-matrix` or `communication-matrix+chat-logs`.
  Evidence: authenticated dev-admin request returned `replyIntelligence.source = communication-matrix+chat-logs`, `autoReplies.length = 2`, and `templates.length = 2`.
- [x] Verify a live conversation produces a `draft_reply` decision without sending.
  Evidence: authenticated CSRF-protected action create returned `status = drafted`, `approvalStatus = not_required`, `type = draft_reply`; live Postgres count for chat `00000000-0000-0000-0000-00000000c001` stayed `messages=2, outbound=1`.
- [ ] Verify a human-approved decision sends exactly one message and persists the execution result.
- [ ] Verify a repeated trigger is skipped by idempotency/cooldown.
- [ ] Verify an opt-out or closed conversation blocks outbound automation.
- [x] Verify audit/service-run records identify the rule, actor, workspace, and final outcome.
  Evidence: `chat_conversation_control_actions` row for `runtime-draft-1` stores `rule_id = draft-follow-up`, actor `040ab84a-716d-41b0-b0ef-5034c942a444`, workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`, `status = drafted`, `approval_status = not_required`, and support lookup key `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3:00000000-0000-0000-0000-00000000c001:runtime-draft-1`.

## P2. Transcript And Voice Conversation Control

- [x] Feed call/meeting transcripts into the communication-matrix analyzer for post-call decisions.
- [x] Map extracted fields into CRM/chat follow-up actions.
- [x] Require human review for unknown speakers and sensitive voice-identity inferences.
- [x] Generate follow-up drafts from transcript missing fields and extracted commitments.
- [x] Add tests for transcript-only, audio-transcription-required, and human-review-required paths.

## P2. Governance And Rollout

- [x] Add rollout flags for decision generation, action queue visibility, approve-to-send, and limited auto-send.
- [x] Add workspace-level allowlists for channels where automation can run.
- [x] Add admin docs explaining rule authoring, approval modes, stop conditions, and audit review.
- [x] Add a rollback runbook for disabling chatbot conversation control.
- [ ] Add production readiness evidence before enabling auto-send for real customer channels.

## Completion Rule

Do not mark this checklist complete until there is authenticated runtime proof that a matrix-backed chatbot decision can be generated, approved, executed through backend tools, persisted, audited, and blocked correctly by safety gates. Static pages, mock matrix data, dry-run analysis, or quick-reply suggestions alone are not enough.

## Closeout Snapshot - 2026-06-06

Status: implementation is in place and partially live-proven. Matrix-backed reply intelligence and draft action persistence are verified against the local authenticated Docker runtime; approve-to-send execution, idempotency/cooldown skip proof, opt-out/closed blocking proof, and live transcript artifact persistence remain open before enabling real customer-channel auto-send.

Latest focused verification:

- `./gradlew test --tests 'chat.gateway.chat.control.*' -x :app-shell:test --no-daemon` passed from `services/chat/chat-gateway` after fixing runtime JSON mapper injection, serde metadata, and timestamp binding for the new action/artifact stores.
- Backend Docker runtime reached `running healthy 0`; Flyway validated 123 migrations and schema version `123`.
- Authenticated dev-admin runtime proof used user `040ab84a-716d-41b0-b0ef-5034c942a444`, workspace `f5b32cdb-f7e2-4976-a7cd-03dce35ff2f3`, and live chat `00000000-0000-0000-0000-00000000c001`.
