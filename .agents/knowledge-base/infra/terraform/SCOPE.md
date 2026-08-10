# Terraform Scope

There are no active Terraform modules in this repo today. This document defines the intended scope once Terraform is adopted.

## Candidate ownership areas

### Compute and host infrastructure

- Linode instances or other cloud compute resources
- NodeBalancers or equivalent traffic-entry resources
- network/firewall rules that are truly provider-owned

### DNS and edge infrastructure

- DNS records that support `PUBLIC_APP_HOST`, `API_HOST`, `EVENTS_HOST`, `WS_HOST`, and related edge hosts
- Cloudflare-side resources if the operational contract becomes stable enough to codify

### Optional supporting infrastructure

- managed databases
- managed Redis or event infrastructure
- storage or backup-related provider resources

Only include these when WA-AAS is explicitly responsible for their lifecycle.

## What Terraform should not own by default

- App-level runtime behavior that is already owned by deploy scripts or application config
- Placeholder modules for future providers that the repo does not actively target
- Resources with unstable naming, ownership, or lifecycle expectations

## Relationship to other infra areas

- `infra/networking` defines the hostname and ingress contract Terraform would need to preserve.
- `infra/kubernetes` and `infra/helm` should consume infrastructure contracts that Terraform provisions, not duplicate them.
