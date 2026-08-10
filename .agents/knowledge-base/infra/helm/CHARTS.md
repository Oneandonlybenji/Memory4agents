# Intended Charts

There are no active Helm charts in this repo today. This document defines the intended chart boundaries once Kubernetes is adopted.

## Proposed chart scope

### Platform runtime chart

- Packages the customer-facing shell/runtime surface.
- Would eventually cover the equivalent of:
  - app shell frontend
  - backend API/runtime
  - ingress objects
  - shared config and secret references

### Stateful dependency charts

- Only add repo-owned charts for stateful services if WA-AAS is explicitly responsible for running them in-cluster.
- Candidate examples, if ownership becomes real:
  - Postgres
  - Redis
  - event streaming infrastructure

If those services are managed externally, prefer external-service wiring over repo-owned charts.

### Optional app or domain charts

- Only split charts by app/domain when deploy cadence, scaling, or ownership actually differs.
- Do not create a chart per repo folder by default.

## Release model expectations

- One release should represent one deployable unit with coherent rollback behavior.
- Shared infrastructure concerns should not be duplicated across unrelated charts.
- Chart boundaries should match operational ownership, not monorepo directory layout.

## What should exist first

- Real Kubernetes manifests or equivalent workload definitions.
- Stable container image naming and tagging policy.
- Defined ingress, secret, persistence, and service-discovery contracts.
