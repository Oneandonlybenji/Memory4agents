# CRM Production Quality Gates

## Blocking Workspace Gates

- `bun run --cwd apps/crm-tool test`
- `bun run --cwd apps/crm-tool quality:production`
- `bun run quality:crm-launch`
- `bun run quality:crm-e2e`
- `crm service smoke tests`
- `staging live read/write/review-approval proof`
- `twilio-only` staging provider proof while non-Twilio providers remain deferred

## Production Readiness Coverage

The gate blocks on production-scope route coverage, CRM readiness tests, workspace lint/typecheck, and the native CRM CI build.

## Service Smoke Coverage

`bun run quality:crm-e2e` runs local CRM service smoke checks for:

- `services/crm/data-pipeline`
- `services/crm/sales-pipeline`
- `services/crm/external-api-handler`

Staging sign-off must add evidence for a live CRM read, live CRM write, enrichment run, review approval, backend application result, and refreshed CRM UI view.

## Twilio-Only Provider Profile

The current reduced production provider profile is `twilio-only`. It requires `INTEGRATION_TWILIO_ACCOUNT_SID` and `INTEGRATION_TWILIO_AUTH_TOKEN`, and live provider execution is limited to `twilioLookupPhoneValidator`.
