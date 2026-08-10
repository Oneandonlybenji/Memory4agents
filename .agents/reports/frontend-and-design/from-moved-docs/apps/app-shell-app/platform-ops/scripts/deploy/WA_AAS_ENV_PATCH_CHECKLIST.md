# WA-AAS Env Vars Patch Checklist

Goal: ensure `.env` contains all integration + Cloudflare vars needed by all apps and Cloudflare deploy wrapper paths.

- Scope file: `.env`
- Reference keys (canonical): `env/registry.mjs`
- Environment safety: keep real credentials in secret manager/local private files, never commit real production secrets.

## 1) Pre-flight
- [ ] Confirm `.env` is the active file (there is no `env/.env` in this checkout).
- [ ] Snapshot current env key counts.
  - `INTEGRATION_*` present in `.env`.
  - `CLOUDFLARE_*` present in `.env`.
  - `env/registry.mjs` integration/Cloudflare counts.
- [ ] Backup `.env` before patch.

## 2) Add missing integration vars (from `env/registry.mjs`)

### 2.1 Marketing / social integrations
- [ ] `INTEGRATION_GOOGLE_ADS_API_VERSION`
- [ ] `INTEGRATION_GOOGLE_ADS_CLIENT_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_CLIENT_SECRET`
- [ ] `INTEGRATION_GOOGLE_ADS_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_DEVELOPER_TOKEN`
- [ ] `INTEGRATION_GOOGLE_ADS_LOGIN_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_MANAGER_CUSTOMER_ID`
- [ ] `INTEGRATION_GOOGLE_ADS_REFRESH_TOKEN`
- [ ] `INTEGRATION_META_ADS_ACCESS_TOKEN`
- [ ] `INTEGRATION_META_ADS_AD_ACCOUNT_ID`
- [ ] `INTEGRATION_META_ADS_API_VERSION`
- [ ] `INTEGRATION_META_ADS_APP_ID`
- [ ] `INTEGRATION_META_ADS_APP_SECRET`
- [ ] `INTEGRATION_META_ADS_BUSINESS_MANAGER_ID`
- [ ] `INTEGRATION_META_ADS_PIXEL_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_ACCESS_TOKEN`
- [ ] `INTEGRATION_TIKTOK_ADS_ADVERTISER_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_API_VERSION`
- [ ] `INTEGRATION_TIKTOK_ADS_APP_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_BUSINESS_CENTER_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_PIXEL_ID`
- [ ] `INTEGRATION_TIKTOK_ADS_SECRET`
- [ ] `INTEGRATION_YOUTUBE_API_KEY`
- [ ] `INTEGRATION_YOUTUBE_API_VERSION`
- [ ] `INTEGRATION_YOUTUBE_CHANNEL_ID`
- [ ] `INTEGRATION_YOUTUBE_DEFAULT_CATEGORY_ID`
- [ ] `INTEGRATION_YOUTUBE_DEFAULT_PRIVACY_STATUS`
- [ ] `INTEGRATION_YOUTUBE_OAUTH_CLIENT_ID`
- [ ] `INTEGRATION_YOUTUBE_OAUTH_CLIENT_SECRET`
- [ ] `INTEGRATION_YOUTUBE_REFRESH_TOKEN`

### 2.2 Payments / identity / finance integrations
- [ ] `INTEGRATION_PLAID_ACCESS_TOKEN`
- [ ] `INTEGRATION_PLAID_CLIENT_ID`
- [ ] `INTEGRATION_PLAID_ENVIRONMENT`
- [ ] `INTEGRATION_PLAID_ITEM_ID`
- [ ] `INTEGRATION_PLAID_SECRET`
- [ ] `INTEGRATION_SECRETS_KEY_VERSION`
- [ ] `INTEGRATION_SECRETS_MASTER_KEY`
- [ ] `INTEGRATION_SECRETS_PREVIOUS_KEYS`
- [ ] `INTEGRATION_PROVIDERS`
- [ ] `INTEGRATION_TOOLS_ENABLED`

### 2.3 Other missing integration/config variables
- [ ] `INTEGRATION_EXAMPLES`

## 3) Add missing core Cloudflare vars (from `env/registry.mjs`)
- [ ] `CLOUDFLARE_API_TOKEN`
- [ ] `CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH`
- [ ] `CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH`
- [ ] `CLOUDFLARE_SAAS_CERTIFICATE_AUTHORITY`
- [ ] `CLOUDFLARE_SAAS_CNAME_TARGET`
- [ ] `CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER`
- [ ] `CLOUDFLARE_SAAS_ENABLED`
- [ ] `CLOUDFLARE_SAAS_VALIDATION_METHOD`
- [ ] `CLOUDFLARE_ZONE_ID`
- [ ] `CLOUDFLARE_ZONE_NAME`

## 4) Add wrapper/runtime Cloudflare vars used by deploy scripts
These are used by the app-shell deploy flow (`apps/app-shell-app/platform-ops/scripts/deploy/*`) and should exist in the environment used for deployment.

- [ ] `CLOUDFLARE_ACCOUNT_ID`
- [ ] `CLOUDFLARE_TUNNEL_TOKEN`
- [ ] `CLOUDFLARE_TUNNEL_URL`
- [ ] `CLOUDFLARE_TUNNEL_HOSTNAMES`
- [ ] `CLOUDFLARE_TUNNEL_HOSTNAME`
- [ ] `CLOUDFLARE_TUNNEL_ID`
- [ ] `CLOUDFLARE_TUNNEL_NAME`
- [ ] `CLOUDFLARE_TUNNEL_NO_AUTOUPDATE`
- [ ] `CLOUDFLARE_TUNNEL_PROVISION_DNS`
- [ ] `CLOUDFLARE_TUNNEL_ORIGIN_WAIT_SECONDS`
- [ ] `CLOUDFLARE_FRONTEND_START_COMMAND`
- [ ] `CLOUDFLARE_ORIGIN_CERT_B64`
- [ ] `CLOUDFLARE_ORIGIN_KEY_B64`

## 5) Post-patch verification
- [ ] Re-run a key coverage check: `INTEGRATION_*` and `CLOUDFLARE_*` in `.env` against `env/registry.mjs`.
- [ ] Confirm no unrecognized integration keys are introduced (or if introduced, document intent).
- [ ] Verify `deploy.local.sh`/`cloudflare-frontend.sh` startup still has required values for your chosen mode.
  - Managed mode: tunnel + SaaS vars are present.
  - Quick tunnel mode: `CLOUDFLARE_TUNNEL_TOKEN` absent is allowed only if script explicitly documents/derives alternate flow.
- [ ] Update deployment documentation/checklists after patch if values changed (especially tunnel host map and zone values).
