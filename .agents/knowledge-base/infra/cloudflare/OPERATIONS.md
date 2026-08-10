# Cloudflare Operations

Use these commands and checks for the current Cloudflare workflows.

## Local tunnel startup

Quick tunnel to the app shell:

```bash
bun run tunnel:cloudflare
```

Tunnel another local service:

```bash
bun run tunnel:cloudflare --url http://127.0.0.1:3002
```

Named tunnel from credentials with DNS provisioning:

```bash
bun run tunnel:cloudflare \
  --credentials ~/.cloudflared/<tunnel-id>.json \
  --hostname local.example.com \
  --provision-dns
```

Named tunnel from config file:

```bash
bun run tunnel:cloudflare --config ~/.cloudflared/wa-aas.yml
```

## SaaS/VPS setup path

1. Populate Cloudflare-related values in your private deploy config.
2. Run:

```bash
bun run preflight:linode --provision
```

3. Provision or reprovision the VPS:

```bash
bun run deploy:linode --provision
```

That flow validates Cloudflare inputs, checks origin cert/key files, and installs the SaaS-aware Caddy configuration when enabled.

## Core frontend DNS sync

The app shell exposes an authenticated admin endpoint that makes Cloudflare match the repo's core frontend plan:

- `wa-aas.com` CNAME -> `<CLOUDFLARE_TUNNEL_ID>.cfargotunnel.com`, proxied
- `www.wa-aas.com` CNAME -> `<CLOUDFLARE_TUNNEL_ID>.cfargotunnel.com`, proxied
- tunnel ingress for both hostnames -> `http://127.0.0.1:3000`

Required runtime env:

```bash
CLOUDFLARE_ACCOUNT_ID=...
CLOUDFLARE_ZONE_ID=...
CLOUDFLARE_API_TOKEN=...
CLOUDFLARE_TUNNEL_ID=...
PUBLIC_APP_HOST=wa-aas.com
```

After those values are present in the app shell runtime, call:

```bash
curl -X POST https://wa-aas.com/api/admin/cloudflare/sync-core
```

The caller must have admin access. Use `GET /api/admin/cloudflare/status` to verify both hostname health entries are healthy.

## Current origin model

- Cloudflare terminates customer-facing edge traffic.
- The Cloudflare Tunnel recovery connector currently routes `wa-aas.com` and `www.wa-aas.com` to App Shell on host port `3000`.
- The Linode origin uses a Cloudflare Origin Certificate and private key.
- Caddy terminates origin TLS and routes:
  - app traffic to `127.0.0.1:3000`
  - backend/event/ws hosts to `127.0.0.1:8080`

## 2026-06-03 recovery proof

- Previous public probes returned Cloudflare `HTTP 530` / error `1033`, which means Cloudflare could not find a healthy connector for the tunnel hostname.
- Starting a Dockerized `cloudflared` connector for tunnel `008f829b-7d67-4192-a904-9bb30328bfb7` restored:
  - `https://wa-aas.com/` -> `HTTP 200`
  - `https://www.wa-aas.com/` -> `HTTP 200`
  - `https://wa-aas.com/login` -> `HTTP 200`
  - `https://wa-aas.com/launchpad` -> `HTTP 200`
  - `https://wa-aas.com/api/auth/login` -> `HTTP 405` for `GET`/`HEAD`, expected for the login API route.
- The connector must be made durable before this counts as production-ready operations: add a compose or system service definition, restart policy, persistent config path, log target, and ownership-safe credential mount.

## Troubleshooting

- If `bun run tunnel:cloudflare` fails immediately, verify `cloudflared` is installed and on `PATH`.
- If a named tunnel with credentials does not start, confirm the credentials JSON path is real and the hostname is set.
- If `--provision-dns` fails, verify the authenticated tunnel identity has permission to manage the DNS route.
- If `cloudflared tunnel route dns` produces a hostname under the wrong zone, stop and verify the active `cert.pem` account/zone before changing DNS.
- If core sync reports missing configuration, set `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_TUNNEL_ID`, and `PUBLIC_APP_HOST`.
- If SaaS provisioning fails, re-check `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_ZONE_NAME`, and the local origin cert/key file paths.
- If the origin comes up but customer routes fail, inspect the expected hostnames and Caddy upstream split between shell traffic and backend traffic.
