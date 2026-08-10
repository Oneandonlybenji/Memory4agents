# Lead Caravan Client Onboarding Sitemap And Reporting Checklist — 2026-07-29

Scope: add a public Lead Caravan sitemap card for client onboarding, expose several data-driven onboarding handoff forms, and improve the internal reporting sitemap entries without moving private reporting data onto the static site.

- [ ] Inspect the current Lead Caravan sitemap, form renderer, command registry, authenticated onboarding/reporting routes, and report-page fields before editing.
  Evidence: `sites/leadcarvan/src/pages/site-map.astro`, `sites/leadcarvan/src/components/DynamicForm.astro`, `apps/app-shell-app/platform/app-shell/src/registry/app-command-registry.json`, `apps/project-management-app/src/app/routes.ts`, `apps/project-management-app/src/app/project_mangement_components/reports/*`.

- [ ] Add a client-onboarding card to `/site-map` whose links are backed by real static routes and authenticated handoff targets.
  Evidence: pending.

- [ ] Add several data-driven client onboarding forms that preserve command intent and collect only visitor-safe intake data before routing into authenticated onboarding/workspace routes.
  Evidence: pending.

- [ ] Improve the internal reporting sitemap entries so labels and descriptions match the current EOD, weekly, and monthly report forms.
  Evidence: pending.

- [ ] Run the focused Lead Caravan verification and refresh generated static output.
  Evidence: pending.
