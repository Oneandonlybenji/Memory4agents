# dev.leadcaravan.com Dev Mode Server Report - 2026-06-27

## Scope

Research how this checkout can expose the local dev stack at `https://dev.leadcaravan.com` when an operator runs `bun run dev`.

Checkout:

`/mnt/wsl/docker-desktop-bind-mounts/Ubuntu/f6d57a3b8d30150c8808f5efb0ec4a73b5651053a10b1d4876a25d0eb6441b6a`

## Recommendation

Create a separate Cloudflare named tunnel for `dev.leadcaravan.com` and wire `bun run dev` to start only that dev tunnel when a guarded dev-domain option is enabled.

Do not reuse the production `008f829b-7d67-4192-a904-9bb30328bfb7` tunnel for local dev. A cloudflared connector joins the tunnel by tunnel ID; if a developer machine starts a connector for the production tunnel, Cloudflare can send production-host traffic to the developer's local checkout. That is the main safety risk.

The desired target is already present: root `bun run dev` starts the managed dev stack, and App Shell dev mode serves the public shell on port `3000`. The new work is edge exposure, auth/origin allowlisting, and launcher integration.

## Current Repo Findings

### Root dev flow

- `package.json` maps `bun run dev`, `dev:all`, and `dev:legacy-full` to `scripts/dev/run-root-dev.mjs --profile legacy-full --skip-build`.
- `dev:backend:deps` starts the platform Docker dependencies with `docker compose -f launch/compose.yaml --profile platform up -d`.
- A dry run of `bun run dev -- --dry-run --plain` currently resolves to:
  - start backend dependencies: `bun --no-install run dev:backend:deps`
  - start managed dev stack: `bun --no-install scripts/dev/run-dev-stack.mjs --profile legacy-full --skip-build --coordinated --plain`

### Managed dev stack shape

- `legacy-full` includes App Shell, routed subapps, backend, and model-management.
- App Shell is the public entry surface at `PORTS.shell = 3000`.
- The App Shell dev command is `apps/app-shell-app/src/app/dev.mjs`.
- That wrapper runs Next dev behind a local HTTP proxy:
  - public proxy port: `APP_SHELL_PORT` / `3000`
  - internal Next dev port: `APP_SHELL_INTERNAL_NEXT_PORT` / `4000`
  - default bind host: `0.0.0.0`
  - subapp HMR is proxied through the same public shell entrypoint.

This is the right runtime target for `dev.leadcaravan.com`: the tunnel should point to the App Shell dev proxy, not directly to subapp ports.

### Existing Cloudflare tunnel lane

- `launch/cloudflared/wa-aas.yml` is generated and currently maps:
  - `leadcaravan.com` -> `http://app-shell:3000`
  - `www.leadcaravan.com` -> `http://app-shell:3000`
  - `wa-aas.com` / `www.wa-aas.com` -> `http://app-shell:3000`
  - static site domains to nginx origins.
- The generator in `apps/app-shell-app/src/lib/cloudflare.ts` builds the local file-config ingress from `PUBLIC_APP_HOST` plus tenant/static domains.
- `bun run cf:tunnel:check` passed in this checkout.
- `bun run cf:tunnel:plan` reported Cloudflare env is not ready for remote writes in this shell. That is expected for local placeholder env and means no live Cloudflare mutation was performed during this research pass.

### Host routing and auth

- App Shell middleware treats `leadcaravan.com`, `www.leadcaravan.com`, `wa-aas.com`, `www.wa-aas.com`, configured platform hosts, and subdomains of `leadcaravan.com` as platform hosts, not customer custom-hostname pages. That means `dev.leadcaravan.com` should stay on App Shell routing rather than the custom-domain landing renderer.
- App Shell same-origin browser mutation validation includes the request origin, so same-origin requests from `https://dev.leadcaravan.com` are not the primary blocker.
- Backend CORS and CSRF defaults currently allow production Lead Caravan origins plus localhost dev origins. They do not explicitly list `https://dev.leadcaravan.com`.
- Backend dev mode sets `SESSION_COOKIE_SECURE=false` unless overridden, but an HTTPS public dev hostname should use secure host-only cookies. The App Shell auth proxy can normalize copied backend cookies as secure when `AUTH_SESSION_COOKIE_SECURE=true` / `AUTH_COOKIE_SECURE=true` or `NODE_ENV=production`.

## Proposed Implementation

### 1. Add a dev-only Cloudflare tunnel config

Add a new file, separate from `launch/cloudflared/wa-aas.yml`:

`launch/cloudflared/dev-leadcaravan.yml`

Proposed content shape:

```yaml
tunnel: <dev-leadcaravan-tunnel-id>
credentials-file: /etc/cloudflared/credentials.json

ingress:
  - hostname: dev.leadcaravan.com
    service: http://host.docker.internal:3000
    originRequest:
      httpHostHeader: dev.leadcaravan.com
  - service: http_status:404
```

Use `http://host.docker.internal:3000` when cloudflared runs in Docker, because `bun run dev` starts the App Shell dev server on the host. Use `http://127.0.0.1:3000` only if cloudflared is launched as a host process.

### 2. Add a dev-only compose service

Add a new profile such as `edge-dev`, not the existing `edge` profile:

- `cloudflared-dev-leadcaravan`
- optional second connector only if this dev host needs HA
- credentials env: `DEV_LEADCARAVAN_CLOUDFLARED_CREDENTIALS_FILE`
- metrics port: separate from production connectors, for example `20100:2000`
- `extra_hosts: ["host.docker.internal:host-gateway"]`

This keeps `dev.leadcaravan.com` independent from the production and legacy Lead Caravan tunnel IDs.

### 3. Add root scripts

Add narrow scripts:

```json
"dev:domain:up": "docker compose -f launch/compose.yaml --profile edge-dev up -d cloudflared-dev-leadcaravan",
"dev:domain:ps": "docker compose -f launch/compose.yaml ps cloudflared-dev-leadcaravan",
"dev:domain:logs": "docker compose -f launch/compose.yaml logs --tail=120 -f cloudflared-dev-leadcaravan",
"dev:domain:down": "docker compose -f launch/compose.yaml stop cloudflared-dev-leadcaravan"
```

Avoid broad `edge` profile startup from root dev, because that profile includes production/legacy tunnel connectors.

### 4. Wire the root dev launcher

Add a guarded launcher option to `scripts/dev/run-root-dev.mjs`:

- `--dev-domain`
- or env `WA_AAS_DEV_DOMAIN=dev.leadcaravan.com`
- or env `WA_AAS_DEV_DOMAIN_TUNNEL=auto|required|off`

Recommended behavior:

- default: `off` until the tunnel and access controls are proven
- `auto`: start the dev tunnel when credentials exist, warn and continue when they do not
- `required`: fail if the dev tunnel cannot start

When enabled, `buildRootStartupPlan()` should add a phase:

`start dev public tunnel: bun --no-install run dev:domain:up`

Run it after backend dependencies and before the managed stack. It is fine if the connector starts before App Shell is healthy; Cloudflare will return origin errors until port `3000` comes up, and the dev stack readiness check remains the local proof gate.

After proof, if the desired operator experience is truly "plain `bun run dev` starts it", flip the default by setting `WA_AAS_DEV_DOMAIN_TUNNEL=auto` in the developer machine's env, not by hardcoding public tunnel startup for every checkout.

### 5. Add DNS once

Create a Cloudflare DNS record:

- name: `dev.leadcaravan.com`
- type: `CNAME`
- content: `<dev-leadcaravan-tunnel-id>.cfargotunnel.com`
- proxied: `true`

This can be done through Terraform, Cloudflare dashboard, or a gated script. Keep it separate from `customer_dns_records` if that variable is intended for production tunnel hostnames.

### 6. Add backend origin allowlisting

Add explicit dev-origin config, rather than overloading `PUBLIC_APP_ORIGIN`:

- `PUBLIC_APP_DEV_ORIGIN=https://dev.leadcaravan.com`
- include it in backend CORS allowed origins.
- include it in backend `auth.csrf.allowed-origins`.

Do not change `PUBLIC_APP_ORIGIN` to `https://dev.leadcaravan.com`; that can affect public app host assumptions and email/reset-link generation.

### 7. Add tests

Recommended tests:

- App Shell proxy:
  - `isCustomHostnameRequest(new NextRequest("https://dev.leadcaravan.com/"))` is `false`.
  - auth handoff and `/crm` routes on `dev.leadcaravan.com` follow platform routing.
- Cloudflare config:
  - dev config contains only `dev.leadcaravan.com` and 404 fallback.
  - production `wa-aas.yml` does not acquire `dev.leadcaravan.com` accidentally unless intentionally decided.
- Root launcher:
  - `bun run dev -- --dry-run --plain` includes the dev-domain phase when enabled.
  - disabled mode keeps current two-phase output unchanged.
- Backend config:
  - `https://dev.leadcaravan.com` appears in CORS and CSRF allowed-origin config.

## Verification Plan

After implementation:

1. `bun run dev -- --dry-run --plain`
   - Should show the dev-domain startup phase when enabled.
2. `bun run cf:tunnel:check`
   - Should remain green for production tunnel config.
3. A new dev tunnel check command should verify `launch/cloudflared/dev-leadcaravan.yml`.
4. `bun run dev`
   - Wait for local readiness.
5. `curl --include https://dev.leadcaravan.com/login`
   - Expected: App Shell login page response.
6. `curl --include https://dev.leadcaravan.com/backend/session/check`
   - Expected: backend-backed response through App Shell, typically `401` when unauthenticated, not tunnel/origin failure.
7. Browser check:
   - `https://dev.leadcaravan.com/login`
   - invalid credential submit returns the same error shape as `leadcaravan.com/login`.
   - authenticated `/launchpad` and `/crm` route through the dev stack.

## Open Decisions

1. Should `dev.leadcaravan.com` point to a single developer machine or to a shared always-on dev host?
   - Single machine: separate named tunnel started by `bun run dev`.
   - Shared host: CI/deploy path for a development branch is cleaner than binding public DNS to a laptop checkout.
2. Should public dev access be protected by Cloudflare Access?
   - Recommended. A public dev tunnel exposes a non-production runtime with dev auth defaults unless guarded.
3. Should `bun run dev` always start the dev tunnel?
   - Recommended initial default: opt-in via env.
   - Flip to default-on only after credentials, DNS, Access, and auth-origin proof are stable.

## Evidence Collected

Commands run:

- `bun run dev -- --dry-run --plain`
  - Passed. Current plan has backend dependency startup plus managed `legacy-full` stack startup.
- `bun run cf:tunnel:plan`
  - Passed. Remote Cloudflare env is not ready in this shell; local file-config ingress maps production hostnames to App Shell/static origins.
- `bun run cf:tunnel:check`
  - Passed. Current production tunnel config has no drift.
- `git check-ignore -v .agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-report-2026-06-27.md`
  - Exited non-zero with no match, so this report path is not ignored.

Source files inspected:

- `package.json`
- `scripts/dev/run-root-dev.mjs`
- `scripts/dev/run-dev-stack.mjs`
- `scripts/dev/dev-stack-config.mjs`
- `apps/app-shell-app/src/app/dev.mjs`
- `apps/app-shell-app/src/app/proxy.ts`
- `apps/app-shell-app/src/app/proxy.test.ts`
- `apps/app-shell-app/src/lib/cloudflare.ts`
- `apps/app-shell-app/scripts/check-cloudflare-domain-strategy.ts`
- `launch/cloudflared/wa-aas.yml`
- `launch/cloudflared/leadcaravan-legacy.yml`
- `launch/cloudflared/README.md`
- `launch/compose.yaml`
- `launch/env/infra/terraform/cloudflare-dns.tf`
- `launch/env/infra/terraform/cloudflare-tunnel.tf`
- `launch/env/infra/terraform/terraform.tfvars.example`
- `services/chat/chat-gateway/src/main/resources/application.yml`
- `services/chat/chat-gateway/src/main/resources/application-dev.yml`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionFilter.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/http/csrf/CsrfProtectionConfiguration.kt`
- `services/App-Shell/app-shell/src/main/kotlin/chat/gateway/auth/session/SessionCookieService.kt`
