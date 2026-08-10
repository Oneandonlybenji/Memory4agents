# App Linkage Implementation Checklist

This checklist tracks the development-strategy work in `DEVELOPMENT_STRATEGY.md`.

## Active Rules

- [x] Keep implementation docs under `services/App-Shell/platform-ops`.
- [x] Treat `packages/libraries/*` as the normal cross-app import surface.
- [x] Treat existing sandbox and sibling-app imports as migration debt, not precedent.
- [x] Run focused verification before broad repo checks.

## Phase 1 - Guardrails

- [x] Align platform registry paths in `module-catalog.yml` to `services/App-Shell/platform/*`.
- [x] Add package-owned shell control-plane facades under `packages/libraries/platform/control-plane-services`.
- [x] Add a guard that prevents new sandbox or sibling-app bridge imports.
- [x] Wire that guard into `quality:shell`.
- [x] Add/update guard documentation in `services/sandbox/app-shell-guards/README.md`.

## Phase 2 - Contract Ownership

- [x] Move cross-app route metadata aliases out of app folders and into packages.
- [x] Replace `@wa-aas/projects-routes` app-source aliases with package-owned exports.
- [x] Replace product route metadata aliases with package-owned exports.
- [x] Replace finance route metadata aliases with package-owned exports.
- [x] Keep app route readiness tests pointed at package contracts.

## Phase 3 - Sandbox Bridge Retirement

- [ ] Inventory shell-visible sandbox bridges by owning app.
- [ ] Retire Product bridge imports by moving stable pages/models into `apps/product-app` or packages.
- [ ] Retire Customer Success bridge imports by moving lifecycle surfaces into `apps/customer-success` or packages.
- [ ] Retire CRM bridge imports that affect promoted production surfaces.
- [ ] Retire Creative bridge imports in the priority order documented by `apps/creative-app/PASS_1_INVENTORY.md`.
- [ ] Retire Finance `sandbox-finance` page re-exports or mark each as a named compatibility bridge.

## Phase 4 - Backend And Services

- [ ] Standardize generated or package-owned `/backend/*` clients.
- [x] Create a service verification runner from `service-workspace-catalog.ts`.
- [ ] Define the service-run adapter contract for dry-run/live safety, artifacts, audit events, and result envelopes.
- [ ] Classify service-local packages as Turbo workspaces or explicit local tools.

## Phase 5 - Broad Quality

- [ ] Make focused dev commands the default in onboarding docs.
- [ ] Resolve or explicitly exempt known repo-structure blockers.
- [ ] Make broad `quality:scripts:check` reliable after generated docs and repo-structure debt are clean.
