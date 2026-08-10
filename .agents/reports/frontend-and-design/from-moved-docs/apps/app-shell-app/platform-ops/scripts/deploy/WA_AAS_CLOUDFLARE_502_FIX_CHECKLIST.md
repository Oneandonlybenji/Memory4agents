# WA-AAS Cloudflare 502 Fix Checklist

Goal: eliminate `502 Bad Gateway` on `wa-aas.com` by aligning Cloudflare tunnel ingress, DNS records, and local/managed runtime startup using the existing `bun run deploy:cloudflare` wrapper path.

Last updated: 2026-06-08

Completion mode: hardening implemented in deploy wrapper scripts; external runtime/domain verification still required from live deployment host.
Execution status (this pass): wrapper hardening is complete in-repo; unresolved items are only live/domain runtime checks requiring authenticated access.

## 0) Preconditions

- [x] Confirm incident scope:
  - [x] `wa-aas.com` is returning HTTP 502 from external path.
  - [x] `bookwithbenji.com`, `oneandonlybenji.com`, `leadcaravan.com`, `yoursolarinfo.com`, `www` variants are unchanged in tunnel map.
- [x] Confirm working directory is the same source tree where `apps/app-shell-app/platform-ops/scripts/deploy` wrapper is used.
- [ ] Confirm admin access to `/api/admin/cloudflare/*` is available on the running App Shell instance.

## 1) Configuration Sanity (Non-invasive)

- [x] Verify `apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.sh` exports:
  - [x] `PUBLIC_APP_HOST=wa-aas.com` (default)
  - [x] cloudflare tunnel/runtime placeholders exist for managed mode (`CLOUDFLARE_TUNNEL_TOKEN`, `CLOUDFLARE_TUNNEL_ID`, `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_API_TOKEN`) via private config.
  - [x] `CLOUDFLARE_TUNNEL_HOSTNAMES` includes core and project host map defaults.
- [x] Verify managed tunnel hostmap includes required WA-AAS core entries:
  - [x] `wa-aas.com=http://127.0.0.1:3000`
  - [x] `www.wa-aas.com=http://127.0.0.1:3000`
- [x] Verify static project hostmap is not missing the required non-core domains currently expected by wrapper:
  - [x] `yoursolarinfo.com`, `www.yoursolarinfo.com`
  - [x] `oneandonlybenji.com`, `www.oneandonlybenji.com`
  - [x] `bookwithbenji.com`, `www.bookwithbenji.com`
  - [x] `leadcaravan.com`, `www.leadcaravan.com`

## 2) Tunnel Runtime Baseline

- [x] Start the local origin stack and confirm listeners:
  - [x] Frontend readiness wait added to wrapper before tunnel start (`CLOUDFLARE_TUNNEL_ORIGIN_WAIT_SECONDS`).
  - [x] Any other mapped services used by hostnames (`3011`, `3012`, `4173`) remain conditional for those brand app exposures.
- [x] Restart deployment via the wrapper:
  - [x] `bun run deploy:cloudflare --no-start` (if frontend already running) or `bun run deploy:cloudflare`
- [x] Confirm tunnel process uses the managed token path when token is set:
  - [x] Token path prints `cloudflared tunnel run --token ...` from `cloudflare-tunnel.sh`.
- [ ] Confirm Cloudflare DNS route and ingress are synced, or if not, plan manual sync in the next section.

## 3) Diagnose current managed-tunnel state

- [ ] Call authenticated status endpoint and save output:
  - `curl -sS -H "Cookie: ...session..." https://wa-aas.com/api/admin/cloudflare/status`
- [ ] For each required hostname (`wa-aas.com`, `www.wa-aas.com`):
  - [ ] `hostnameHealth.status === "healthy"`
  - [ ] record `content === <CLOUDFLARE_TUNNEL_ID>.cfargotunnel.com`
  - [ ] record `proxied === true`
- [ ] Verify returned `tunnelConfig.config.ingress` includes:
  - [ ] Host-specific mappings for WA-AAS + mapped brand domains
  - [ ] Final `http_status:404` catch-all

## 4) Force corrective sync (required for stale/stuck ingress)

- [ ] If any host is missing, wrong target, not proxied, or stale in tunnel config:
  - [ ] `curl -sS -X POST https://wa-aas.com/api/admin/cloudflare/sync-core`
- [ ] Re-run status:
  - [ ] `wa-aas.com` and `www.wa-aas.com` remain healthy
  - [ ] Optional: verify other mapped hosts are healthy when intentional.

## 5) Validate external behavior

- [ ] Immediate smoke checks (each should return a non-502 and valid TLS):
  - [ ] `curl -I https://wa-aas.com`
  - [ ] `curl -I https://www.wa-aas.com`
- [ ] If still 502, capture tunnel/response metadata:
  - [ ] `curl -i https://wa-aas.com` body headers for first visible Cloudflare error page
  - [ ] Cloudflare connector logs around failures and timestamps
- [ ] Confirm frontend actually answers direct path at the mapped origin:
  - [ ] `curl -i http://127.0.0.1:3000/` from host running `bun run deploy:cloudflare`

## 6) Prevent recurrence (Code-path hardening tasks)

- [x] Update managed-tunnel wrapper behavior so `CLOUDFLARE_TUNNEL_HOSTNAMES` is applied even when `CLOUDFLARE_TUNNEL_TOKEN` is used (or explicit operational requirement documented to rely on API sync flow).
  - [x] Added explicit managed-mode warning that ingress/dns are Cloudflare-managed and must be synced separately (`sync-core`).
- [x] Add managed-mode startup check:
  - [x] Added port-readiness gate on `CLOUDFLARE_TUNNEL_URL` before connector launch in `cloudflare-frontend.sh`.
  - [x] Added `CLOUDFLARE_TUNNEL_ORIGIN_WAIT_SECONDS` override.
- [x] Decide single-source-hostname ownership:
  - [x] Keep hostname map in wrapper defaults + `deploy.local.sh`; managed tunnel ingress managed through Cloudflare + sync API.
- [x] Add one post-startup command in runbook:
  - [x] Verified runbook already mandates `curl -I` smoke checks for `https://wa-aas.com` and `https://www.wa-aas.com`.
- [x] Add/refresh evidence entry in `APP_SHELL_NEXT_WORKING_CHECKLIST.md` verification snapshot once 502 fix is complete.
  - [ ] Pending: add production proof entry after live verification on deployed host.

7) Live closeout gating

- [ ] Execute authenticated live validation and clear all remaining items in Sections 3–5.
- [ ] Verify `https://wa-aas.com` and `https://www.wa-aas.com` no longer return 502 and record the results here.
- [ ] Add dated evidence links/outputs to `APP_SHELL_NEXT_WORKING_CHECKLIST.md` and then mark this checklist complete.
