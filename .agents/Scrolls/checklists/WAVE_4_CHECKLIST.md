<!-- burn-phase: 5 (Tail — triage to retire) — set 2026-07-23 by checklist:phases --apply -->
# Wave 4 Checklist

Wave 4 focuses on productionization, durable state, and full ownership cutover.

## Durable state and ownership cutover

- [ ] Move admin flag state from cookie-backed local control to durable backend storage.
- [ ] Move admin permission review state from cookie-backed local control to durable backend storage.
- [ ] Replace shell-owned MVP stubs with real app- or service-owned implementations where ownership is now clear.
- [ ] Add persistence for search indexes, workflow runs, webhook deliveries, and admin audit history.
- [ ] Add rollback-safe migrations and data backfill plans for newly stateful services.
- [ ] Lock final ownership boundaries for apps, services, packages, domains, and platform layers.

## Production rollout

- [ ] Add staging/prod rollout procedures for each promoted service.
- [ ] Add rollback procedures for shell/admin mutations and service changes.
- [ ] Add production-ready env/config handling for all promoted services.
- [ ] Add release checklists and deployment gates for control-plane APIs.
- [ ] Add post-deploy smoke tests for shell/admin/service flows.

## Operational maturity

- [ ] Add real SLOs for `identity`, `search`, `webhooks`, and `workflows`.
- [ ] Add incident runbooks and escalation paths for each promoted service.
- [ ] Add durable audit trails for operator actions and sensitive admin mutations.
- [ ] Add recovery procedures for failed workflow runs, webhook delivery backlogs, and degraded search state.
- [ ] Add production-ready alert tuning so the services are supportable at runtime.

## Testing and confidence

- [ ] Add broader E2E coverage across shell, admin, services, and permission flows.
- [ ] Add persistence and migration tests for newly stateful services.
- [ ] Add failure-mode tests around rollout, rollback, and partial-service degradation.
- [ ] Add audit-log verification for admin actions.
- [ ] Add contract stability tests for externalized service APIs.

## Cleanup of temporary migration layers

- [ ] Remove temporary compatibility layers used only during repo migration.
- [ ] Remove placeholder implementations once durable service-backed replacements exist.
- [ ] Remove shell-owned logic that now belongs to a stable service owner.
- [ ] Delete clearly obsolete docs, task stubs, and transitional repo maps.
- [ ] Re-run and refresh `REPO_WORK_AUDIT.md` for the post-migration repo state.

## Exit criteria for Wave 4

- [ ] Control-plane state is durable and auditable.
- [ ] Promoted services run as real production-backed boundaries.
- [ ] Shell/admin behavior relies on stable service contracts rather than local transitional state.
- [ ] Ownership cutover is complete enough that transitional migration scaffolding can be removed.
- [ ] The repo is operating as a real long-lived system rather than a migration-heavy consolidation project.
