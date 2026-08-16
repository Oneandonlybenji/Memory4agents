# Linode + Cloudflare For SaaS

> **Superseded for LeadCaravan production on 2026-08-16.** This remains a
> historical/provider-reference document. LeadCaravan now uses the DigitalOcean
> Droplet + Docker Compose topology in
> `launch/digitalocean/ADR-0001-production-topology.md`, with a token-mode
> Cloudflare Tunnel rather than a Linode NodeBalancer and public Caddy origin.
> Use `launch/digitalocean/RUNBOOK.md`, `OPERATIONS.md`, and
> `digitalocean-deploy.sh`; do not run the Linode provisioning/deployment commands
> below against the DigitalOcean host.

Provider-neutral guidance retained from this report:

- keep Postgres, Redis, backend, and app ports off the public internet;
- preserve the original host only through an explicitly trusted proxy chain;
- keep TLS from browser through the controlled edge/origin path;
- validate edge health against a real readiness endpoint; and
- restrict SSH to approved operator CIDRs.

DigitalOcean translation: Cloudflare is the public DNS/TLS/WAF owner; the
token-mode tunnel is the origin path; the DigitalOcean firewall exposes only
restricted SSH; app/backend ports remain loopback/private; Managed PostgreSQL is
VPC-restricted. NodeBalancer listeners, `edge.wa-aas.com`, direct origin
certificates, and Linode app-node instructions are not part of this target.

This is the recommended production shape for hosting WA-AAS on Linode behind Cloudflare for SaaS.

Verified against official docs on April 28, 2026:

- Cloudflare custom origin server docs:
  `https://developers.cloudflare.com/cloudflare-for-platforms/cloudflare-for-saas/start/advanced-settings/custom-origin/`
- Linode NodeBalancer docs:
  `https://techdocs.akamai.com/cloud-computing/docs/nodebalancer`
- Linode NodeBalancer protocol docs:
  `https://techdocs.akamai.com/cloud-computing/docs/available-protocols`
- Linode NodeBalancer configuration docs:
  `https://techdocs.akamai.com/cloud-computing/docs/configuration-options-for-nodebalancers`

## Recommended topology

```text
customer hostname
  -> Cloudflare custom hostname
  -> custom origin server: edge.wa-aas.com
  -> Linode NodeBalancer (TCP 443, optional TCP 80)
  -> Caddy on one or more Linode app nodes
  -> 127.0.0.1:3000 app-shell-app
  -> 127.0.0.1:8080 chat-gateway
```

Why this shape:

- Cloudflare custom origin servers require a valid proxied hostname in your Cloudflare zone, not an IP address.
- Linode NodeBalancers support TCP pass-through, which lets Caddy terminate TLS on the app nodes.
- TCP mode avoids the NodeBalancer HTTPS-mode tradeoff where TLS is terminated on the load balancer and backend traffic becomes unencrypted.
- This repo already expects the shell on `127.0.0.1:3000` and the Micronaut backend on `127.0.0.1:8080`.
- This repo already provisions Caddy in [provision-vps.sh](/home/benjamin/workspace/WA-AAS/scripts/deploy/provision-vps.sh), so Caddy is the lower-friction deployment path here.

## Files added for this deployment

- Caddy ingress template:
  [Caddyfile.cloudflare-saas](/home/benjamin/workspace/WA-AAS/scripts/deploy/caddy/Caddyfile.cloudflare-saas)
- Backend systemd unit:
  [wa-aas-backend.service.example](/home/benjamin/workspace/WA-AAS/scripts/deploy/systemd/wa-aas-backend.service.example)
- Frontend systemd unit:
  [wa-aas-frontend.service.example](/home/benjamin/workspace/WA-AAS/scripts/deploy/systemd/wa-aas-frontend.service.example)
- Runtime env example:
  [wa-aas-runtime.env.example](/home/benjamin/workspace/WA-AAS/scripts/deploy/systemd/wa-aas-runtime.env.example)

## Linode settings

### NodeBalancer

Use one NodeBalancer in the same data center as the app nodes.

Recommended listener settings:

| Public port | Protocol | Backend port | Purpose |
| --- | --- | --- | --- |
| `443` | `TCP` | `443` | Cloudflare to origin traffic |
| `80` | `TCP` | `80` | Optional redirect to HTTPS |

Recommended health checks:

- `443`: TCP health check on port `443`
- `80`: TCP health check on port `80`

Recommended backend layout:

- add each app node by private IP when possible
- run identical Caddy + frontend + backend config on each node
- keep Postgres and Redis off the public internet

### Firewall

Allow inbound:

- `443/tcp` from Cloudflare to the NodeBalancer
- `80/tcp` from Cloudflare to the NodeBalancer if you want redirect support
- `22/tcp` only from your bastion or VPN CIDR to the app nodes

Do not expose `3000`, `8080`, `5432`, or `6379` publicly.

## Cloudflare settings

1. Create `edge.wa-aas.com` in the `wa-aas.com` zone as a proxied DNS record pointing at the NodeBalancer.
2. Set `CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER=edge.wa-aas.com`.
3. Set `CLOUDFLARE_SAAS_CNAME_TARGET=edge.wa-aas.com`.
4. Provision customer hostnames against the same zone.

Important behavior from Cloudflare:

- For custom hostnames using a custom origin server, Cloudflare keeps the original customer hostname in the `Host` header.
- The origin server itself must be a hostname in your Cloudflare zone.

That is why the Caddy config accepts all incoming hosts on `:443` and then routes by HTTP `Host` header.

## App node setup

On each Linode app node:

1. Install Bun, Node.js, Java 25, and Caddy.
2. Sync this repo to `/var/www/wa-aas`.
3. Copy [wa-aas-runtime.env.example](/home/benjamin/workspace/WA-AAS/scripts/deploy/systemd/wa-aas-runtime.env.example) to `/etc/wa-aas/runtime.env` and replace placeholders.
4. Copy the systemd unit templates into `/etc/systemd/system/`.
5. Install the Caddy config from [Caddyfile.cloudflare-saas](/home/benjamin/workspace/WA-AAS/scripts/deploy/caddy/Caddyfile.cloudflare-saas) as `/etc/caddy/Caddyfile`.
6. Install a Cloudflare Origin Certificate covering `wa-aas.com` and `*.wa-aas.com` at:
   - `/etc/ssl/cloudflare/wa-aas-origin.pem`
   - `/etc/ssl/cloudflare/wa-aas-origin.key`
7. Run:

```bash
sudo systemctl daemon-reload
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl enable wa-aas-backend wa-aas-frontend caddy
sudo systemctl restart wa-aas-backend wa-aas-frontend caddy
```

If you start from [provision-vps.sh](/home/benjamin/workspace/WA-AAS/scripts/deploy/provision-vps.sh), you can now have it install the SaaS-aware Caddyfile automatically by setting:

- `CLOUDFLARE_SAAS_ENABLED=true`
- `CLOUDFLARE_API_TOKEN`
- `CLOUDFLARE_ZONE_ID`
- `CLOUDFLARE_ORIGIN_CERT_LOCAL_PATH`
- `CLOUDFLARE_ORIGIN_KEY_LOCAL_PATH`

## Caddy routing model

The Caddy template does two things:

- sends `api.wa-aas.com`, `events.wa-aas.com`, and `ws.wa-aas.com` to `127.0.0.1:8080`
- sends every other hostname, including customer custom domains, to `127.0.0.1:3000`

That matters because customer domains should hit the shell first, and the shell already proxies `/backend/*` internally to the Micronaut backend.

## Known limitations

- [provision-vps.sh](/home/benjamin/workspace/WA-AAS/scripts/deploy/provision-vps.sh) now supports Cloudflare for SaaS directly, but only when the Cloudflare SaaS env vars and local Origin CA cert/key paths are provided.
- Platform-owned flows still default to `https://wa-aas.com` in some places.
- If you want real client IPs on the app nodes through the NodeBalancer, you will need an explicit Proxy Protocol design and corresponding Caddy support settings.
