# leadcaravan.com — Cloudflare state & restore runbook (2026-06-17)

**TL;DR:** Nothing needs provisioning. The Cloudflare account, zone, DNS, tunnel,
and both connectors are already live. The site is returning **HTTP 530** because
the **origin (`wa-aas-app-shell` on :3000) is stopped** — `Exited (137)` 3h ago.
Restore = bring the origin back up. Serving model: **tunnel → app-shell** (Pages
project is retired).

## What is already provisioned (do NOT re-create)

| Component | State | Evidence |
|---|---|---|
| Cloudflare account | live | tunnel cred AccountTag `c7927cc879752c267154c87aef1f5515` |
| Tunnel `008f829b-7d67-4192-a904-9bb30328bfb7` | live | cred at `~/.cloudflared/008f829b-…json`; config `launch/cloudflared/wa-aas.yml` |
| Connectors (HA x2) | **healthy** | `wa-aas-cloudflared-1` / `-2` Up 6h (healthy) |
| DNS for leadcaravan.com / www | resolving | `curl -I https://leadcaravan.com` reaches CF edge (`server: cloudflare`, cf-ray) |
| Edge TLS | working | HTTPS terminates at CF (returns 530, not a TLS error) |

## The actual problem: origin down (HTTP 530 = no healthy origin)

- Tunnel routes `leadcaravan.com` + `www` → `http://app-shell:3000` (`wa-aas.yml`).
- `wa-aas-app-shell` is **Exited (137)** (~3h ago). Logs show it started clean
  (`✓ Ready in 1572ms`) then was killed — exit 137 = SIGKILL. Host has 38Gi free,
  so likely a manual `docker stop` (which `restart: unless-stopped` will NOT undo),
  not a live OOM.
- `leadcaravan-fallback` IS up and serves HTTP 200 on **:3012** (15KB marketing
  HTML) — but the tunnel does NOT route to it (it points at `app-shell:3000`),
  so the fallback isn't catching the outage.

Stale/duplicate dead containers also present (cleanup candidates, not blocking):
`wa-aas-cloudflared-leadcaravan-1/2` (Exited 0), `leadcaravan-cloudflared`/`-marketing`
(Exited 127), `leadcaravan-app-shell` (Exited 1).

## Restore (run from repo root)

```bash
# 0. Confirm which CF account is authed (label check; not blocking — tunnel is already live on c7927…)
cloudflared tunnel list                 # tunnel + its account
#   or, if you use wrangler:  npx wrangler whoami

# 1. Bring the origin back up
docker compose -f launch/compose.yaml up -d app-shell

# 2. Confirm it's listening on :3000
curl -sI http://localhost:3000 | head -3

# 3. Confirm the public site recovers (530 -> 200)
curl -sI https://leadcaravan.com | head -3
```

If app-shell exits 137 again on its own, it's a real OOM — add a `mem_limit` /
investigate the Next 16 start footprint; the block currently has only
`restart: unless-stopped`, no memory cap.

### Interim option (only if app-shell can't be restored quickly)
Repoint the tunnel ingress to the healthy fallback so the site serves while
app-shell is fixed — edit `launch/cloudflared/wa-aas.yml` leadcaravan hostnames to
`http://leadcaravan-fallback:3012`, then `docker compose … restart cloudflared cloudflared-2`.
Revert once app-shell is healthy (wa-aas.yml is generated from
`apps/app-shell-app/src/lib/cloudflare.ts`; don't hand-edit long-term).

## Doc drift noticed (not fixed here)
`launch/cloudflared/README.md` and `wa-aas.yml` reference `bun run cf:tunnel:check`
/ `cf:tunnel:generate` / `tunnel:up` — **none of these scripts exist in
package.json**. Either the scripts were dropped or the docs are stale.
