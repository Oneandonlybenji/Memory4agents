# Chat Provider Fallback Runbook

This runbook covers launch support for Chat provider degradation and sync failures.

## Signals

- `chat.provider.degraded`: a configured chat provider failed, timed out, or returned an unusable response.
- `chat.sync.failed`: a provider or directory sync failed and the UI should keep existing data visible while operators investigate.

## First Checks

1. Confirm whether the affected provider is enabled in `NEXT_PUBLIC_CHAT_ENABLED_INTEGRATION_PROVIDERS`.
2. Check the provider status in the Chat integration health panel.
3. Confirm the backend credentials and webhook secret for the provider are present in the target environment.
4. Check recent platform events for the affected workspace and route.

## Recovery

1. Leave deterministic inbox assistant fallback enabled unless live provider responses were validated in the target environment.
2. If a provider is unhealthy, remove it from `NEXT_PUBLIC_CHAT_ENABLED_INTEGRATION_PROVIDERS` for the next deploy or disable it in the runtime configuration.
3. Retry manual sync after credentials, webhook URLs, and provider status are corrected.
4. Re-enable the provider only after the Chat smoke path can load the inbox, send a non-customer sandbox message, and report no new `chat.provider.degraded` or `chat.sync.failed` events.
