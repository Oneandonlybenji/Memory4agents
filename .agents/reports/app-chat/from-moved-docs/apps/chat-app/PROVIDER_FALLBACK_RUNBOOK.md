# Chat Provider Fallback Runbook

This runbook covers Chat provider fallback and degraded-provider handling for Full GA.

## Owned Contracts

- Chat app data sync: `POST /backend/chat-app/sync`.
- Integration manual sync: `POST /backend/chat/settings/manual-sync`.
- Outbound provider sends: `POST /backend/{provider}/chat/{chatId}/messages`.
- Contract source: `CHAT_SYNC_PROVIDER_ROUTE_CONTRACTS` and `CHAT_OUTBOUND_PROVIDER_ROUTE_CONTRACTS` in `@wa-aas/chat-contracts/chat-events`.
- Browser route policy: `apps/chat-app/src/app/api/backend/route-policy.ts`.

## Detection

- Provider degradation event: `chat.provider.degraded`.
- Sync failure event: `chat.sync.failed`.
- Assistant provider events: `assistant.provider.failed`, `assistant.fallback.used`, and `assistant.provider.dry_run`.
- Short-term memory records still capture local operator details for message send and conversation-state mutations.

## Triage

1. Check whether the affected route is a sync route, outbound provider route, or assistant provider route.
2. Confirm the route is allowed by the Chat backend facade policy.
3. Check provider credentials and webhook health in staging or production secret management.
4. Check whether the client queued the action for retry.
5. For outbound sends, distinguish provider send failure from realtime confirmation failure. A provider send may succeed even when Ably confirmation is degraded.

## Fallback Behavior

- Assistant live-provider failure falls back to the deterministic local inbox assistant and emits fallback telemetry without prompt text.
- Conversation-state failures queue a retry and emit `chat.sync.failed`.
- Outbound provider sends stay failed and retryable when the provider send fails.
- Outbound provider sends stay sent when the provider accepts the message but realtime confirmation fails; `chat.provider.degraded` records the degraded confirmation path.

## Recovery

1. Restore the provider credential or backend dependency.
2. Re-run manual sync when the affected provider supports it.
3. Ask the operator to use queued retry controls for failed message sends or queued conversation-state updates.
4. Confirm `chat.provider.degraded` and `chat.sync.failed` stop increasing for the provider.
5. Verify the route with the Chat app production contract test and route smoke entrypoint.

## Rollback

- Disable or remove the affected provider from `NEXT_PUBLIC_CHAT_ENABLED_INTEGRATION_PROVIDERS`.
- Keep the Chat route online with internal chat and deterministic assistant fallback.
- Leave offline fallback data disabled in production unless an explicit local/dev fallback mode is being tested.
