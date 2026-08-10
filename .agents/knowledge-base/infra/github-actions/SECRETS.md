# GitHub Actions Secrets And Environments

This page captures the current secret and approval posture for GitHub Actions that touch infrastructure.

## Production deploy environment

The `Deploy Production` workflow expects a GitHub environment named `production`.

Source of truth:

- [../../DEPLOYMENT_SECRET_MANIFEST.md](../../DEPLOYMENT_SECRET_MANIFEST.md)
- [../../deployment-secret-manifest.json](../../deployment-secret-manifest.json)
- [.github/DEPLOY_SECRETS.md](../../../.github/DEPLOY_SECRETS.md)
- [.github/workflows/deploy-production.yml](../../../.github/workflows/deploy-production.yml)

The generated env manifest is authoritative for names, owners, and deployment-store mapping. This page is a human summary only.

## Required deploy secrets

- `DEPLOY_SSH_PRIVATE_KEY`
- `REMOTE_HOST`
- `REMOTE_USER`
- `REMOTE_ROOT`
- `REMOTE_BUN_BIN`
- `PUBLIC_APP_HOST`
- `API_HOST`
- `EVENTS_HOST`
- `WS_HOST`
- `ADMIN_HOST`
- `CADDY_EMAIL`
- `PUBLIC_APP_ORIGIN`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`

## Optional deploy secrets

- `ROOT_USER`
- `DEPLOY_PUBLIC_KEY_PATH`
- `AUTH_CSRF_SIGNING_SECRET`
- `CHAT_INTEGRATION_SECRETS_MASTER_KEY`
- `CHAT_INTEGRATION_SECRETS_KEY_VERSION`
- `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS`
- `DB_HOST`
- `DB_PARAMS`
- `CLOUDFLARE_SAAS_ENABLED`
- `EDGE_HOST`
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ZONE_ID`
- `CLOUDFLARE_ZONE_NAME`
- `CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH`
- `CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH`
- `CADDY_APT_KEY_FINGERPRINT`
- `BUN_INSTALL_SCRIPT_SHA256`
- `DEPLOY_ALLOW_UNPINNED_INSTALLERS`
- `SSH_ALLOWLIST_CIDR`
- `REMOTE_HOST_ED25519_KEY`

## Runtime integration secrets

Staging and production deployments should store provider values in GitHub environment secrets or the deployment secret store, then inject them only into backend/API and service-run worker processes.

Canonical Twilio names:

- `INTEGRATION_TWILIO_ACCOUNT_SID`
- `INTEGRATION_TWILIO_AUTH_TOKEN`
- `INTEGRATION_TWILIO_FROM_NUMBER`
- `INTEGRATION_TWILIO_INBOUND_OWNER_USER_ID`
- `INTEGRATION_TWILIO_SMS_WEBHOOK_URL`
- `INTEGRATION_TWILIO_VOICE_WEBHOOK_URL`
- `INTEGRATION_TWILIO_CALL_STATUS_WEBHOOK_URL`

Direct CRM data-pipeline commands may accept `TWILIO_ACCOUNT_SID` and `TWILIO_AUTH_TOKEN` as local/manual aliases. Do not expose Twilio or provider credentials through `NEXT_PUBLIC_*` variables or frontend-only deployment environments.

## Approval posture

- The deploy workflow targets the `production` environment and should rely on environment approval rules before live deployment.
- Host key verification is part of the deploy workflow and should remain enabled.
- Secrets should remain environment-scoped where possible instead of repository-wide.

## Handling rules

- Do not copy secret values into checked-in files.
- Do not store the generated temporary deploy config outside the runner temp path.
- Keep GitHub secret names aligned with the script-owned deploy config contract.
