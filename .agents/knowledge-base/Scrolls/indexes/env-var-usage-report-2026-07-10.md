# Env Var Usage — Report & Inventory (2026-07-10)

How environment variables are declared, loaded, gated, and deployed across the WA-AAS monorepo. Source-of-truth is `env/registry.mjs`; this report maps the whole system so you don't have to crawl it.

## 1. The one-folder model

- **`env/`** is the single repo environment layer. Everything env-related routes through it.
- **`env/.env`** — symlink → `../../.env` (repo-root `.env`, ~12.8 KB). This is the **only** normal local runtime file. It is **gitignored and therefore never seen by the secret scanner** (scanner only reads tracked files). Holds local routing/backend values + fake provider placeholders only.
- **`env/registry.mjs`** (~59 KB) — **source of truth**: tiers, targets, key definitions, owners, deployment stores, tier/integration examples.
- **`env/deployment-secret-manifest.json`** (~713 KB) — generated machine-readable manifest by tier+target. Lists required/optional names, owners, stores. **Never contains values.**
- **`env/README.md`** — the human contract (rules, runtime mapping, validation).
- `env/secrets/`, `env/infra/`, `env/releases/` — subfolders for secret-store and release wiring.

`.gitignore` blocks `.env`, `.env.*` (except `*.example`/`*.template`/`*.sample`), and `env/**/*.env` / `env/**/*.env.*`.

## 2. Registry structure (`env/registry.mjs`)

Exports consumed by the tooling:

| Export | Purpose |
| --- | --- |
| `ENV_TIERS` | `local`, `dev`, `preview`, `staging`, `production` |
| `TIER_ENV_EXAMPLES` | per-tier example values (replaced old tier subfolders) |
| `TEAM_PROFILE_INTEGRATION_EXAMPLES` | fake Team/Profile integration placeholders |
| `ENV_KEY_DEFINITIONS` | 18 owner-tagged key definitions (owners: `env`, `integrations`, `platform-ui`, `platform-backend`, `platform-ops`, `tools`) + required/optional-by-tier metadata |
| `ENV_TARGET_DEFINITIONS` | per-process env scoping (see §3) |
| `DEPLOYMENT_STORE_RULES` | where each class of secret actually lives (see §4) |

Key groupings inside the file: `publicFrontendKeys`, `frontendServerRuntimeKeys`, `backendRuntimeKeys`, `backendConfigurationKeys`, `scriptRuntimeKeys`, `integrationKeys`, and the production-required sets (`productionRequiredIntegrationKeys`, `productionRequiredFinanceKeys` = `FINANCE_INGESTION_TOKEN`).

**Deprecated keys** (`deprecatedEnvKeyMetadata`): `TWILIO_ACCOUNT_SID` → `INTEGRATION_TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` → `INTEGRATION_TWILIO_AUTH_TOKEN`. Bare `TWILIO_*` is legacy/local-only; `INTEGRATION_TWILIO_*` is canonical.

## 3. Targets — per-process env scoping (`ENV_TARGET_DEFINITIONS`)

Each target declares `requiredKeys`, `allowedFileKeys`, `forbiddenPatterns`, and a tiered `files` search list (`env/{tier}/.env`, then app/service-local `.env.{tier}.local` / `.env.local`).

| Target | Role | Notable required keys |
| --- | --- | --- |
| `app-shell` | shell frontend/runtime | `NEXT_PUBLIC_API_BASE_URL`, `INTERNAL_API_BASE_URL` |
| `chat-app` | chat frontend/facade | `NEXT_PUBLIC_API_BASE_URL`, `INTERNAL_API_BASE_URL` |
| `crm-app` | CRM frontend | `NEXT_PUBLIC_BACKEND_ORIGIN`, `NEXT_PUBLIC_API_BASE_URL`, `WA_AAS_BACKEND_PROXY_MODE`, two `WA_AAS_ALLOW_LOCAL_*_WITHOUT_SESSION` bypass flags |
| `frontend` | shared FE stack | `NEXT_PUBLIC_API_BASE_URL` |
| `backend` | backend/API runtime | `APP_ENV`, `DATABASE_URL`, `REDIS_URL`, `INTERNAL_API_BASE_URL`, `WA_AAS_BACKEND_PROXY_MODE` |
| `chat-gateway` | Micronaut runtime | `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `REDIS_URL`, `MICRONAUT_ENVIRONMENTS` |
| `service-run` | provider workers | `INTEGRATION_TWILIO_*` (SID, token, from-number, webhooks…) |
| `crm-data-pipeline` | manual CRM imports | may read legacy `TWILIO_ACCOUNT_SID`/`TWILIO_AUTH_TOKEN` |
| `finance-scripts` | finance operator scripts | tier values + app/service overrides, no FE access |
| `deploy-production` | production deploy | deploy/secret material |

**Frontend targets strip backend-only and provider-secret names** from the child process env (`forbiddenPatterns` = `frontendForbiddenPatterns`). Backend-only families never allowed in frontend: provider secrets, `TELEPHONY_*` (SIP edge tokens: `TELEPHONY_EDGE_SHARED_TOKEN`, `*_HEALTH_PROBE`), and any Twilio secret in a `NEXT_PUBLIC_*` name.

## 4. Deployment stores (`DEPLOYMENT_STORE_RULES`)

Where non-local values come from (never committed):

1. Ignored local env file(s) — local operator
2. `GitHub Environment: {tier}` — platform-ops
3. Linode/VPS systemd env `/etc/wa-aas/frontend.env` — platform-ui
4. Linode/VPS systemd env `/etc/wa-aas/backend.env` — platform-backend
5. Cloudflare account/dashboard — platform-networking
6. Linode account / deploy SSH material / approved operator vault
7. Provider dashboard / API console

## 5. Tooling (defined in `launch/package.json`, impl in `scripts/environment/`)

| Script | Implementation | What it does |
| --- | --- | --- |
| `bun run env:run --tier <t> --target <x> -- <cmd>` | `run-with-env.mjs` | runs a command with tier+target-scoped env; strips forbidden names |
| `bun run env:check` | `check-env-contract.mjs` (+`.test.mjs`) | validates `.env` against registry (see §6) |
| `bun run env:doctor --profile <frontend\|backend\|finance-scripts>` | `env-doctor.mjs` | redacted readiness check (presence, forbidden names, DB/cache) |
| `bun run env:generate` / `env:generate:check` | `generate-env-contracts.mjs` | (re)builds `deployment-secret-manifest.json` from the registry |
| `bun run env:probe --tier <t> --target <x>` | `probe-env-presence.mjs` | prints names + presence only, never values |
| — | `env-runtime.mjs` | shared `TARGETS` loader used by the above |

**CI wiring** — `.github/workflows/ci.yml` runs `bun run repo:run env:generate:check` and `bun run repo:run env:check` in **two** jobs (lines ~80/86 and ~279/285). Contract drift and missing keys fail CI.

## 6. What `env:check` enforces

`.env` presence + local tier keys · fake integration placeholders present · required keys present · static `process.env.*` and YAML/property placeholders use **registered** names · valid URL fields · `APP_ENV=local` · local-only bypass flags disabled in non-local tiers · no real-looking Twilio SIDs/tokens in local files · frontend loading doesn't pass provider secrets · FE build wrappers fail on forbidden inherited names · CRM service-run fails visibly when live Twilio creds missing · generated manifest matches registry.

## 7. Consumption scale

- **358** files reference `process.env.*` (excl. node_modules).
- **124** files reference `NEXT_PUBLIC_*`.
- Naming families: `NEXT_PUBLIC_*` (browser-exposed) · `INTERNAL_API_BASE_URL` · `WA_AAS_*` (runtime flags/bypass) · `INTEGRATION_*` (canonical provider creds) · `TELEPHONY_*` (backend-only SIP) · `FINANCE_INGESTION_TOKEN`.

## 8. Guardrails (`.agents/knowledge-base/guardrails/SECURITY-AND-SECRETS.md`)

| Flag | Control | Live? |
| --- | --- | --- |
| 🟢 | Secret regex scan — `security:secrets` → `check-secret-hygiene.mjs` (AWS/Google/OpenAI/GitHub/Slack/PEM + JWT/Stripe/Twilio) | CI (`ci.yml`, `security.yml`) |
| 🟢 | Gitleaks full-history (`gitleaks-action` SHA-pinned) | CI (`security.yml`) |
| 🟢 | Encrypted Secrets Guard — `secrets-guard.yml` checks `*.enc.env` for SOPS markers / plaintext leaks | required merge check |
| 🟢 | Pre-commit staged secret hygiene (`.githooks/pre-commit`, `core.hooksPath=.githooks`) | local |
| 🟡 | **SOPS not operationalized** — `.sops.yaml` uses placeholder age recipients; decrypt/deploy path unproven with real secrets | manual |

**Blind spot:** the untracked root `.env` is never scanned (scanner reads tracked files only).

## 9. Observed drift / in-flight (as of this report)

- **`launch/env/secrets/production.enc.env`** appeared **untracked** in the working tree — first real encrypted-secrets file; must be SOPS-encrypted before commit (`secrets-guard.yml` gate). See checklist.
- Several per-service `.env.example` files are **deleted** in the working tree (`services/chat/communication-matrix`, `services/chat/llm-plugin`, `services/finance/personal-db`, `services/chat/chatgpt-sync-pipeline/fixtures/sample-auth.env`) — consistent with the "no app/service-local runtime env files; centralize in registry" rule.
- README says `env/.env` is the *only* local file, but `ENV_TARGET_DEFINITIONS.files` still lists `env/{tier}/.env` and `apps/*/.env.{tier}.local` / `services/*/.env.local` fallbacks — layered lookup is still wired even though tier subfolders were removed.

## Related
- Strategy: `../strategies/env-var-usage-strategy-2026-07-10.md`
- Checklist: `../checklists/env-var-usage-checklist-2026-07-10.md`
- Contract: `env/README.md` · Registry: `env/registry.mjs`
