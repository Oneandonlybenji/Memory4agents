# dev.leadcaravan.com Dev Mode Server Completion Strategy

Last updated: 2026-06-27
Status: active implementation strategy - repo implementation complete; Cloudflare/dev-runtime proof blocked
Owner lane: platform dev runtime, App Shell edge routing, backend auth/origin policy
Source report: `.agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-report-2026-06-27.md`
Execution checklist: `.agents/knowledge-base/Scrolls/checklists/dev-leadcaravan-dev-mode-server-checklist-2026-06-27.md`

## Goal

Make `https://dev.leadcaravan.com` expose the local managed dev stack when an operator runs `bun run dev`, without joining the production Lead Caravan tunnel and without changing production host behavior.

The completion bar is:

- `bun run dev` still starts the existing managed `legacy-full` dev stack.
- A guarded dev-domain mode can also start a separate `dev.leadcaravan.com` Cloudflare tunnel.
- `https://dev.leadcaravan.com/login`, `https://dev.leadcaravan.com/backend/session/check`, and at least one routed app such as `/crm` prove through the public dev hostname.
- `leadcaravan.com` and `www.leadcaravan.com` remain on the existing production tunnel/config path.
- Source, test, local runtime, and public-host proof are recorded separately in the checklist.

## Key Decision

Use a separate Cloudflare named tunnel for `dev.leadcaravan.com`.

Do not reuse production tunnel `008f829b-7d67-4192-a904-9bb30328bfb7`. A local cloudflared connector attached to that tunnel can receive production-host traffic for a developer checkout. The dev-domain tunnel must have its own tunnel ID, credentials, DNS record, compose service, metrics port, and root scripts.

## Current State From The Report

- Root `bun run dev` maps to `scripts/dev/run-root-dev.mjs --profile legacy-full --skip-build`.
- The current dry-run plan starts backend dependencies, then the managed `legacy-full` dev stack.
- App Shell is the public local dev entrypoint on port `3000`.
- App Shell dev mode runs Next behind a local proxy with internal Next on port `4000`.
- The tunnel should target the App Shell dev proxy, not individual subapp ports.
- Existing production Cloudflare config is generated at `launch/cloudflared/wa-aas.yml`.
- Backend CORS/CSRF defaults do not explicitly include `https://dev.leadcaravan.com`.
- The current shell can validate the existing tunnel config, but Cloudflare write env is not ready here.
- Current implementation update: Cloudflare tunnel `dev-leadcaravan` now exists with UUID `11c3cee9-6c85-48ca-b8e1-c4673ba8c502`, and the credential is stored outside source control at `/home/benjamin/.cloudflared/dev-leadcaravan.json`.
- Current blocker update: correct `dev.leadcaravan.com` DNS is still absent. The default local origin cert wrote `dev.leadcaravan.com.yoursolarinfo.com`, and the Lead Caravan cert path failed with `unauthorized`; cleanup and the correct `leadcaravan.com` CNAME need Cloudflare dashboard/API access.

## Implementation Strategy

### Phase 0 - Runtime Ownership And Exposure Policy

Decide whether `dev.leadcaravan.com` is for one developer machine or a shared always-on dev host. The report recommendation fits the single-machine model: the tunnel starts only when the local operator opts in while running `bun run dev`.

Require Cloudflare Access or an equivalent restriction before public proof. A public dev hostname exposes a non-production runtime with dev defaults; access control should be treated as part of the launch, not a follow-up.

### Phase 1 - Dev Tunnel And DNS

Create a new Cloudflare named tunnel for `dev.leadcaravan.com` and record the tunnel UUID outside committed source. This is now:

```text
name: dev-leadcaravan
uuid: 11c3cee9-6c85-48ca-b8e1-c4673ba8c502
credentials: /home/benjamin/.cloudflared/dev-leadcaravan.json
```

Add the DNS record once in the `leadcaravan.com` Cloudflare zone:

```text
name: dev.leadcaravan.com
type: CNAME
content: 11c3cee9-6c85-48ca-b8e1-c4673ba8c502.cfargotunnel.com
proxied: true
```

Keep this separate from production customer DNS variables unless the repo later defines a dedicated dev-host variable. Also remove the accidental `dev.leadcaravan.com.yoursolarinfo.com` CNAME before closeout.

### Phase 2 - Repo Edge Configuration

Add a dev-only tunnel config at `launch/cloudflared/dev-leadcaravan.yml` with only:

- ingress for `dev.leadcaravan.com` to the App Shell dev proxy
- `http_status:404` fallback

When cloudflared runs in Docker, use `http://host.docker.internal:3000` plus `extra_hosts: ["host.docker.internal:host-gateway"]`. Use `http://127.0.0.1:3000` only if cloudflared is launched directly on the host.

Add a separate compose profile such as `edge-dev` and a single service such as `cloudflared-dev-leadcaravan`. Do not add this service to the existing broad `edge` profile.

### Phase 3 - Root Launcher Integration

Add narrow root scripts:

```json
"dev:domain:up": "bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode required",
"dev:domain:up:auto": "bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode auto",
"dev:domain:ps": "bun --no-install scripts/dev/dev-domain-tunnel.mjs ps",
"dev:domain:logs": "bun --no-install scripts/dev/dev-domain-tunnel.mjs logs",
"dev:domain:down": "bun --no-install scripts/dev/dev-domain-tunnel.mjs down"
```

The helper keeps all Docker Compose calls scoped to the `edge-dev` profile and `cloudflared-dev-leadcaravan` service. `up --mode auto` exits successfully with a warning when the dev tunnel ID or credential file is missing; `up --mode required` fails before Docker startup in that case.

Wire `scripts/dev/run-root-dev.mjs` with a guarded option, not default-on behavior at first:

- CLI: `--dev-domain`
- Env: `WA_AAS_DEV_DOMAIN=dev.leadcaravan.com`
- Mode env: `WA_AAS_DEV_DOMAIN_TUNNEL=off|auto|required`

Initial behavior should be:

- `off`: current `bun run dev` behavior is unchanged.
- `auto`: start the dev tunnel when credentials exist; warn and continue when they do not.
- `required`: fail early when credentials are missing or the dev tunnel cannot start.

The implemented launcher injects `WA_AAS_DEV_DOMAIN`, `PUBLIC_APP_DEV_ORIGIN`, `SESSION_COOKIE_SECURE`, `AUTH_SESSION_COOKIE_SECURE`, and `AUTH_COOKIE_SECURE` into the dev-domain phase and managed stack.

After DNS, credentials, Access, auth, and public-host proof are stable, the operator can set `WA_AAS_DEV_DOMAIN_TUNNEL=auto` in their machine env if they want plain `bun run dev` to bring up the public dev hostname.

### Phase 4 - App Shell And Backend Origin Policy

Keep `PUBLIC_APP_ORIGIN` pointed at the canonical public app origin. Do not repurpose it for `https://dev.leadcaravan.com`.

Add a dedicated dev-origin setting, for example:

```text
PUBLIC_APP_DEV_ORIGIN=https://dev.leadcaravan.com
```

Then include that origin in:

- backend CORS allowed origins
- backend CSRF allowed origins
- App Shell/backend auth proxy cookie policy for secure HTTPS host-only cookies

The public dev host should use secure cookies even when the backend is running in local dev mode behind the HTTPS tunnel.

### Phase 5 - Tests

Add focused tests before live proof:

- App Shell host routing keeps `dev.leadcaravan.com` on platform routing, not customer custom-hostname routing.
- Cloudflare dev config contains only `dev.leadcaravan.com` plus the 404 fallback.
- Production `launch/cloudflared/wa-aas.yml` does not acquire `dev.leadcaravan.com`.
- Root launcher dry-run output is unchanged when disabled and includes the dev-domain phase when enabled.
- Backend CORS and CSRF config include `https://dev.leadcaravan.com`.

### Phase 6 - Verification And Rollout

Verify in this order:

1. Source/config proof.
2. Focused tests.
3. Local runtime proof against `http://127.0.0.1:3000`.
4. Dev tunnel container proof.
5. Public-host curl proof.
6. Browser proof for login, invalid credentials, authenticated shell, and one routed app.

Keep rollout opt-in until all proof lanes pass. Rollback is `bun run dev:domain:down`, remove or disable the dev tunnel DNS record, and return `WA_AAS_DEV_DOMAIN_TUNNEL=off`.

## Proof Matrix

| Proof lane | Required evidence | Completion condition |
| --- | --- | --- |
| Source/config | Diff for `package.json`, `scripts/dev/run-root-dev.mjs`, `launch/compose.yaml`, `launch/cloudflared/dev-leadcaravan.yml`, and origin config | Dev tunnel is isolated from production tunnel and launcher is guarded |
| Tests | Focused route/config/launcher/backend tests | Disabled mode unchanged; enabled mode adds only dev-domain behavior |
| Local runtime | `bun run dev` and local curl/browser checks on port `3000` | App Shell and backend routes work before public tunnel proof |
| Tunnel runtime | `dev:domain:ps`, logs, and metrics/health proof | Dev cloudflared connector is running and points at the local App Shell dev proxy |
| Public host | `curl --include https://dev.leadcaravan.com/login` and `/backend/session/check` | Public host reaches the dev stack, not Cloudflare or origin errors |
| Browser/auth | Login page, invalid credential behavior, authenticated shell, and `/crm` route | Auth, cookies, App Shell proxying, and routed app behavior work through the public dev host |
| Production safety | `cf:tunnel:check`, config inspection, and curl spot-check of production host | Production tunnel/config does not include dev host and production host still routes normally |

## Stop Rules

- Stop if the only available tunnel credentials are for the production tunnel.
- Stop if `dev.leadcaravan.com` would be added to the production `wa-aas.yml` tunnel without an explicit decision.
- Stop if Cloudflare Access or equivalent public-dev restriction is not decided before public proof.
- Stop if enabled launcher mode changes default `bun run dev` behavior before the opt-in mode is proven.
- Do not mark public-host rows complete from source-only or local-only proof.

## Recommended Branch

Use one checklist branch for the implementation:

```text
checklist/dev-runtime/dev-leadcaravan-dev-mode-server
```

Keep any one-time Cloudflare dashboard or DNS actions recorded as checklist evidence. Do not commit tunnel credentials.
