# Chatbot Conversation Control Admin Notes

## Rule Authoring

- Keep communication-matrix rows inactive until copy, trigger, channel, use case, and approval state are reviewed.
- Use `suggest_only` for draft, ambiguous, low-confidence, or unapproved rows.
- Use `draft_only` when the system may create saved draft actions but must not queue sends.
- Use `approve_to_send` only when a human must approve each outbound message.
- Use `auto_send_limited` only behind production readiness evidence and channel allowlists.

## Approval Modes

- Workspace mode is the ceiling. Per-rule automation cannot exceed it.
- Unknown speaker roles, sensitive inferences, untrusted channel data, first-run automation, low confidence, and explicit rule review requirements force human review.
- Auto-send decisions must require approval and include channel metadata.

## Stop Conditions

- Opt-out language, closed or archived conversations, account lockout, workspace deactivation, and missing provider credentials block automation.
- Cooldowns are evaluated per rule, conversation, contact, and channel.
- The emergency kill switch blocks automated outbound control before rule evaluation.

## Audit Review

- Use `supportLookupKey` to find the persisted action record.
- Review `decisionId`, `ruleId`, `conversationId`, `workspaceId`, `actorUserId`, `sourceMessageId`, `status`, `approvalStatus`, `executionResult`, and platform events.
- Expected platform events include action created, queued, approved, executed, skipped, failed, and rolled back.
