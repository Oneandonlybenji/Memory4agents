# ADR 2026-05-25: Adapter Promotion

## Current disposition

Retired duplicate: 2026-07-24.

The accepted decision is now owned by `services/crm/crm-service/external-api-handler/docs/adr-2026-05-25-adapter-promotion.md`. Its enforcement is covered by `services/crm/crm-service/external-api-handler/scripts/smoke-test.js`, including owner-scoped credential mapping, offline-by-default provider tests, explicit live-network approval, and review-gated mutation policy. This moved-docs copy remains only for historical link continuity.

## Status

Retired duplicate; canonical decision remains accepted.

## Context

The external API handler can generate provider manifests, implementation plans, test plans, and scaffold artifacts for CRM-owned integrations. Those generated outputs are useful for service-run review, but they are not automatically production adapters.

## Decision

Generated scaffolds remain service-run artifacts until a human review promotes them into a checked-in adapter. Promotion requires owner-scoped credential mapping, dry-run test evidence, live-test approval when network calls are enabled, and a follow-up implementation change that lands in the service source tree.

## Consequences

The handler may keep producing repeatable artifacts for planning and review without implying runtime deployment. Checked-in adapter code remains the durable production surface for CRM integrations.
