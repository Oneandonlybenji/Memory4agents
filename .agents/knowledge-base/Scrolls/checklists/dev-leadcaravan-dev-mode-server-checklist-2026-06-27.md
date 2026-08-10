# dev.leadcaravan.com Dev Mode Server Checklist - 2026-06-27

> Status: **PARTIAL - REPO IMPLEMENTATION COMPLETE; CLOUDFLARE DEV TUNNEL AND LOCAL RUNTIME BLOCKED** | Owner: platform-dev-runtime / App Shell edge / backend auth-origin policy
>
> Source report: `.agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-report-2026-06-27.md`
>
> Strategy: `.agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-strategy-2026-06-27.md`
>
> Git lane:
> Checklist: `.agents/knowledge-base/Scrolls/checklists/dev-leadcaravan-dev-mode-server-checklist-2026-06-27.md`
> Branch: `checklist/dev-runtime/dev-leadcaravan-dev-mode-server`
> Base: `origin/main@pending`
> Worktree: current checkout
> PR: `pending`
> Merge status: `open`

Legend: `Open` means not started, `Partial` means started but not fully proven, `Blocked` means waiting on a named dependency, and `Complete` means the row has evidence attached.

## Current Evidence Summary

- Complete repo implementation: added dev-only tunnel config, `edge-dev` compose service, root `dev:domain:*` scripts, guarded root launcher mode, backend CORS/CSRF dev-origin config, App Shell platform-host config, operator docs, env registry entries, and focused tests.
- PASS: `bun test scripts/dev/run-root-dev.test.ts scripts/dev/dev-domain-tunnel.test.ts scripts/dev/dev-leadcaravan-backend-config.test.ts launch/cloudflared/dev-leadcaravan.test.ts apps/app-shell-app/src/app/proxy.test.ts apps/app-shell-app/src/app/api/auth/_lib/authProxy.test.ts` - 115 pass, 0 fail, 601 expect calls.
- PASS: `bun run dev -- --dry-run --plain` - default mode remains two phases: backend dependencies, then managed `legacy-full` stack.
- PASS: `env WA_AAS_DEV_DOMAIN_TUNNEL=auto bun run dev -- --dry-run --plain` - enabled mode adds the dev public tunnel phase and injects `PUBLIC_APP_DEV_ORIGIN`, `SESSION_COOKIE_SECURE`, `AUTH_SESSION_COOKIE_SECURE`, and `AUTH_COOKIE_SECURE`.
- PASS: focused helper test proves `auto` skips startup when the default credential file is missing in an isolated home directory.
- PASS: `bun run cf:tunnel:check` - existing production tunnel config remains green.
- PASS: `docker compose -f launch/compose.yaml --profile edge-dev config --services` - renders only `cloudflared-dev-leadcaravan`.
- PASS: Cloudflare named tunnel `dev-leadcaravan` created with UUID `11c3cee9-6c85-48ca-b8e1-c4673ba8c502`; credential written outside source control and linked at `/home/benjamin/.cloudflared/dev-leadcaravan.json`.
- PASS: `bun run dev:domain:up` now starts `wa-aas-cloudflared-dev-leadcaravan` without extra env, `bun run dev:domain:ps` shows it healthy, and `curl http://127.0.0.1:20100/ready` returns HTTP 200 with four ready connections; connector was stopped afterward with `bun run dev:domain:down`.
- BLOCKED: correct DNS route for `dev.leadcaravan.com` is not present; `curl https://dev.leadcaravan.com/login` fails DNS resolution. Attempting `cloudflared tunnel route dns dev-leadcaravan dev.leadcaravan.com` with the default cert created the wrong `dev.leadcaravan.com.yoursolarinfo.com` CNAME, and retrying with `cert.leadcaravan.pem` failed `unauthorized`.
- BLOCKED: exact local `bun run dev -- --plain` failed before App Shell startup because Docker could not expose `127.0.0.1:5435` for `cold-postgres`; `ss` showed `pasta.avx2` already listening on `127.0.0.1:5435`. Removing the non-running `wa-aas-cold-postgres` container did not release that Docker Desktop port-forward.
- BLOCKED: `env COLD_DATA_PORT=15435 bun run dev -- --plain` bypassed the `5435` blocker and started `cold-postgres`, but the root readiness gate failed after 32m 22s with only 3/15 services healthy; `project-management-app` and `tech-app` threw `ENOMEM` scandir errors, App Shell `/backend/session/check` timed out, and backend port `8080` was unavailable.
- BLOCKED: `bun run dev:doctor` also reports pre-existing `Whop SDK install: missing`.

## Changed Files

- `package.json`
- `.agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-report-2026-06-27.md`
- `.agents/knowledge-base/Scrolls/strategies/dev-leadcaravan-dev-mode-server-strategy-2026-06-27.md`
- `.agents/knowledge-base/Scrolls/checklists/dev-leadcaravan-dev-mode-server-checklist-2026-06-27.md`
- `scripts/dev/run-root-dev.mjs`
- `scripts/dev/run-root-dev.test.ts`
- `scripts/dev/dev-domain-tunnel.mjs`
- `scripts/dev/dev-domain-tunnel.test.ts`
- `scripts/dev/dev-leadcaravan-backend-config.test.ts`
- `launch/compose.yaml`
- `launch/cloudflared/dev-leadcaravan.yml`
- `launch/cloudflared/dev-leadcaravan.test.ts`
- `launch/cloudflared/README.md`
- `launch/env/registry.mjs`
- `services/chat/chat-gateway/src/main/resources/application.yml`
- `apps/app-shell-app/src/app/proxy.ts`
- `apps/app-shell-app/src/app/proxy.test.ts`

## Execution Guardrails

- [x] Status: Complete - Confirm this checklist is implementing the separate dev-only tunnel model from the report, not reusing production tunnel `008f829b-7d67-4192-a904-9bb30328bfb7`.
  - Evidence: Cloudflare tunnel `dev-leadcaravan` exists with UUID `11c3cee9-6c85-48ca-b8e1-c4673ba8c502`; `launch/cloudflared/dev-leadcaravan.yml`, `launch/compose.yaml`, `dev-domain-tunnel.mjs`, and `launch/cloudflared/dev-leadcaravan.test.ts` keep it isolated from production and legacy tunnel IDs.
- [x] Status: Complete - Decide whether `dev.leadcaravan.com` is single-machine dev or shared always-on dev.
  - Evidence: implementation and docs use single-machine, opt-in local dev tunnel mode through `WA_AAS_DEV_DOMAIN_TUNNEL=auto|required`.
- [x] Status: Complete - Decide and document Cloudflare Access or equivalent restriction before any public-host browser proof.
  - Evidence: `launch/cloudflared/README.md` now requires Cloudflare Access or equivalent allowlist protection for the operator account/company identity group before any browser/public-host proof; unauthenticated public dev-host proof is explicitly disallowed.
- [x] Status: Complete - Keep `bun run dev` default behavior unchanged until opt-in dev-domain mode is proven.
  - Evidence: `bun run dev -- --dry-run --plain` stayed at the existing two-phase plan.

## Phase 0 - Cloudflare Tunnel And DNS Inputs

- [x] Status: Complete - Create or identify the new Cloudflare named tunnel for `dev.leadcaravan.com`.
  - Evidence: `cloudflared tunnel create dev-leadcaravan` created tunnel UUID `11c3cee9-6c85-48ca-b8e1-c4673ba8c502`; `cloudflared tunnel list --name dev-leadcaravan --output json` confirms it exists.
- [x] Status: Complete - Store dev tunnel credentials outside source control and define the local credentials path.
  - Evidence: credential file exists outside the repo at `/home/benjamin/.cloudflared/11c3cee9-6c85-48ca-b8e1-c4673ba8c502.json`, with `/home/benjamin/.cloudflared/dev-leadcaravan.json` symlinked to it; `launch/cloudflared/README.md` documents the path and no credential contents are committed.
- [ ] Status: Blocked - Add the Cloudflare DNS CNAME for `dev.leadcaravan.com`.
  - Blocker: correct `leadcaravan.com` zone DNS write is unavailable in this shell. The default origin cert created the wrong `dev.leadcaravan.com.yoursolarinfo.com` CNAME; `--origincert /home/benjamin/.cloudflared/cert.leadcaravan.pem` failed `unauthorized`. Required cleanup: remove the wrong-zone CNAME and add `dev.leadcaravan.com -> 11c3cee9-6c85-48ca-b8e1-c4673ba8c502.cfargotunnel.com` in the `leadcaravan.com` zone.
- [x] Status: Complete - Prove Cloudflare env limitations in this shell are separated from repo implementation work.
  - Evidence: `bun run dev:domain:up:auto` skips cleanly without credentials, while repo tests and `cf:tunnel:check` pass.

## Phase 1 - Repo Edge Configuration

- [x] Status: Complete - Add `launch/cloudflared/dev-leadcaravan.yml`.
  - Evidence: file contains only `dev.leadcaravan.com` ingress and an `http_status:404` fallback.
- [x] Status: Complete - Point Docker-based cloudflared to the host App Shell dev proxy.
  - Evidence: dev config uses `http://host.docker.internal:3000` and `httpHostHeader: dev.leadcaravan.com`.
- [x] Status: Complete - Add a separate compose service such as `cloudflared-dev-leadcaravan`.
  - Evidence: `launch/compose.yaml` adds `cloudflared-dev-leadcaravan` under `profiles: [edge-dev]`.
- [x] Status: Complete - Add `extra_hosts: ["host.docker.internal:host-gateway"]` for the dev cloudflared service.
  - Evidence: `launch/compose.yaml` includes the host-gateway mapping for `cloudflared-dev-leadcaravan`; runtime reachability remains tracked separately under Phase 6.
- [x] Status: Complete - Use a separate metrics port for the dev connector.
  - Evidence: compose maps `127.0.0.1:${DEV_LEADCARAVAN_CLOUDFLARED_METRICS_PORT:-20100}:2000`.
- [x] Status: Complete - Confirm production `launch/cloudflared/wa-aas.yml` does not acquire `dev.leadcaravan.com`.
  - Evidence: `launch/cloudflared/dev-leadcaravan.test.ts` and `bun run cf:tunnel:check`.

## Phase 2 - Root Scripts And Launcher Integration

- [x] Status: Complete - Add root script `dev:domain:up`.
  - Evidence: `package.json` maps it to `bun --no-install scripts/dev/dev-domain-tunnel.mjs up --mode required`; after committing the non-secret tunnel ID and creating the local credential symlink, `bun run dev:domain:up` starts `wa-aas-cloudflared-dev-leadcaravan` without extra env.
- [x] Status: Complete - Add root script `dev:domain:ps`.
  - Evidence: `package.json` maps it to the helper `ps` command; live run succeeded and showed no connector running.
- [x] Status: Complete - Add root script `dev:domain:logs`.
  - Evidence: `package.json` maps it to the helper `logs` command scoped to `cloudflared-dev-leadcaravan`.
- [x] Status: Complete - Add root script `dev:domain:down`.
  - Evidence: `package.json` maps it to the helper `down` command scoped to `cloudflared-dev-leadcaravan`.
- [x] Status: Complete - Add guarded root launcher support in `scripts/dev/run-root-dev.mjs`.
  - Evidence: supports `--dev-domain`, `--dev-domain-tunnel off|auto|required`, `WA_AAS_DEV_DOMAIN`, and `WA_AAS_DEV_DOMAIN_TUNNEL`.
- [x] Status: Complete - Preserve disabled-mode root dev behavior.
  - Evidence: disabled dry-run stayed at backend dependencies plus managed `legacy-full` stack.
- [x] Status: Complete - Add enabled-mode dry-run planning.
  - Evidence: enabled dry-run includes `start dev public tunnel` between backend dependencies and managed stack.
- [x] Status: Complete - Implement `auto` and `required` failure semantics.
  - Evidence: auto skips missing credentials with exit 0 in a missing-home test path; required starts when the default credential symlink exists and fails before Docker startup when credentials are missing.

## Phase 3 - App Shell And Backend Origin/Auth Policy

- [x] Status: Complete - Add a dedicated dev origin setting such as `PUBLIC_APP_DEV_ORIGIN=https://dev.leadcaravan.com`.
  - Evidence: launcher injects `PUBLIC_APP_DEV_ORIGIN` only in dev-domain mode; backend config defaults it to `https://dev.leadcaravan.com`; `PUBLIC_APP_ORIGIN` remains unchanged.
- [x] Status: Complete - Include `https://dev.leadcaravan.com` in backend CORS allowed origins.
  - Evidence: `services/chat/chat-gateway/src/main/resources/application.yml` and `scripts/dev/dev-leadcaravan-backend-config.test.ts`.
- [x] Status: Complete - Include `https://dev.leadcaravan.com` in backend CSRF allowed origins.
  - Evidence: `services/chat/chat-gateway/src/main/resources/application.yml` and `scripts/dev/dev-leadcaravan-backend-config.test.ts`.
- [x] Status: Complete - Configure secure cookie behavior for HTTPS public dev host.
  - Evidence: dev-domain launcher injects `SESSION_COOKIE_SECURE=true`, `AUTH_SESSION_COOKIE_SECURE=true`, and `AUTH_COOKIE_SECURE=true`; auth proxy secure-cookie test passed.
- [x] Status: Complete - Confirm App Shell host routing treats `dev.leadcaravan.com` as a platform host.
  - Evidence: `apps/app-shell-app/src/app/proxy.ts` reads `PUBLIC_APP_DEV_ORIGIN`; proxy test asserts `https://dev.leadcaravan.com/` is not a custom hostname.

## Phase 4 - Tests

- [x] Status: Complete - Add or update App Shell host-routing tests for `https://dev.leadcaravan.com/`.
  - Evidence: `apps/app-shell-app/src/app/proxy.test.ts`.
- [x] Status: Complete - Add Cloudflare dev config tests.
  - Evidence: `launch/cloudflared/dev-leadcaravan.test.ts`.
- [x] Status: Complete - Add production tunnel safety tests/checks.
  - Evidence: `launch/cloudflared/dev-leadcaravan.test.ts` checks production tunnel config excludes dev host.
- [x] Status: Complete - Add root launcher dry-run tests.
  - Evidence: `scripts/dev/run-root-dev.test.ts`.
- [x] Status: Complete - Add backend CORS/CSRF origin tests.
  - Evidence: `scripts/dev/dev-leadcaravan-backend-config.test.ts`.

## Phase 5 - Source And Local Runtime Proof

- [x] Status: Complete - Run syntax/config validation for touched scripts and config.
  - Evidence: focused Bun tests passed; `docker compose -f launch/compose.yaml --profile edge-dev config --services` rendered `cloudflared-dev-leadcaravan`; `bun run cf:tunnel:check` passed.
- [x] Status: Complete - Run the focused tests from Phase 4.
  - Evidence: focused Bun test command passed with 115 pass, 0 fail, 601 expect calls.
- [x] Status: Complete - Run disabled-mode dry-run.
  - Evidence: `bun run dev -- --dry-run --plain` kept the existing two-phase root dev plan.
- [x] Status: Complete - Run enabled-mode dry-run.
  - Evidence: `env WA_AAS_DEV_DOMAIN_TUNNEL=auto bun run dev -- --dry-run --plain` showed the dev public tunnel phase plus existing root dev phases.
- [ ] Status: Blocked - Start the local dev stack with the exact root wrapper.
  - Evidence: removing the non-running `wa-aas-cold-postgres` container did not release Docker Desktop's stale `127.0.0.1:5435` port-forward. `env COLD_DATA_PORT=15435 bun run dev -- --plain` bypassed that port and started `cold-postgres`, but the exact root wrapper still failed after 32m 22s with `DEGRADED 3/15 services healthy`; `project-management-app` and `tech-app` hit `ENOMEM` scandir errors, App Shell/backend checks timed out, and backend `8080` did not listen.
- [ ] Status: Blocked - Prove local App Shell before public tunnel proof.
  - Blocker: the root wrapper logged the App Shell proxy startup during the `COLD_DATA_PORT=15435` retry, but readiness later failed; local curls to `127.0.0.1:3000/`, `/login`, `/backend/session/check`, and `/crm` timed out while the stack was under load, and after failure port `3000` refused connections.

## Phase 6 - Dev Tunnel Runtime Proof

- [x] Status: Complete - Start the dev tunnel via the new root script.
  - Evidence: `bun run dev:domain:up` starts `wa-aas-cloudflared-dev-leadcaravan` using committed tunnel ID `11c3cee9-6c85-48ca-b8e1-c4673ba8c502` and default credential symlink; connector was stopped afterward with `bun run dev:domain:down`.
- [x] Status: Complete - Inspect dev tunnel status.
  - Evidence: `bun run dev:domain:ps` showed `wa-aas-cloudflared-dev-leadcaravan` `Up ... (healthy)` on `127.0.0.1:20100->2000/tcp`; `curl http://127.0.0.1:20100/ready` returned HTTP 200 with `readyConnections:4`.
- [x] Status: Complete - Inspect dev tunnel logs.
  - Evidence: `docker logs --tail 80 wa-aas-cloudflared-dev-leadcaravan` showed tunnel startup for `11c3cee9-6c85-48ca-b8e1-c4673ba8c502`, four registered Cloudflare connections, and passing connectivity prechecks.
- [ ] Status: Blocked - Confirm Docker cloudflared can reach host port `3000`.
  - Blocker: dev connector runtime is proven, but the local App Shell dev proxy is not currently listening because the exact root dev wrapper failed its readiness gate.
- [x] Status: Complete - Confirm production cloudflared services were not started by dev-domain commands.
  - Evidence: dev-domain scripts target only `cloudflared-dev-leadcaravan`; `edge-dev` compose config renders only that service; auto mode did not start any connector.

## Phase 7 - Public Host Proof

- [ ] Status: Blocked - Curl `https://dev.leadcaravan.com/login`.
  - Blocker: `curl https://dev.leadcaravan.com/login` fails DNS resolution; correct `leadcaravan.com` CNAME is not in place and local App Shell is not running.
- [ ] Status: Blocked - Curl `https://dev.leadcaravan.com/backend/session/check`.
  - Blocker: correct public DNS is absent and local backend/App Shell are not running.
- [ ] Status: Blocked - Browser-check `https://dev.leadcaravan.com/login`.
  - Blocker: public dev tunnel and local runtime are not available.
- [ ] Status: Blocked - Submit invalid credentials through the public dev host.
  - Blocker: public dev tunnel and local runtime are not available.
- [ ] Status: Blocked - Check authenticated App Shell route through the public dev host.
  - Blocker: public dev tunnel, local runtime, and authenticated browser session proof are not available.
- [ ] Status: Blocked - Check one routed subapp such as `https://dev.leadcaravan.com/crm`.
  - Blocker: correct public DNS is absent and local App Shell/subapp runtime is not available.
- [ ] Status: Blocked - Spot-check production host safety after public proof.
  - Blocker: public dev-host proof has not run. Source/config safety proof is complete via tests and `cf:tunnel:check`.

## Phase 8 - Closeout

- [ ] Status: Partial - Record all changed files and proof commands in this checklist.
  - Evidence: source/test/dry-run proof, Cloudflare tunnel creation, dev connector runtime proof, and failed local/public proof are recorded above. Blocker: correct DNS cleanup/write, full local root-dev readiness, public host, and browser proof remain unavailable.
- [x] Status: Complete - Document operator usage.
  - Evidence: `launch/cloudflared/README.md` documents env vars, `dev:domain:*`, `WA_AAS_DEV_DOMAIN_TUNNEL`, and required/auto behavior.
- [x] Status: Complete - Document rollback.
  - Evidence: `launch/cloudflared/README.md` documents `bun run dev:domain:down`, DNS disable/removal, and `WA_AAS_DEV_DOMAIN_TUNNEL=off`.
- [x] Status: Complete - Decide whether to make plain `bun run dev` start the dev tunnel on this machine.
  - Decision: not default-on in repo. Use `WA_AAS_DEV_DOMAIN_TUNNEL=auto` only after dev tunnel credentials, DNS, Access, local runtime, and public proof are available.
- [x] Status: Complete - Update the companion strategy if implementation decisions differ from the original report.
  - Evidence: strategy now records the implemented helper-backed `dev:domain:*` scripts, `auto`/`required` credential behavior, guarded launcher env injection, separate tunnel, dedicated dev origin, and opt-in mode.
