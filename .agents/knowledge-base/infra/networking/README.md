# Networking
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/networking`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [CONFIGURATION.md](CONFIGURATION.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [PORTS.md](PORTS.md): related documentation or notes for this folder.
- [TOPOLOGY.md](TOPOLOGY.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for WA-AAS hostname topology, local port exposure, environment URL contracts, and remote ingress flow.

## Source of truth

- Local container port exposure: [launch/compose.yaml](../../../launch/compose.yaml)
- Deploy hostname contract: [services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh](../../../services/App-Shell/platform-ops/scripts/deploy/deploy.local.example.sh)
- Remote ingress template: [services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas](../../../services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas)
- Environment URL examples: [env/local/.env.example](../../local/.env.example), [env/dev/.env.example](../../dev/.env.example), [env/staging/.env.example](../../staging/.env.example), [env/production/.env.example](../../production/.env.example)

## Folder contents

- [TOPOLOGY.md](TOPOLOGY.md): current hostnames, ingress layers, and traffic split.
- [PORTS.md](PORTS.md): local host ports, service exposure, and internal target ports.
- [CONFIGURATION.md](CONFIGURATION.md): URL env contract and environment-specific network settings.
- [OPERATIONS.md](OPERATIONS.md): operator checks, route validation, and troubleshooting.

## Current posture

- Public traffic enters through the app shell host.
- Backend, events, and websocket traffic are split onto dedicated hosts in the remote topology.
- Local Docker runtime uses host-bound ports plus `host.docker.internal` to reach backend services.
- Cloudflare-backed origin termination currently uses Caddy, not Nginx.

## Guardrails

- Keep hostname and URL contracts aligned across deploy config, env examples, and ingress templates.
- Treat `infra/networking` as the runbook and inventory layer; executable routing behavior still lives in Compose, app code, and deploy scripts.
- Do not introduce parallel ingress assumptions that diverge from the current shell-plus-backend split.
