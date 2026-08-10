# Kubernetes Configuration

This document defines the expected configuration surfaces once Kubernetes is introduced.

## Namespace posture

- Use namespaces to separate environments or operational domains only when they reflect real ownership or blast-radius needs.
- Do not create namespaces purely to mirror monorepo folders.

## Ingress and networking

- Public ingress must preserve the current hostname model:
  - `PUBLIC_APP_HOST`
  - `API_HOST`
  - `EVENTS_HOST`
  - `WS_HOST`
  - `ADMIN_HOST` when applicable
- Ingress design should make the shell/backend split explicit instead of collapsing everything into an opaque default route.
- TLS termination and edge ownership must be defined relative to the existing Cloudflare posture.

## Config and secrets

- Non-secret deploy-time configuration should come from environment-aware config objects or equivalent abstraction.
- Secret material should come from a defined secret-management path and not from checked-in manifest values.
- Secret naming should remain compatible with the current deploy/runtime contract where practical.

## Persistence

- Persistent volume claims should be introduced only for workloads the platform actually owns in-cluster.
- Storage class, retention posture, and backup expectations must be defined before stateful manifests are added.

## Service discovery

- Internal service naming should be simple and stable.
- Public routing should not leak internal service names into customer-facing host contracts.

## What should not happen

- Do not encode the current Linode shell-script deploy procedure directly as raw manifest assumptions.
- Do not add environment-specific manifest sprawl until the real environment matrix exists.
