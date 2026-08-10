# CRM Conversation Tree Agentic Optimization Strategy

Last updated: 2026-06-30

Follow-on checklist: [CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md](../checklists/CRM_CONVERSATION_TREE_AGENTIC_OPTIMIZATION_CHECKLIST_2026-06-30.md)

## Objective

Move the campaign chatbot logic that lived in a Google Sheet into CRM as a versioned, inspectable conversation tree. The tree should use CRM fields, graph nodes, dry-runs, run history, review queues, and controlled publishing so the system can improve conversations agentically without turning every model suggestion into an unreviewed live send.

The first implementation should compile the Sheet into the existing CRM automation graph contract instead of creating a separate chatbot runtime. New persistence should be added only where the existing automation and service-run records cannot represent the import, review, or optimization state.

## Current Repo Anchors

- Current CRM app owner: `apps/crm-app`.
- Conversation optimizer route: `/crm/chat-optimizer`, routed by `apps/crm-app/src/app/crm-route-manifest.ts` and registered as a live CRM entity in `apps/crm-app/src/app/crm-entity-registry.ts`.
- Automation route: `/crm/automations`, with experimental `/crm/automations/solid` gated separately.
- Automation frontend model: `apps/crm-app/src/features/growth/models/automations.ts`.
- Workflow builder palette and field options: `apps/crm-app/src/features/growth/components/WorkflowBuilder/config.ts`.
- Frontend automation API wrapper: `apps/crm-app/src/features/crm-core/automations-api.ts`.
- Frontend graph normalization, validation, compile plan, and branch flattening: `apps/crm-app/src/features/growth/logic/automationWorkspace.ts`.
- Conversation-to-CRM rollups: `apps/crm-app/src/features/people/utils/conversation-crm-flow.ts`.
- Optimizer service-run helper: `apps/crm-app/src/features/growth/pages/conversation-optimizer-logic.ts`.
- Backend automation lifecycle endpoints: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/AirtableCrmFrontendController.kt`.
- Backend automation runtime and policy validation: `services/chat/chat-gateway/src/main/kotlin/chat/gateway/integrations/airtable/frontend/CrmAutomationRuntime.kt`.
- Backend real-send trigger service: `services/crm/crm-service/crm/automation/CrmAutomationTriggerService.kt`.
- Automation version/run tables: `services/chat/chat-gateway/src/main/resources/db/migration/crm/V92__add_crm_automation_versions_and_runs.sql`.

## Product Shape

The CRM should expose a "Conversation Trees" workspace as a specialized view over automations, not as a detached table of prompts.

Recommended route shape:

- `/crm/automations`: broad automation management remains the owner for save, publish, status, versions, dry-run, execute, and run history.
- `/crm/chat-optimizer`: remains the owner for conversation-quality sweeps, review items, applied optimizer runs, failed sweeps, and human approval.
- Optional later route: `/crm/conversation-trees` if the generic automations page becomes too broad. It should still read/write `crm_automations` through the existing automation APIs.

The UI should make the Sheet import visible as:

- Source import card: source Sheet name, tab, imported row count, rejected row count, mapping version, imported by, imported at.
- Tree canvas: trigger node, message nodes, condition nodes, memory/update nodes, agent nodes, and terminal outcome nodes.
- Field mapper: Sheet columns mapped to CRM contact fields, campaign fields, node config fields, and runtime context keys.
- Publish lane: draft, dry-run, review, publish, active, paused, rollback.
- Optimization lane: candidate changes, evidence, confidence, risk, review owner, and apply status.

## Sheet-To-CRM Import Contract

Do not bind implementation to whatever columns happen to exist in the current Sheet. Define a stable import schema and map the Sheet into it.

Minimum input fields:

| Canonical field | Meaning | Required |
| --- | --- | --- |
| `tree_key` | Stable campaign/tree id, for example `solar-q3-chatbot` | Yes |
| `node_key` | Stable node id from the Sheet row | Yes |
| `parent_node_key` | Parent node id; empty for trigger/root | No |
| `branch_label` | Branch name such as `true`, `false`, `interested`, `not_interested`, `needs_info` | No |
| `node_type` | CRM automation step type, or a Sheet alias that maps to one | Yes |
| `channel` | `sms`, `email`, `chat`, `whatsapp`, `voice`, or `internal` | No |
| `message_body` | Message, prompt, or reply text | For send/generate nodes |
| `condition_field` | Runtime field used by condition/switch nodes | For branch nodes |
| `condition_operator` | `equals`, `contains`, `exists`, `greater_than`, etc. | For branch nodes |
| `condition_value` | Expected value for the branch | For branch nodes |
| `crm_field_updates` | JSON object or key-value list for CRM field updates | No |
| `tags_to_add` | Comma-separated tags | No |
| `list_action` | Add/remove list membership | No |
| `goal_event` | Outcome event that ends or scores the path | No |
| `safety_policy` | Human-review, opt-out, compliance, or send guardrail metadata | No |
| `success_metric` | Reply, booked call, qualified, conversion, handoff, opt-out, etc. | No |

The importer should produce one `Automation` draft:

- `id`: stable tree key or generated CRM automation record key.
- `name`: campaign/tree display name.
- `trigger`: usually `manual_trigger`, `api_trigger`, `webhook_received`, `sms_replied`, `email_replied`, `contact_created`, or `list_joined`.
- `steps`: nested `AutomationStep[]` with `trueSteps` and `falseSteps` for branchable nodes.
- `workflowMetadata.source`: `ai-generated` is already supported, but imported Sheets should use a new source value such as `sheet-import` after the model type is extended.
- `compiledPlan`: generated by existing compile logic and preserved for publish readiness.

## Node Mapping

Use existing node types first.

| Conversation concept | Existing step type |
| --- | --- |
| Send SMS | `send_sms` |
| Send email | `send_email` |
| Wait | `delay` |
| Wait for reply/event | `wait_for_event` |
| Branch on CRM/runtime value | `condition`, `crm.control.if`, `crm.control.switch` |
| Add/remove tag | `add_tag`, `remove_tag` |
| Add/remove list | `add_to_list`, `remove_from_list` |
| Update contact field | `update_field`, `crm.entity.contact.update` |
| Store short-term context | `crm.memory.short_term.set` |
| Read short-term context | `crm.memory.short_term.get` |
| Read/write long-term profile | `crm.memory.long_term.*` |
| Summarize/classify/sentiment | `ai_summarize`, `ai_classify`, `ai_sentiment` |
| Agentic analysis or rewrite | `agent_runner` |
| Send context into chat | `crm.bridge.to_chat.send_context` |
| Audit marker | `crm.control.log` |
| Goal/outcome | `goal` |
| External tool | `webhook` or `mcp_server` |

Only add new node types when a conversation-specific behavior cannot be expressed with the current palette. Likely additions:

- `conversation.intent.classify`: classify inbound reply into approved branch labels.
- `conversation.reply.suggest`: generate a proposed reply, review-gated by default.
- `conversation.handoff.create`: create an owner assignment or human takeover.
- `conversation.outcome.record`: persist conversion, disqualification, opt-out, no-response, or booked-call outcome.

## Implementation Phases

### P0: Normalize The Sheet And Campaign Evidence

Goal: create a repeatable import preview without live sends.

Tasks:

- Export or fetch the Google Sheet into a local canonical JSON/CSV fixture.
- Add a parser that maps Sheet columns to the canonical import contract.
- Add validation for duplicate `node_key`, missing parent nodes, unreachable nodes, unsupported node types, invalid JSON, and unsafe send defaults.
- Generate an import preview artifact with row counts, rejected rows, inferred triggers, branch counts, terminal nodes, required CRM fields, and safety policy summary.
- Keep the first pass offline or file-based. Add Google Sheets API access after the mapping is stable.

Acceptance:

- A sample Sheet export compiles into a deterministic `Automation` JSON draft.
- No live CRM write is required to validate the import.
- Invalid rows produce actionable errors tied to Sheet row numbers.

### P1: Save As CRM Automation Drafts

Goal: make imported trees visible and editable in CRM.

Tasks:

- Extend `AutomationWorkflowSource` with `sheet-import`.
- Add an import action to the automations page or a narrow import utility near the CRM growth tools.
- Use `createCrmAutomation` and `updateCrmAutomation` to save drafts through `/backend/crm/automations`.
- Use existing normalization, validation, and `compiledPlan` generation before saving.
- Show source metadata and rejected-row report in the UI.
- Keep imported automations in `draft` until dry-run passes.

Acceptance:

- Imported tree appears in `/crm/automations`.
- Tree can be opened in the existing WorkflowBuilder.
- Save, update, publish, versions, restore, dry-run, execute, and runs still use the existing backend endpoints.

### P2: Conversation Runtime Triggers

Goal: connect actual campaign replies and events to the tree.

Current backend auto-send only wires `contact_created` triggers through `CrmAutomationTriggerService`. The runtime supports more trigger names, but the real event dispatch layer must be connected per channel before claiming live conversation-tree automation.

Tasks:

- Add dispatch hooks for `sms_replied`, `email_replied`, `webhook_received`, and `api_trigger` where inbound campaign events enter the system.
- Normalize inbound reply context keys:
  - `conversation.id`
  - `conversation.channel`
  - `conversation.latest_message`
  - `conversation.intent`
  - `contact.record_key`
  - `campaign.key`
  - `source.message_id`
  - `last_message`
- Feed those keys into `FrontendAutomationRunRequest.context`.
- Keep first live execution review-gated for generated replies and external tool calls.
- Persist run history in `crm_automation_runs` and message/action artifacts in the chat conversation-control tables when applicable.

Acceptance:

- A test inbound reply can dry-run the correct branch.
- A controlled execute run records branch taken, side effects, emitted events, and run summary.
- Generated replies are proposed as review items before auto-send unless explicitly approved.

### P3: Agentic Optimization Loop

Goal: let agents optimize the tree from campaign outcomes without unreviewed mutation.

Loop:

1. Collect conversation transcripts, CRM rollups, delivery/read/reply signals, opt-outs, booked calls, qualified outcomes, and manual handoffs.
2. Build optimizer input artifacts using the conversation optimizer pattern already used for `communication-matrix` and `conversation.analyze`.
3. Score every node and edge:
   - reply rate
   - positive intent rate
   - conversion rate
   - no-response timeout
   - opt-out/complaint risk
   - manual takeover rate
   - branch confidence
4. Generate candidate changes:
   - add branch
   - merge branch
   - rewrite message
   - change condition threshold
   - add tag/list/field update
   - add human-review checkpoint
   - pause risky node
5. Store suggestions as review items with evidence, risk, and before/after diff.
6. Human approves selected suggestions.
7. Apply suggestions by creating a new automation version, not by mutating the active version in place.
8. Run A/B or canary traffic before promoting broadly.

Acceptance:

- The optimizer never edits active production trees directly.
- Every proposed change has evidence, confidence, risk, and rollback target.
- Approved changes publish a new version with run-history continuity.

### P4: Controlled Live Rollout

Goal: safely use the tree for real campaigns.

Tasks:

- Start with internal contacts or a small seeded list.
- Use dry-run plus execute proof on one known target contact.
- Enable live send for one channel at a time.
- Monitor opt-outs, failed sends, manual takeover, and reply sentiment.
- Automatically pause on threshold breaches.
- Keep rollback one click via automation version restore.

Acceptance:

- Live proof includes session/auth, backend route, DB run record, branch result, channel send evidence, and UI visibility.
- Rollback proof restores the previous published version.

## Data Model Recommendation

Use existing tables first:

- `crm_automations`: tree definition and current draft/active status.
- `crm_automation_versions`: immutable published snapshots.
- `crm_automation_runs`: dry-run and execute evidence.
- service-run artifacts: optimizer inputs, outputs, and review state.
- chat conversation-control artifacts/actions: proposed replies and human approvals.

Add a new table only if import lineage cannot be tracked cleanly inside automation metadata:

```sql
crm_conversation_tree_imports
- id
- organization_id
- workspace_id
- automation_record_key
- source_type
- source_ref
- source_tab
- mapping_version
- imported_by_user_id
- row_count
- rejected_row_count
- preview_artifact_ref
- created_at
```

This table should not own the tree graph. It should own import lineage only.

## Guardrails

- Default imported trees to `draft`.
- Require dry-run before publish.
- Require human approval before agent-generated copy goes live.
- Require explicit opt-in before auto-send on SMS or email.
- Treat unsubscribe/suppression as terminal and non-bypassable.
- Store every optimizer proposal as a review item with evidence.
- Preserve version history and rollback.
- Keep live execution channel-scoped; do not enable all channels at once.
- Never use raw Sheet data as trusted runtime state. Normalize, validate, and store through CRM contracts.

## Proof Lanes

Keep proof separated:

- Source proof: parser tests, model tests, compile-plan tests.
- Backend proof: `/backend/crm/automations` create/update/publish/dry-run/execute/runs.
- Database proof: `crm_automations`, `crm_automation_versions`, `crm_automation_runs`, and optional import-lineage rows.
- Browser proof: `/crm/automations` and `/crm/chat-optimizer` display the imported tree and review state.
- Runtime proof: inbound event triggers the intended branch with expected context.
- Live-send proof: channel provider confirms delivery or records failure.
- Optimizer proof: suggestion artifact, review item, approved apply, new version, rollback path.

## Recommended First Build Slice

Build the smallest useful path:

1. Create a canonical CSV/JSON fixture from the Sheet.
2. Build an importer that outputs an `Automation` draft JSON.
3. Add tests for tree validation and branch nesting.
4. Save the draft through the existing automation API.
5. Dry-run the tree against a known contact context.
6. Show imported source metadata in the automations UI.
7. Run the existing conversation optimizer as advisory only.

Do not start with autonomous live-send optimization. Start with deterministic import, editable graph, dry-run evidence, and review-gated suggestions. That gives the CRM a real conversation tree while keeping live campaign behavior reversible.
