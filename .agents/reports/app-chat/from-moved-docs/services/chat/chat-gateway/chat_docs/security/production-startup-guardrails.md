# Production Startup Guardrails

Date: 2026-04-28

The backend fails startup in the `prod` Micronaut environment when security-critical defaults are unsafe.

## Enforced Checks

- `AUTH_CSRF_SIGNING_SECRET` must be non-development and at least 32 characters.
- `auth.session.cookie-secure` must be true.
- `CHAT_INTEGRATION_SECRETS_MASTER_KEY` must be configured so saved integration credentials are encrypted.
- `finance.ingestion.token` must be at least 32 characters when finance ingestion is enabled.
- Provider webhook verification cannot be disabled in production for Mailgun, Twilio, WhatsApp, iMessage, Slack, or Telegram.
- Configured inbound webhook URLs must have matching strong signing secrets for Mailgun, Twilio, Square, Authorize.net, Paddle, Sezzle, and Telegram.
- Configured inbound owners for iMessage or Slack must have matching strong verification/signing secrets.

## Red-Team Validation

In staging, intentionally remove or weaken one setting at a time and confirm the backend refuses to start before serving requests. Do not run these checks against production unless a rollback window is open.
