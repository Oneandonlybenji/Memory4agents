# Cloudflare
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/cloudflare`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [CONFIGURATION.md](CONFIGURATION.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [TUNNELS.md](TUNNELS.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the current Cloudflare edge and tunnel workflows.

## Source of truth

- Tunnel launcher (legacy shell script): [apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh](../../../../apps/app-shell-app/platform-ops/scripts/deploy/cloudflare-tunnel.sh)
- Durable HA tunnel connectors (Docker Compose): [launch/compose.yaml](../../../../launch/compose.yaml) — services `cloudflared` / `cloudflared-2`; config at [launch/cloudflared/wa-aas.yml](../../../../launch/cloudflared/wa-aas.yml). Run via `bun run tunnel:up`.
- Cloudflare IaC (Terraform): [launch/env/infra/terraform/](../../../../launch/env/infra/terraform/) — `cloudflare-tunnel.tf`, `cloudflare-dns.tf`, `cloudflare-lb.tf`, `cloudflare-security.tf`, `cloudflare-healthcheck.tf`, `cloudflare-storage.tf`.
- Edge Workers and Pages: [launch/cloudflare/workers/](../../../../launch/cloudflare/workers/) (edge-router, turnstile-siteverify) and [launch/cloudflare/pages/](../../../../launch/cloudflare/pages/) (leadcarvan, oneandonlybenji, bookwithbenji).
- Audit script: [launch/cloudflare/scripts/cf-audit.sh](../../../../launch/cloudflare/scripts/cf-audit.sh) — run via `bun run cf:audit`.
- Deploy guide: [apps/app-shell-app/platform-ops/scripts/deploy/README.md](../../../../apps/app-shell-app/platform-ops/scripts/deploy/README.md)
- Origin ingress template: [apps/app-shell-app/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas](../../../../apps/app-shell-app/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas)
- Deploy config example: [apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.example.sh](../../../../apps/app-shell-app/platform-ops/scripts/deploy/deploy.local.example.sh)
- Secret rotation runbook: [apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md](../../../../apps/app-shell-app/platform-ops/scripts/deploy/SECRET_ROTATION.md)

## Folder contents

- [TUNNELS.md](TUNNELS.md): quick-tunnel, token, config-file, and local-credentials tunnel modes.
- [CONFIGURATION.md](CONFIGURATION.md): current env vars, cert/key inputs, hostnames, and SaaS-specific settings.
- [OPERATIONS.md](OPERATIONS.md): operator commands, setup order, and troubleshooting notes.

## Current uses

- Temporary quick tunnels for local QA.
- Token-backed or credential-backed named tunnels with `cloudflared`.
- Cloudflare-for-SaaS-backed origin termination on the Linode ingress box.
- Durable HA tunnel connectors: two `cloudflared` replicas in Docker Compose (`bun run tunnel:up`), tunnel ID `008f829b-7d67-4192-a904-9bb30328bfb7`, config at `launch/cloudflared/wa-aas.yml`.
- Hostname→origin routing table codified in `launch/cloudflared/wa-aas.yml` and mirrored to Terraform DNS records in `launch/env/infra/terraform/cloudflare-dns.tf`.
- Security-as-IaC: WAF, SSL/TLS, HSTS, security headers, bot management, DDoS, rate-limit rules in `launch/env/infra/terraform/cloudflare-security.tf`.
- R2 buckets and KV namespaces declared in `launch/env/infra/terraform/cloudflare-storage.tf`.
- Health-check alerts and tunnel-down notifications in `launch/env/infra/terraform/cloudflare-healthcheck.tf`.
- Bot protection via Turnstile: Worker at `launch/cloudflare/workers/turnstile-siteverify/`; front-end component at `apps/app-shell-app/src/components/turnstile/`.
- Edge routing Worker (asset serving, KV tenant routing): `launch/cloudflare/workers/edge-router/`; deploy via `bun run deploy:edge-router`.
- Brand sites on Cloudflare Pages: `launch/cloudflare/pages/{leadcarvan,oneandonlybenji,bookwithbenji}/`.
- Read-only zone audit script: `launch/cloudflare/scripts/cf-audit.sh`; run via `bun run cf:audit`.

## Guardrails

- Keep tunnel tokens, API tokens, origin certs, origin keys, and credentials JSON out of git.
- Default local tunnel hostnames should stay non-production, such as `local.<PUBLIC_APP_HOST>`.
- Treat `infra/cloudflare` as the runbook and inventory layer; executable behavior still lives in the deploy scripts.
