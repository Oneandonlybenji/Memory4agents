---
status: superseded
superseded-by: .agents/Scrolls/checklists/DIGITALOCEAN_ALL_APPS_LEADCARAVAN_DEPLOYMENT_CHECKLIST_2026-08-14.md
source-report: .agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-for-saas.md
source-basename: linode-cloudflare-for-saas.md
category: app-chat
lane: Chatscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/LINODE_CLOUDFLARE_FOR_SAAS_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# LINODE_CLOUDFLARE_FOR_SAAS — execution checklist

Source report: `linode-cloudflare-for-saas.md` (`.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-for-saas.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

> **Superseded for LeadCaravan on 2026-08-16.** Provider-neutral private-network,
> TLS, trusted-host, readiness, and SSH restrictions were translated into the
> DigitalOcean checklist/ADR/runbooks. Linode NodeBalancer, public Caddy origin,
> `edge.wa-aas.com`, and Linode provisioning rows remain historical and must not
> be executed against the DigitalOcean Droplet.

## Strategy

- **What the report covers:** Linode + Cloudflare For SaaS — sections: Recommended topology; Files added for this deployment; Linode settings; Cloudflare settings; App node setup; Caddy routing model; Known limitations.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/CLOUDFLARE_FOR_SAAS_CLIENT_DNS_ONBOARDING_CHECKLIST.md` — 0/40 done (0%), name-overlap score 2
  - `.agents/Scrolls/checklists/by-source/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-setup-checklist.md` — 0/0 done (0%), name-overlap score 2
  - `.agents/knowledge-base/Scrolls/apps/Chatscrolls/checklists/legacy/chat-gateway/platform/linode-cloudflare-setup-checklist.md` — 0/0 done (0%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [x] Re-read `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-for-saas.md` and confirm which findings are still true in the current repo
- [x] Diff scope against the related checklists above; provider-neutral controls are tracked by the DigitalOcean checklist and Cloudflare onboarding remains separately owned
- [x] Decide scope: supersede for LeadCaravan; retain only as a historical/provider reference

### Phase 2 — Recommended topology

- [ ] Assess & close: Cloudflare custom origin servers require a valid proxied hostname in your Cloudflare zone, not an IP address.
- [ ] Assess & close: Linode NodeBalancers support TCP pass-through, which lets Caddy terminate TLS on the app nodes.
- [ ] Assess & close: TCP mode avoids the NodeBalancer HTTPS-mode tradeoff where TLS is terminated on the load balancer and backend traffic becomes unencrypted.
- [ ] Assess & close: This repo already expects the shell on `127.0.0.1:3000` and the Micronaut backend on `127.0.0.1:8080`.
- [ ] Assess & close: This repo already provisions Caddy in [provision-vps.sh](/home/benjamin/workspace/WA-AAS/scripts/deploy/provision-vps.sh), so Caddy is the lower-friction deployment path here.

### Phase 3 — Files added for this deployment

- [ ] Assess & close: Caddy ingress template:
- [ ] Assess & close: Backend systemd unit:
- [ ] Assess & close: Frontend systemd unit:
- [ ] Assess & close: Runtime env example:

### Phase 4 — Linode settings

- [ ] Assess & close: `443`: TCP health check on port `443`
- [ ] Assess & close: `80`: TCP health check on port `80`
- [ ] Assess & close: add each app node by private IP when possible
- [ ] Assess & close: run identical Caddy + frontend + backend config on each node
- [ ] Assess & close: keep Postgres and Redis off the public internet
- [ ] Assess & close: `443/tcp` from Cloudflare to the NodeBalancer
- [ ] Assess & close: `80/tcp` from Cloudflare to the NodeBalancer if you want redirect support
- [ ] Assess & close: `22/tcp` only from your bastion or VPN CIDR to the app nodes

### Phase 5 — Cloudflare settings

- [ ] Assess & close: Create `edge.wa-aas.com` in the `wa-aas.com` zone as a proxied DNS record pointing at the NodeBalancer.
- [ ] Assess & close: Set `CLOUDFLARE_SAAS_CUSTOM_ORIGIN_SERVER=edge.wa-aas.com`.
- [ ] Assess & close: Set `CLOUDFLARE_SAAS_CNAME_TARGET=edge.wa-aas.com`.
- [ ] Assess & close: Provision customer hostnames against the same zone.
- [ ] Assess & close: For custom hostnames using a custom origin server, Cloudflare keeps the original customer hostname in the `Host` header.
- [ ] Assess & close: The origin server itself must be a hostname in your Cloudflare zone.

### Phase 6 — App node setup

- [ ] Assess & close: Install Bun, Node.js, Java 25, and Caddy.
- [ ] Assess & close: Sync this repo to `/var/www/wa-aas`.
- [ ] Assess & close: Copy [wa-aas-runtime.env.example](/home/benjamin/workspace/WA-AAS/scripts/deploy/systemd/wa-aas-runtime.env.example) to `/etc/wa-aas/runtime.env` and replace placeholders.
- [ ] Assess & close: Copy the systemd unit templates into `/etc/systemd/system/`.
- [ ] Assess & close: Install the Caddy config from [Caddyfile.cloudflare-saas](/home/benjamin/workspace/WA-AAS/scripts/deploy/caddy/Caddyfile.cloudflare-saas) as `/etc/caddy/Caddyfile`.
- [ ] Assess & close: Install a Cloudflare Origin Certificate covering `wa-aas.com` and `*.wa-aas.com` at:
- [ ] Assess & close: `/etc/ssl/cloudflare/wa-aas-origin.pem`
- [ ] Assess & close: `/etc/ssl/cloudflare/wa-aas-origin.key`

### Phase 7 — Caddy routing model

- [ ] Assess & close: sends `api.wa-aas.com`, `events.wa-aas.com`, and `ws.wa-aas.com` to `127.0.0.1:8080`
- [ ] Assess & close: sends every other hostname, including customer custom domains, to `127.0.0.1:3000`

### Phase 8 — Known limitations

- [ ] Assess & close: Platform-owned flows still default to `https://wa-aas.com` in some places.
- [ ] Assess & close: If you want real client IPs on the app nodes through the NodeBalancer, you will need an explicit Proxy Protocol design and corresponding Caddy support settings.

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-chat/from-moved-docs/services/chat/chat-gateway/chat_docs/platform/linode-cloudflare-for-saas.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
