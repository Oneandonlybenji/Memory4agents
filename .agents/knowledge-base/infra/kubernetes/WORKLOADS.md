# Intended Workloads

There are no active Kubernetes manifests in this repo today. This document defines the intended workload boundaries once Kubernetes is adopted.

## Primary platform workloads

### Frontend runtime

- Would host the app shell and routed frontend surface.
- Should expose only the public ingress needed for customer-facing routes.
- Must preserve the current topology where shell traffic and backend/API traffic remain intentionally separated.

### Backend runtime

- Would host the API, event, and websocket-capable backend surfaces.
- Must map clearly to the current `API_HOST`, `EVENTS_HOST`, and `WS_HOST` contracts.
- Should not be split into separate workloads unless scaling or ownership requires it.

## Supporting workloads

Only add cluster-owned supporting services if WA-AAS is explicitly responsible for operating them in-cluster.

Candidate categories:

- ingress controller
- background workers or async processors
- scheduled jobs
- stateful services such as Redis, Postgres, or event streaming, only if they are not externally managed

## Ownership expectations

- Workload boundaries should follow operational ownership and rollout boundaries, not repo folder count.
- Shared platform concerns should be centralized instead of duplicated in each workload manifest.

## What should exist first

- Stable container image build and publish process.
- Defined service boundaries and startup contracts.
- Clear decision on which dependencies are cluster-owned versus external.
