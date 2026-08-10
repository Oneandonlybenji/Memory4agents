# Production logging checklist

`services/App-Shell/platform/observability` owns the shared production logging contract. Every cataloged app, subapp, and service must have a logging coverage record in `production-logging.ts`.

## Required baseline

- [ ] Emit structured logs or structured platform events instead of free-form production-only output.
- [ ] Include `timestamp`, `level`, `service`, `environment`, `event`, and a stable message.
- [ ] Include `request_id` and `trace_id` when the runtime has request or trace context.
- [ ] Include `tenant_id`, `workspace_id`, or `organization_id` only when operationally needed and safe.
- [ ] Redact authorization headers (`authorization`, `authorization_header`, `auth_header`), cookies (`cookie`), session identifiers (`session`), tokens (`token`, `access_token`, `refresh_token`), API keys (`api_key`), passwords, payment data (`payment_data`, `payment_card`), private keys (`private_key`), provider secrets (`provider_secret`), secrets, and private customer payloads (`private_customer_payload`, `customer_payload`).
- [ ] Keep browser/client logs minimal and route operational failures through shell or platform event telemetry.
- [ ] Use `debug` only for local development, `info` for lifecycle events, `warn` for degraded recoverable states, `error` for failed operations, and `fatal` only when the process cannot continue.
- [ ] Log security-relevant events: auth failures, permission denials, CSRF/rate-limit blocks, webhook signature failures, provider credential failures, and privilege changes.
- [ ] Log integration and queue boundaries: provider failures, retries, dropped events, stale snapshots, sync failures, and DLQ/replay decisions.
- [ ] Attach runbook ownership so operators know who responds and where to triage.

## Coverage workflow

- [ ] Add a `PRODUCTION_LOGGING_COVERAGE` record for every new `app`, `subapp`, or `service` entry in `module-catalog.yml`.
- [ ] Pick the narrowest valid `loggingSurface`: `shell-platform-events`, `backend-structured-logger`, `service-json-stdout`, `client-error-boundary`, `tooling-stdout`, or `documented-transitional`.
- [ ] Set `coverageStatus` to `instrumented` only when production runtime logging already exists.
- [ ] Set `coverageStatus` to `catalog-covered` when logging is supplied by a parent shell/backend boundary.
- [ ] Set `coverageStatus` to `transitional` when the module is not promoted but has an explicit logging owner and migration path.
- [ ] Add or update a test when changing the coverage contract.
- [ ] Update this checklist or an ADR if the strategy changes.

## Do not log

- [ ] Secrets, provider secrets, tokens, passwords, cookies, sessions, private keys, signing secrets, webhook secrets, or database URLs.
- [ ] Full request or response bodies by default.
- [ ] Raw payment data, private customer payloads, health data, legal documents, or unredacted PII.
- [ ] Stack traces to user-visible client surfaces.
- [ ] Duplicate high-volume heartbeat logs without sampling or aggregation.

## Operator-ready signal examples

```json
{
  "timestamp": "2026-05-27T14:22:31.123Z",
  "level": "error",
  "service": "chat-gateway-service",
  "environment": "production",
  "event": "provider.delivery_failed",
  "request_id": "req_abc123",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "tenant_id": "tenant_123",
  "provider_id": "whatsapp",
  "duration_ms": 843,
  "error": {
    "name": "ProviderTimeoutError",
    "message": "Provider request timed out"
  }
}
```
