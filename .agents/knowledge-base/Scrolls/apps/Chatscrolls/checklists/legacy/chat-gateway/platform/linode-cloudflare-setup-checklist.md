# Linode + Cloudflare Setup Checklist

Scope: practical setup checklist for hosting WA-AAS on Linode behind Cloudflare and Cloudflare for SaaS.

Status date: April 28, 2026.

Use this as the operator runbook. For the deeper architecture notes, see [linode-cloudflare-for-saas.md](linode-cloudflare-for-saas.md).

## Target Topology

```text
customer hostname
  -> Cloudflare for SaaS custom hostname
  -> edge.wa-aas.com
  -> Linode NodeBalancer, TCP 443
  -> Caddy on Linode app node(s)
  -> app-shell-next on 127.0.0.1:3000
  -> chat-gateway/backend on 127.0.0.1:8080
```

The important rule: customer domains should not point directly at Linode. They should route through Cloudflare custom hostnames, with `edge.wa-aas.com` as the proxied origin hostname.

## Linode Setup

1. Create one or two app Linodes in the same region.
2. Create a NodeBalancer in that same region.
3. Add a `443/tcp` listener using `TCP` mode.
4. Optionally add an `80/tcp` listener for HTTP-to-HTTPS redirects.
5. Add each app node as a backend by private IP when possible.
6. Use TCP health checks for `443`, and optionally `80`.
7. Keep Postgres, Redis, app ports, and backend ports private.

Recommended NodeBalancer listeners:

| Public Port | Protocol | Backend Port | Purpose |
| --- | --- | --- | --- |
| `443` | `TCP` | `443` | Cloudflare to app origin traffic |
| `80` | `TCP` | `80` | Optional redirect support |

## Linode Firewall Rules

Allow inbound:

| Port | Source | Purpose |
| --- | --- | --- |
| `443/tcp` | Cloudflare IP ranges or public internet initially | HTTPS traffic to NodeBalancer |
| `80/tcp` | Cloudflare IP ranges or public internet initially | Optional redirect traffic |
| `22/tcp` | Your IP, bastion, or VPN CIDR only | SSH administration |

Do not expose:

- `3000`
- `8080`
- `5432`
- `6379`
- Redpanda/Kafka ports
- any local development ports

## Cloudflare Setup

1. Add `wa-aas.com` to Cloudflare.
2. Enable Cloudflare for SaaS for the zone.
3. Create a proxied DNS record:

```text
edge.wa-aas.com -> Linode NodeBalancer IP
```

4. Set SSL/TLS mode to `Full (strict)`.
5. Create a Cloudflare Origin Certificate covering:

```text
wa-aas.com
*.wa-aas.com
```

6. Install the origin cert and key on each app node:

```text
/etc/ssl/cloudflare/wa-aas-origin.pem
/etc/ssl/cloudflare/wa-aas-origin.key
```

7. Use `edge.wa-aas.com` as the fallback/custom origin for Cloudflare for SaaS.
8. Provision customer hostnames through Cloudflare Custom Hostnames.
9. Have customers point their hostname to the Cloudflare-provided CNAME target.

## App Node Setup

On each Linode app node:

1. Install Bun, Node.js, Java 25, Caddy, and systemd service dependencies.
2. Deploy the repo to:

```text
/var/www/wa-aas
```

3. Copy the frontend env template:

```text
scripts/deploy/systemd/wa-aas-frontend.env.example
```

to:

```text
/etc/wa-aas/frontend.env
```

4. Copy the backend env template:

```text
scripts/deploy/systemd/wa-aas-backend.env.example
```

to:

```text
/etc/wa-aas/backend.env
```

5. Fill in production values in both `/etc/wa-aas/frontend.env` and `/etc/wa-aas/backend.env`.
6. Copy service templates into `/etc/systemd/system/`:

```text
scripts/deploy/systemd/wa-aas-backend.service.example
scripts/deploy/systemd/wa-aas-frontend.service.example
```

7. Install the SaaS-aware Caddy config:

```text
scripts/deploy/caddy/Caddyfile.cloudflare-saas
```

as:

```text
/etc/caddy/Caddyfile
```

8. Validate and start services:

```bash
sudo systemctl daemon-reload
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable wa-aas-backend wa-aas-frontend caddy
sudo systemctl restart wa-aas-backend wa-aas-frontend caddy
```

## Repo Provisioning Path

The repo has a VPS provisioning script:

```text
scripts/deploy/provision-vps.sh
```

To use the Cloudflare for SaaS path, provide these environment variables before running it:

```bash
CLOUDFLARE_SAAS_ENABLED=true
CLOUDFLARE_API_TOKEN=...
CLOUDFLARE_ZONE_ID=...
CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH=...
CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH=...
```

## Cloudflare For SaaS Hostname Flow

For each customer domain:

1. Customer enters a hostname, for example:

```text
app.customer.com
```

2. Backend creates a Cloudflare custom hostname.
3. Cloudflare returns DNS validation details.
4. Customer adds the required DNS record.
5. Backend polls Cloudflare until the hostname is active.
6. Customer traffic flows through:

```text
app.customer.com
  -> Cloudflare custom hostname
  -> edge.wa-aas.com
  -> Linode NodeBalancer
  -> Caddy
  -> app-shell-next
```

The backend scaffold currently exposes:

- `GET /backend/company-settings/custom-domains`
- `POST /backend/company-settings/custom-domains`
- `GET /backend/company-settings/custom-domains/{customHostnameId}`

## Caddy Routing Model

The Caddy config should route:

| Hostname | Upstream |
| --- | --- |
| `api.wa-aas.com` | `127.0.0.1:8080` |
| `events.wa-aas.com` | `127.0.0.1:8080` |
| `ws.wa-aas.com` | `127.0.0.1:8080` |
| platform app hostnames | `127.0.0.1:3000` |
| customer custom hostnames | `127.0.0.1:3000` |

Customer domains should hit the app shell first. The shell can proxy `/backend/*` traffic to the Micronaut backend.

## Validation Checklist

After setup, verify:

- `edge.wa-aas.com` is proxied in Cloudflare.
- Cloudflare SSL/TLS mode is `Full (strict)`.
- Caddy serves the Cloudflare Origin Certificate.
- NodeBalancer `443/tcp` health check passes.
- App shell responds through `https://edge.wa-aas.com`.
- Backend responds through the expected `/backend/*` path.
- `api.wa-aas.com` routes to the backend if used.
- A test custom hostname reaches the app shell.
- The app sees the original customer `Host` header.
- DND, auth, CSRF, and origin checks still work through forwarded host/proto headers.
- Public access to `3000`, `8080`, Postgres, Redis, and Redpanda is blocked.

## Common Failure Modes

| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Cloudflare `526` | Origin cert missing, expired, or hostname mismatch | Reinstall Origin CA cert and keep SSL mode as `Full (strict)`. |
| Custom hostname does not activate | Customer DNS validation is missing or wrong | Re-check Cloudflare validation records. |
| App redirects to `wa-aas.com` | Absolute platform origin still used in a flow | Replace with forwarded origin or relative route where appropriate. |
| Backend CSRF rejection | Forwarded host/proto not trusted by that route | Confirm proxy headers and backend origin checks. |
| NodeBalancer healthy but app blank | Caddy routes to wrong local port | Confirm app shell on `127.0.0.1:3000`. |
| Backend unavailable | Micronaut service not running or env incomplete | Check `wa-aas-backend` logs and `/etc/wa-aas/runtime.env`. |

## Official References

- Cloudflare for SaaS setup: `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/getting-started/`
- Cloudflare custom origins: `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/advanced-settings/custom-origin/`
- Cloudflare Full strict TLS: `https://developers.cloudflare.com/ssl/origin-configuration/ssl-modes/full-strict/`
- Linode NodeBalancers: `https://techdocs.akamai.com/cloud-computing/docs/nodebalancer`
- Linode Cloud Firewalls: `https://techdocs.akamai.com/cloud-computing/docs/cloud-firewall`
