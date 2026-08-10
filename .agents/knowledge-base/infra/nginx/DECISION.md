# Nginx Decision Record

Nginx is currently inactive in WA-AAS infrastructure.

## Active replacement

- Remote ingress and origin TLS handling are implemented with Caddy.
- Cloudflare edge and tunnel workflows are documented under `infra/cloudflare`.
- The current Linode deploy path provisions and documents Caddy, not Nginx.

## Why Nginx is not active

- The repo already has a supported ingress template for the current topology.
- There are no repo-owned Nginx configs in the deploy scripts or infra folders.
- Introducing Nginx now would create a second ingress story with no operational owner.

## Practical implication

- Operators should follow Caddy- and Cloudflare-based runbooks for ingress behavior.
- Any Nginx mention elsewhere in the repo should be treated as historical, illustrative, or unrelated to the active deploy path unless proven otherwise.
