# Infrastructure
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../README.md): repo overview and top-level workspace map.
- [README index](../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [backups/README.md](backups/README.md): nested files and supporting assets for this area.
- [cloudflare/README.md](cloudflare/README.md): nested files and supporting assets for this area.
- [docker/README.md](docker/README.md): nested files and supporting assets for this area.
- [github-actions/README.md](github-actions/README.md): nested files and supporting assets for this area.
- [helm/README.md](helm/README.md): nested files and supporting assets for this area.
- [kubernetes/README.md](kubernetes/README.md): nested files and supporting assets for this area.
- [monitoring/README.md](monitoring/README.md): nested files and supporting assets for this area.
- [networking/README.md](networking/README.md): nested files and supporting assets for this area.
- [nginx/README.md](nginx/README.md): nested files and supporting assets for this area.
- [terraform/README.md](terraform/README.md): nested files and supporting assets for this area.
<!-- readme:auto:folder-contents:end -->
The `infra/` layer is the operator-facing inventory for WA-AAS runtime, deploy, ingress, backup, and future infrastructure assets.

## Source of truth

- Local runtime entrypoint: [launch/README.md](../../launch/README.md)
- Active Docker stack: [launch/compose.yaml](../../launch/compose.yaml)
- Environment contracts by tier: [env/README.md](../README.md)
- Remote ingress template: [services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas](../../services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas)
- Deploy and provision scripts: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../services/App-Shell/platform-ops/scripts/deploy/README.md)

## Current posture

- Primary local runtime is Docker-backed and documented in [infra/docker/README.md](docker/README.md).
- `bun run dev` is the full-stack root entrypoint; use `bun run dev:frontend` when intentionally running without backend Docker dependencies.
- Primary remote target is a Linode VPS with Cloudflare-backed edge routing.
- Cloudflare-backed origin termination currently uses Caddy, not Nginx.

## Folder map

- [docker/](docker/README.md): active local container runtime inventory, service map, and operator runbooks.
- [cloudflare/](cloudflare/README.md): tunnel workflow, SaaS edge references, and secret-handling links.
- [networking/](networking/README.md): hostname topology, ingress ownership, URL contracts, and exposed runtime surfaces.
- [backups/](backups/README.md): backup and restore runbooks for stateful services.
- [monitoring/](monitoring/README.md): current readiness checks, smoke checks, and future observability entry criteria.
- [nginx/](nginx/README.md): deprecated placeholder; Nginx is not an active ingress path.
- [terraform/](terraform/README.md): future IaC staging area, not active today.
- [kubernetes/](kubernetes/README.md): future orchestration staging area, not active today.
- [helm/](helm/README.md): future chart staging area, not active today.
- [github-actions/](github-actions/README.md): future CI/CD workflow inventory for infra-specific automation.

## Guardrails

- Keep operator docs here and keep product runtime logic in `apps/`, `services/`, `packages/`, and `services/App-Shell/platform/`.
- Existing deploy scripts stay in their service-owned workspace until entrypoints are intentionally migrated.
- Keep hostname, ingress, and environment contracts aligned across `infra/`, `env/`, `launch/`, and deploy templates.
- Do not commit secrets, private deploy configs, provider credentials, copied `.env` files, or backup artifacts into `infra/`.

## Starting points

- Local runtime: [launch/README.md](../../launch/README.md)
- Environment contract validation: [env/README.md](../README.md)
- Deploy and provision workflow: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../services/App-Shell/platform-ops/scripts/deploy/README.md)
- Secret rotation: [services/App-Shell/platform-ops/scripts/deploy/SECRET_ROTATION.md](../../services/App-Shell/platform-ops/scripts/deploy/SECRET_ROTATION.md)
