# Nginx Status
<!-- readme:auto:navigation:start -->
## Repository Navigation

- [Main README](../../../README.md): repo overview and top-level workspace map.
- [README index](../../../packages/docs/README_INDEX.md): generated catalog of repo README files.
- Folder path: `env/infra/nginx`.
<!-- readme:auto:navigation:end -->

<!-- readme:auto:folder-contents:start -->
## Folder Contents Snapshot

- [DECISION.md](DECISION.md): related documentation or notes for this folder.
- [OPERATIONS.md](OPERATIONS.md): related documentation or notes for this folder.
- [REFERENCES.md](REFERENCES.md): related documentation or notes for this folder.
<!-- readme:auto:folder-contents:end -->
This folder is the operator-facing reference for the repo’s current non-use of Nginx and the conditions under which that would change.

## Source of truth

- Active ingress template: [services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas](../../../services/App-Shell/platform-ops/scripts/deploy/caddy/Caddyfile.cloudflare-saas)
- Current deploy path: [services/App-Shell/platform-ops/scripts/deploy/README.md](../../../services/App-Shell/platform-ops/scripts/deploy/README.md)
- Current network posture: [infra/networking/README.md](../networking/README.md)
- Cloudflare edge references: [infra/cloudflare/README.md](../cloudflare/README.md)

## Folder contents

- [DECISION.md](DECISION.md): why Nginx is inactive and what replaced it.
- [REFERENCES.md](REFERENCES.md): remaining repo references to Nginx and how to treat them.
- [OPERATIONS.md](OPERATIONS.md): rules for keeping this folder inactive unless the deployment model changes.

## Current state

- Nginx is not an active ingress path for the current WA-AAS deployment model.
- The supported VPS ingress template is Caddy.
- Cloudflare tunnel support is handled by `cloudflared`, not Nginx.
- There are no repo-owned Nginx configs, service units, or deploy scripts in active use.

## Guardrails

- Do not add new Nginx config here unless the deployment model changes and the operator docs are updated to match.
- Do not treat incidental UI or documentation references to `nginx` as evidence of an active runtime dependency.
- Any future Nginx adoption must update networking, cloudflare, monitoring, and deploy docs together.
