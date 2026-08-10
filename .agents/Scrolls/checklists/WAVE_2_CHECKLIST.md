<!-- burn-phase: 5 (Tail — triage to retire) — set 2026-07-23 by checklist:phases --apply -->
# Wave 2 Checklist

Wave 2 focuses on service expansion behind the shell/admin foundation built in wave 1.

## Core services

- [ ] Turn `services/search` from catalog search into live operator search over registry apps, control-plane services, and service-run records.
- [ ] Add `services/webhooks` runtime endpoints for destination registration, delivery status, and retry policy.
- [ ] Add `services/workflows` runtime endpoints for trigger registration, run creation, run status, and retry actions.
- [ ] Add one real health/readiness endpoint for each new service.
- [ ] Add one smoke test per service.

## Admin integration

- [ ] Replace admin’s static service summaries with live data fetched from each service.
- [ ] Add admin views for webhook destinations, workflow runs, and search result diagnostics.
- [ ] Add mutation flows for webhook retry and workflow rerun.
- [ ] Add audit-friendly response states for all admin write actions.
- [ ] Add explicit empty, loading, error, and forbidden states for each admin section.

## Placeholder boundary expansion

- [ ] Flesh out `services/identity` beyond session resolution into a clearer auth/profile/entitlement service surface.
- [ ] Add MVP `services/organizations` boundary with one real org settings/status slice.
- [ ] Add MVP `services/notifications` boundary with one queue/status slice.
- [ ] Add MVP `services/files` or `services/messaging` as the next shell-visible capability, not just scaffolding.
- [ ] For each placeholder service promoted in wave 2, define:
- [ ] runtime entrypoint
- [ ] README with purpose and owned endpoints
- [ ] one real API or job handler
- [ ] one test file
- [ ] one admin/control-plane surface

## Domain and platform follow-through

- [ ] Expand `domains/*` only for services that become real in wave 2.
- [ ] Add typed contracts/events/schemas for `webhooks` and `workflows`.
- [ ] Add platform-level observability conventions for the new services.
- [ ] Add platform security policy for admin mutations and protected service actions.
- [ ] Add database/storage conventions if any wave-2 service starts persisting state.

## Search and control plane depth

- [ ] Add service-run records as searchable items.
- [ ] Add permission review state and flag override state into search results.
- [ ] Add filters for result kind, severity, and status.
- [ ] Add ranking rules so exact workspace/service matches beat metadata-only matches.
- [ ] Add JSON contract tests for admin search payloads.

## Quality gates

- [ ] Add tests for all new admin mutation routes.
- [ ] Add tests for unauthorized, onboarding-gated, and forbidden API cases.
- [ ] Add tests for registry/flag/permission state interactions.
- [ ] Run `bun run --cwd apps/app-shell-next check-types`
- [ ] Run targeted `bun test` coverage for each new service and admin helper.
- [ ] Add one end-to-end admin smoke flow covering login -> admin -> search -> flag change -> permission review.

## Exit criteria for Wave 2

- [ ] `search`, `webhooks`, and `workflows` are real service boundaries, not summary-only placeholders.
- [ ] Admin can read and mutate meaningful operational state.
- [ ] At least 2 more placeholder services are promoted to real MVP boundaries.
- [ ] New services are visible through shell/admin, protected by the same access model, and covered by tests.
- [ ] Remaining placeholder directories are clearly either next-wave targets or explicitly deferred.
