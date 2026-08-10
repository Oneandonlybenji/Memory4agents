# Chatbot Conversation Control Rollback Runbook

## Disable

1. Set `NEXT_PUBLIC_CHATBOT_CONTROL_LIMITED_AUTO_SEND_ENABLED=false`.
2. Set `NEXT_PUBLIC_CHATBOT_CONTROL_APPROVE_TO_SEND_ENABLED=false`.
3. Set `NEXT_PUBLIC_CHATBOT_CONTROL_ACTION_QUEUE_ENABLED=false`.
4. Set `NEXT_PUBLIC_CHATBOT_CONTROL_DECISIONS_ENABLED=false`.
5. Clear `NEXT_PUBLIC_CHATBOT_CONTROL_CHANNEL_ALLOWLIST`.

## Verify

- Confirm the UI no longer shows conversation-control actions.
- Confirm new assistant/chatbot responses are presented as normal text or drafts only.
- Confirm no new `chat.conversation_control.action_queued` or `chat.conversation_control.action_executed` events are emitted after disable time.
- Confirm existing queued actions remain persisted for audit but are not executed.

## Recover

- Re-enable decisions first, then action queue visibility, then approve-to-send.
- Re-enable limited auto-send only after live audit proof confirms the target channel, rule, workspace mode, cooldowns, and stop conditions.
