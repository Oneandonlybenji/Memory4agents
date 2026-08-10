# Network Topology

This is the current WA-AAS networking model.

## Remote hostnames

- Public app host: `https://<PUBLIC_APP_HOST>`
- API host: `https://<API_HOST>`
- Events host: `https://<EVENTS_HOST>`
- WebSocket host: `https://<WS_HOST>`
- Admin/internal host: `https://<ADMIN_HOST>` when configured

These are established through the deploy config example in [services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh](../../../services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh).

## Remote ingress flow

The supported remote path is:

1. Customer hostname reaches Cloudflare.
2. Cloudflare routes to the WA-AAS edge/origin path.
3. Caddy on the Linode-origin host terminates origin TLS.
4. Caddy routes:
   - app traffic to `127.0.0.1:3000`
   - API/events/ws traffic to `127.0.0.1:8080`

Source: [services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas](../../../services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas)

## Local topology

- Local app shell is exposed on `127.0.0.1:3000`.
- Additional routed sub-app/frontend ports are exposed on `3001` through `3005`, plus `3069` and `8081`.
- The app-shell container uses `host.docker.internal` for backend-facing URLs in Docker-based local development.

## Behavior notes

- Public shell traffic and backend/API traffic are intentionally separated.
- `sandbox` and `tech` remain deployable but should be treated as internal-gated surfaces.
