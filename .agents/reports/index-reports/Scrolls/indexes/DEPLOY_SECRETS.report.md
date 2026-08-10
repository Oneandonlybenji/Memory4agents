# Linode Production Credentials And Integrations — Repo Audit

> Names-only companion report for
> [`.agents/Scrolls/indexes/DEPLOY_SECRETS.md`](../../../../Scrolls/indexes/DEPLOY_SECRETS.md).
> No credential values were read into or recorded in this report.

## Outcome

**Decision: partially execute.** The repo-wide inventory and production handoff are
complete. Pushing credentials is not safe yet because the current release workflow
does not materialize provider credentials, the env registry does not cover all
production consumers, and the configured Linode SSH probe failed on 2026-07-24.
Remote `/etc/wa-aas/*.env` contents and runtime integration health therefore remain
unverified.

The production credential model must be split into four stores:

1. GitHub repository or organization secrets for automatic standby staging.
2. The protected GitHub `production` Environment for reconcile and break-glass
   operations.
3. `/etc/wa-aas/backend.env` and `/etc/wa-aas/frontend.env` on each Linode node.
4. Provider dashboards plus the application's encrypted, owner-scoped integration
   credential store.

Do not push every catalog key or copy a local env file wholesale. Push core
Linode/runtime configuration first, then only the provider groups that have an
explicit production promotion record and live proof.

## Scope and sources audited

The names-only pass covered:

- 17,164 tracked paths with static runtime-env, placeholder, workflow-secret, and
  env-example scanning.
- 29 visible env-like files, including root/launch envs, app and service examples,
  the production template, SOPS example, SIP example, and systemd examples.
- `launch/env/registry.mjs` and its generated
  `launch/env/deployment-secret-manifest.json`.
- `launch/env/prod.env.example`, the same-name local `prod.env`, and integration
  examples. Values were not reported.
- All GitHub workflows that reference secrets.
- Production Compose, systemd generation, provisioning, blue/green, reconcile,
  rollback, DR, and external-secret loader scripts.
- The backend Micronaut configuration and integration runtime credential service.
- The credential matrix, chat provider capability catalog, and operator integration
  health registry.

Key source paths:

- `launch/env/registry.mjs`
- `launch/env/deployment-secret-manifest.json`
- `launch/env/prod.env.example`
- `.github/workflows/release-train.yml`
- `.github/workflows/reconcile.yml`
- `.github/workflows/deploy-production.yml`
- `apps/app-shell-app/platform-ops/scripts/deploy/write-github-actions-deploy-config.sh`
- `apps/app-shell-app/platform-ops/scripts/deploy/provision-vps.sh`
- `apps/app-shell-app/platform-ops/scripts/deploy/secrets-loader.sh`
- `launch/compose.prod.yaml`
- `services/chat/chat-gateway/src/main/resources/application.yml`
- `services/chat/chat-gateway/src/main/kotlin/chat/gateway/chat/ChatIntegrationProviderCatalog.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/integrations/health/IntegrationHealthController.kt`
- `apps/app-shell-app/content/integrations/src/data/credential-matrix.json`

## Inventory findings

| Surface | Current result | Production meaning |
| --- | ---: | --- |
| Registry definitions | 684 names | Useful canonical inventory, but not whole-repo complete |
| Static runtime usage | 960 names | 523 registered; 437 unregistered |
| Production template | 185 names | Name set matches the local `prod.env`; values were not assessed |
| Production-template registry drift | 34 names | Includes Infobip, Messenger, Stripe, and Twilio messaging names |
| Backend `application.yml` | 403 placeholders | 76 are unregistered |
| Credential matrix | 129 providers / 517 env names | Only 21 rows claim backend runtime support |
| Generated `deploy-production` target | 18 required / 7 optional secrets | Internally matches the registry, not the live workflows completely |
| Break-glass workflow | 36 secret names | All 36 exist in the registry |
| Release-train workflow | 40 secret names | 6 blue/green node names are unregistered |
| Reconcile workflow | 13 secret names | 7 topology/alerting names are unregistered |

The 437 unregistered static names include operator tooling, tests, templates, and
runtime consumers, so they are not all production blockers. The focused production
drift is still material:

- Backend runtime gaps include `INFOBIP_*`, `MESSENGER_*`, `STRIPE_*`,
  `DATADOG_*`, `POSTHOG_*`, `MIXPANEL_*`, `OTEL_*`, asset lifecycle names,
  database-pool names, and `GAME_INGEST_TOKEN`.
- Compose/runtime gaps include `BACKEND_IMAGE`, `FRONTEND_IMAGE`,
  `BLUEGREEN_TARGET_COLOR`, `CLOUDFLARE_TUNNEL_TOKEN`, MinIO, Grafana, and
  monitoring names.
- Release topology gaps are `NODE_BLUE_HOST`, `NODE_BLUE_HOST_ED25519_KEY`,
  `NODE_BLUE_ORIGIN_IP`, `NODE_GREEN_HOST`,
  `NODE_GREEN_HOST_ED25519_KEY`, and `NODE_GREEN_ORIGIN_IP`.
- Alerting gaps include `ALERT_WEBHOOK_URL`, `PAGERDUTY_ROUTING_KEY`, and
  `CLOUDFLARE_ACCOUNT_ID`.

## What must be provisioned

### 1. Deploy access and blue/green topology

For routine standby staging, populate GitHub repository or organization secrets:

- `DEPLOY_SSH_PRIVATE_KEY`
- `NODE_BLUE_HOST`
- `NODE_BLUE_HOST_ED25519_KEY`
- `NODE_BLUE_ORIGIN_IP`
- `NODE_GREEN_HOST`
- `NODE_GREEN_HOST_ED25519_KEY`
- `NODE_GREEN_ORIGIN_IP`
- `REMOTE_USER`
- `REMOTE_ROOT`
- `REMOTE_BUN_BIN`

The same job also needs the host, database, auth/encryption, Cloudflare, and
installer configuration consumed by
`write-github-actions-deploy-config.sh`. `stage-candidate` does **not** declare
`environment: production`, so production-Environment-only secrets are invisible to
that job.

For manual break-glass deployment, populate the protected GitHub `production`
Environment with the 36 names in `DEPLOY_SECRETS.md`, including
`REMOTE_HOST_ED25519_KEY`. Keep reconcile/rollback alerting and Cloudflare names in
the store visible to those jobs.

### 2. Core Linode backend runtime

Each node must have a mode-`600` `/etc/wa-aas/backend.env`. At minimum, reconcile
these generated target contracts:

- Backend: `APP_ENV`, `DATABASE_URL`, `FINANCE_INGESTION_TOKEN`,
  `INTERNAL_API_BASE_URL`, `REDIS_URL`,
  `WA_AAS_ALLOW_LOCAL_APP_ROUTES_WITHOUT_SESSION`,
  `WA_AAS_ALLOW_LOCAL_CREATIVE_ROUTES_WITHOUT_SESSION`, and
  `WA_AAS_BACKEND_PROXY_MODE`.
- Chat gateway: `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `REDIS_URL`, and
  `MICRONAUT_ENVIRONMENTS`.
- Service-run: `APP_ENV`, `INTERNAL_API_BASE_URL`, and the eight canonical
  `INTEGRATION_TWILIO_*` required names in the generated manifest.
- Integration credential encryption:
  `CHAT_INTEGRATION_SECRETS_MASTER_KEY`,
  `CHAT_INTEGRATION_SECRETS_KEY_VERSION`, and, during rotation only,
  `CHAT_INTEGRATION_SECRETS_PREVIOUS_KEYS`.

The provisioner currently writes `DB_*` and `MICRONAUT_ENVIRONMENTS` but does not
deliver every generated backend-required name. That is a contract mismatch to fix,
not a reason to bypass the checks.

### 3. Core Linode frontend runtime

`/etc/wa-aas/frontend.env` must contain public configuration only. Reconcile
`NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_BACKEND_ORIGIN`, `PUBLIC_APP_ORIGIN`,
bind/port configuration, and explicitly public tracking IDs. Never put provider
tokens, signing secrets, database credentials, or private service tokens in this
file.

### 4. Promoted provider groups

There are two different current "production" catalogs:

- The operator health registry marks 13 cross-domain providers production.
- The chat capability catalog exposes 13 chat providers in production.

Their union is the 19 groups below. This is a candidate review set, not permission
to enable all 19. For each enabled feature, materialize the listed backend runtime
names and keep provider-side webhook/signing configuration synchronized.

| Provider | Shared backend runtime group |
| --- | --- |
| Ably | `ABLY_API_KEY` |
| Twilio | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`; add `TWILIO_FROM_NUMBER`, owner ID, SMS/voice/browser/call-status/WhatsApp URLs, API key SID/secret, and TwiML app SID only for enabled channels |
| WhatsApp Cloud | `WHATSAPP_CLOUD_API_ACCESS_TOKEN`, `WHATSAPP_CLOUD_API_PHONE_NUMBER_ID`, `WHATSAPP_WEBHOOK_VERIFY_TOKEN`, owner ID, API version, validation flag |
| Infobip | `INFOBIP_API_KEY`, `INFOBIP_WEBHOOK_SECRET`, sender IDs, owner ID, channel webhook URLs, voice application/configuration IDs, validation flag |
| Mailgun | `MAILGUN_API_KEY`, `MAILGUN_WEBHOOK_SIGNING_KEY`, domain, inbound owner, inbound webhook URL, default sender |
| iMessage relay | `IMESSAGE_RELAY_URL`, `IMESSAGE_WEBHOOK_TOKEN`, owner ID, validation flag |
| Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_WEBHOOK_SECRET_TOKEN`, default chat, owner ID, webhook URL, validation flag |
| Slack | `SLACK_BOT_USER_OAUTH_TOKEN`, `SLACK_SIGNING_SECRET`, workspace, default channel, owner ID, webhook URL, validation flag |
| Microsoft Teams | `TEAMS_CLIENT_SECRET`, tenant/client IDs, default chat, owner ID, bot endpoint |
| Discord | `DISCORD_BOT_TOKEN`, application/guild/default-channel IDs, owner ID, webhook URL |
| Messenger | `MESSENGER_PAGE_ACCESS_TOKEN`, `MESSENGER_WEBHOOK_VERIFY_TOKEN`, page ID, owner ID, webhook URL, API version, validation flag |
| LinkedIn | `LINKEDIN_ACCESS_TOKEN`, company page ID, API version |
| X | `X_ACCESS_TOKEN` |
| Bland.ai | `BLAND_AI_API_KEY`, from number, default voice, webhook URL |
| Google Calendar | `GOOGLE_CALENDAR_CLIENT_SECRET`, client ID, redirect URI, post-connect path |
| Square | `SQUARE_ACCESS_TOKEN`, `SQUARE_WEBHOOK_SIGNATURE_KEY`, application/location IDs, environment, webhook URL |
| Sezzle | `SEZZLE_PRIVATE_KEY`, environment, webhook URL |
| Paddle | `PADDLE_API_KEY`, `PADDLE_CLIENT_TOKEN`, `PADDLE_WEBHOOK_SECRET_KEY`, price ID, environment, webhook URL |
| Authorize.Net | `AUTHNET_TRANSACTION_KEY`, `AUTHNET_SIGNATURE_KEY`, API login ID, environment, webhook URL |

The actual Micronaut runtime consumes mostly bare names. The registry and
service-run contract prefer many `INTEGRATION_*` names. `deploy.local.sh` performs
some canonical-to-bare normalization, but writing canonical names directly to
`/etc/wa-aas/backend.env` will not configure every provider. Resolve that alias
contract before automating secret materialization.

Keep Stripe, Plaid, Lead Caravan direct-charge rails, ad conversions, AI providers,
and the asset object store inert until their documented promotion gate and
provider-specific live proof are complete. The production template currently has
no completed promotion-log entries.

## Delivery-path blockers

1. `release-train.yml` can stage automatically, but its staging job cannot see
   protected production-Environment secrets.
2. `write-github-actions-deploy-config.sh` exports core deploy configuration only;
   it exports no provider credential groups.
3. Routine `deploy-all.sh` preserves `/etc/wa-aas/*.env`. It cannot add missing
   credentials.
4. `provision-vps.sh` rewrites both runtime env files. Its extra-runtime allowlist
   forwards all `INTEGRATION_*` names and only part of the bare production
   template. Important uncovered bare groups include Bland.ai, Infobip, Slack,
   Teams, Discord, Stripe, Lead Caravan, and Twilio browser-voice credentials.
5. `secrets-loader.sh` supports Doppler, 1Password, Vault, SOPS, and local env
   input, but no production workflow invokes it.
6. The SOPS lane is documented and guarded against plaintext commits, but the repo
   does not prove a production runner decrypt-and-materialize path.
7. The credential matrix omits Bland.ai and Google Calendar even though the
   operator health registry marks them production.
8. `launch/env/prod.env.example` still labels Authorize.Net as lacking a webhook
   verifier, while the current backend health registry says a dedicated verifier
   exists.

## Local secret hygiene

- Root `.env`, `launch/env/prod.env`, and the local deploy config are present with
  permissive filesystem modes in this checkout. They are not approved production
  stores.
- `apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.sh` is tracked and
  locally modified even though `.gitignore` names its aliases. Exclude it from any
  production commit and migrate any real credentials to the approved secret store.
- The high-confidence repository secret scan passed, but that does not prove that
  ignored local files or remote Linode files are safe.

If any of those local files contain live credentials and have been shared or
committed, rotate the affected provider credentials rather than merely deleting the
file.

## Safe production sequence

1. Choose one automated source: protected GitHub secrets or one supported external
   secret backend. Do not maintain parallel plaintext copies.
2. Make the release-train staging job's store scope explicit: either use reviewed
   repository/organization secrets or gate the job with `environment: production`.
3. Register the missing topology/runtime names and align canonical
   `INTEGRATION_*` aliases with the bare Micronaut names.
4. Extend the deploy writer/materializer so it renders an allowlisted, names-only
   reviewed provider set to each node's `/etc/wa-aas/backend.env` using atomic
   replacement and mode `600`.
5. Populate deploy access, core backend/frontend configuration, and the integration
   encryption master key.
6. Add one promoted provider group at a time. Configure the matching provider
   webhook/signing settings.
7. Run the probes below before restart, then restart one standby node, validate it,
   and only then use the normal promotion/reconcile lane.

Names-only remote inspection:

```bash
sudo stat -c '%a %U:%G %n' /etc/wa-aas/backend.env /etc/wa-aas/frontend.env
sudo awk -F= '/^[A-Z][A-Z0-9_]*=/{print $1}' /etc/wa-aas/backend.env | sort
sudo awk -F= '/^[A-Z][A-Z0-9_]*=/{print $1}' /etc/wa-aas/frontend.env | sort
```

Focused repo checks:

```bash
bun run repo:run env:generate:check
bun run repo:run env:check
bun run repo:run env:doctor --profile backend
bun run repo:run env:probe --tier production --target deploy-production
bun run repo:run env:probe --tier production --target backend
bun run repo:run env:probe --tier production --target service-run
bun run security:secrets
bun run repo:run preflight:linode --updates --probe-ssh
```

Runtime proof must include systemd status, backend health, an authenticated
`/backend/integrations/health` read, and provider-specific live transaction or
webhook proof. A source/config check is not a substitute for Linode runtime proof.

## 2026-07-24 verification status

| Check | Result |
| --- | --- |
| `bun run repo:run env:generate:check` | Pass |
| `bun run repo:run env:doctor --profile backend` | Pass for this local checkout |
| `bun run security:secrets` | Pass |
| `bun run repo:run env:check` | Fail: unregistered names; production-relevant drift listed above |
| `bun run repo:run preflight:linode` | Pass with warnings: no direct `LINODE_DATABASE_URL`; `REMOTE_USER=root` |
| `bun run repo:run preflight:linode --updates --probe-ssh` | Fail: configured Linode SSH target was unreachable |
| Remote env-name and runtime probe | Open; SSH blocker |

## Refresh and ownership

- The operator index is hand-curated:
  `.agents/Scrolls/indexes/DEPLOY_SECRETS.md`.
- The generated names-only manifest comes from `launch/env/registry.mjs`:
  `bun run repo:run env:generate`.
- Validate the generated manifest with:
  `bun run repo:run env:generate:check`.
- Validate this report/index link lane with:
  `bun run index:check`.
- Owners must update the registry, workflow wiring, provider promotion log, and
  runtime health evidence together. No single current source is complete enough to
  authorize a credential push by itself.
