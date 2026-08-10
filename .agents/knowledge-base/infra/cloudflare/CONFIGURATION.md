# Cloudflare Configuration

This page captures the current Cloudflare-related inputs used by the repo.

## Tunnel environment variables

These are consumed by [cloudflare-tunnel.sh](../../../../apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh).

| Variable | Purpose | Default |
| --- | --- | --- |
| `CLOUDFLARE_TUNNEL_URL` | Local origin URL for the tunnel | `http://127.0.0.1:3000` |
| `CLOUDFLARE_TUNNEL_TOKEN` | Named tunnel token | unset |
| `CLOUDFLARE_TUNNEL_NAME` | Local tunnel label | `wa-aas` |
| `CLOUDFLARE_TUNNEL_HOSTNAME` | Public hostname for named tunnel flow | unset |
| `CLOUDFLARE_TUNNEL_HOSTNAMES` | Comma-separated hostname-to-origin mappings for local credentials mode | `<PUBLIC_APP_HOST>=http://127.0.0.1:3000,www.<PUBLIC_APP_HOST>=http://127.0.0.1:3000` when `PUBLIC_APP_HOST` is set |
| `CLOUDFLARE_TUNNEL_PROVISION_DNS` | Whether to run `cloudflared tunnel route dns` | `false` |
| `CLOUDFLARE_TUNNEL_NO_AUTOUPDATE` | Disable `cloudflared` autoupdate | `true` |
| `CLOUDFLARED_CONFIG_FILE` | Existing `cloudflared` config path | unset |
| `CLOUDFLARED_CREDENTIALS_FILE` | Local credentials JSON path | unset |
| `CLOUDFLARED_CREDENTIALS_JSON_B64` | Base64-encoded credentials JSON | unset |

## Cloudflare-for-SaaS inputs

These are declared in [deploy.local.example.sh](../../../../apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.example.sh) and validated by Linode preflight/provisioning.

| Variable | Purpose |
| --- | --- |
| `CLOUDFLARE_SAAS_ENABLED` | Enables SaaS-aware origin setup on the VPS |
| `EDGE_HOST` | Edge/custom-origin host, typically `edge.<PUBLIC_APP_HOST>` |
| `CLOUDFLARE_API_TOKEN` | Cloudflare API token for provider-side operations |
| `CLOUDFLARE_ZONE_ID` | Zone identifier |
| `CLOUDFLARE_ZONE_NAME` | Zone name, often the platform apex |
| `CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH` | Local path to Origin CA certificate |
| `CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH` | Local path to Origin CA private key |

## Related backend env example

The backend env example also carries SaaS-related values such as:

- `CLOUDFLARE_SAAS_CNAME_TARGET`
- `CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER`
- `CLOUDFLARE_SAAS_VALIDATION_METHOD`
- `CLOUDFLARE_SAAS_CERTIFICATE_AUTHORITY`

Source: [wa-aas-backend.env.example](../../../../apps/app-shell-app/platform-ops/scripts/deploy/systemd/wa-aas-backend.env.example)

## Hostname posture

- Core frontend hostnames are `PUBLIC_APP_HOST` and `www.<PUBLIC_APP_HOST>`. For production WA-AAS, set `PUBLIC_APP_HOST=wa-aas.com`.
- The core frontend Cloudflare tunnel ingress routes both hostnames to `http://127.0.0.1:3000`, which is the App Shell container host port in `launch/compose.yaml`.
- Local/temporary tunnel hostnames should stay off the production apex unless the operator is intentionally replacing the live connector.
- Backend-oriented hosts in the current topology include `API_HOST`, `EVENTS_HOST`, and `WS_HOST`.
- SaaS edge routing is documented in [Caddyfile.cloudflare-saas](../../../../apps/app-shell-app/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas).
