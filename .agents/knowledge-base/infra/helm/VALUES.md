# Helm Values Strategy

This document defines how values should be structured if Helm is adopted.

## Values design goals

- Keep values environment-driven and operationally meaningful.
- Separate app configuration from infrastructure wiring.
- Avoid sprawling values files that mirror every implementation detail.

## Expected value groups

### Image and release metadata

- image repository
- image tag or digest
- pull policy
- release annotations or labels

### Runtime scaling and resources

- replica counts
- resource requests and limits
- autoscaling settings if they become real

### Networking and ingress

- hostnames
- TLS configuration
- ingress class or controller-specific options
- backend/service port mapping

### Secrets and config references

- names of secrets or external secret references
- config map references
- non-secret app env needed at deploy time

### Persistence

- storage class
- volume size
- persistence enablement flags

## Overlay posture

- Base values should describe a sane default release shape.
- Environment-specific values should be kept small and only override materially different settings.
- Secret material should not live in checked-in values files.

## What should not happen

- Do not encode current Linode shell-script deploy behavior directly into Helm values.
- Do not create environment overlays until the actual Kubernetes environments and release process exist.
