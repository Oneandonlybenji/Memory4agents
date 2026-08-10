# Nginx Operations

There are no active Nginx operations for WA-AAS today.

## Current operator action

- Use the Caddy and Cloudflare runbooks instead of looking for Nginx config or service management.
- If troubleshooting ingress, start with:
  - `infra/networking`
  - `infra/cloudflare`
  - `services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas`

## If someone proposes Nginx adoption

Require all of the following before adding real Nginx assets:

1. A clear reason to replace or augment the current Caddy path.
2. Defined operational ownership for Nginx config, TLS, reloads, and incident response.
3. Updated deploy automation and runbooks.
4. Updated monitoring and networking documentation.

## Current invariant

- No repo command should assume Nginx is installed or running as part of the supported WA-AAS deployment path.
