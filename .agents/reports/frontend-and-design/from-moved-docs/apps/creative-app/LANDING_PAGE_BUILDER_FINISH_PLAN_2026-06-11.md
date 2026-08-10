# Landing Page Builder Finish Plan

Status date: 2026-06-11

Scope: finish the Creative landing page builder as a production client-launch surface. Production path stays `apps/creative-app`, with public serving through the existing App Shell/custom-hostname renderer path and Cloudflare for SaaS domain flow.

## Inputs Reviewed

Repo reports and checklists:

- `apps/creative-app/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`
- `.agents/apps/Creativescrolls/checklists/LANDING_PAGE_BUILDER_PRODUCTION_CHECKLIST.md`
- `.agents/reports/frontend-and-design/LANDING_PAGE_BUILDER_INDEX.md`
- `.agents/agents/.agent.creative/landing-page-builder-client-launch-research.md`
- `.agents/Scrolls/checklists/by-source/.agents/agents/.agent.creative/landing-page-builder-major-gaps-checklist.md`
- `.agents/apps/Creativescrolls/readiness/CREATIVE_LANDING_PAGE_DOMAIN_POLICY.md`
- `.agents/apps/Creativescrolls/checklists/CREATIVE_LANDING_PAGE_ANALYTICS_AND_CLEANUP_2026-06-09.md`
- `.agents/apps/Creativescrolls/reports/CREATIVE_PRODUCTION_READINESS_2026-06-08.md`
- `apps/creative-app/src/app/features/landing-page-builder/clientSuccessSites/README.md`

Current source spot-check:

- Builder source: `apps/creative-app/src/app/features/landing-page-builder/`
- Public renderer: `apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.tsx`
- Publish e2e: `apps/app-shell-app/platform-ops/scripts/e2e/creative-publish.spec.ts`
- Creative launch gate: `services/App-Shell/platform/app-registry/apps.yml`
- Creative route readiness: `apps/creative-app/src/app/route-registry.ts`

External research:

- G2 landing page builder category: https://www.g2.com/categories/landing-page-builders
- Capterra Leadpages reviews/features: https://www.capterra.com/p/203635/Leadpages/
- Unbounce: https://unbounce.com/
- Instapage features: https://instapage.com/en/features
- HubSpot landing pages: https://www.hubspot.com/products/marketing/landing-pages
- Landingi EventTracker and A/B testing: https://landingi.com/product/eventtracker/ and https://landingi.com/product/ab-testing/
- Framer landing pages: https://www.framer.com/solutions/landing-pages/
- Leadpages product: https://leadpages.com/product

## Current Read

The builder is no longer a mock. Backend-backed projects, asset records, templates, publish/domain records, Cloudflare-for-SaaS state, public custom-host lookup, public renderer, analytics pixel mounting, client-success-site import, and a mocked publish e2e all exist in source.

The finish gap is runtime credibility and conversion usefulness:

- The production checklist and later addendum agree that real DNS/Cloudflare/cert proof is still blocked or unproven.
- The public renderer is newer than the app-local checklist and now handles the builder element set, responsive CSS, asset keys, custom values, and analytics element ids in source, but browser screenshot parity is still not proven.
- Creative itself is still disabled in the App Shell app registry, and `/creative/landing-pages` remains marked preview in route metadata.
- The current builder can publish pages, but it does not yet give a non-technical user the complete loop users expect: capture leads, set SEO/social metadata, prove mobile/public render, see conversion performance, and recover/rollback safely.

## What Users Want

User-facing landing page builders are judged on speed to launch without engineering, not on editor depth alone. G2 describes the category around drag-and-drop/WYSIWYG creation, templates, publishing without developer/IT help, control over forms, media, HTML, custom domains, and integrations to CRM/marketing/email systems.

Recent review and vendor patterns converge on the same expectations:

- Fast non-technical creation: simple drag/drop, templates, real-time editing, good defaults, and low learning curve.
- Reliable publishing: hosted page, custom domain, SSL, domain status, and clear failure messages.
- Lead capture: form builder, thank-you/redirect behavior, CRM/contact routing, and submission visibility.
- Conversion feedback: analytics, event/click/form tracking, A/B testing, and winner publishing.
- SEO and trust: page title, meta description, OG/social image, mobile responsiveness, accessibility, performance, SSL, custom domain.
- Client workflow: preview links, review/approval, roles, audit logs, and version/rollback.
- Modern uplift: AI page/copy generation, personalization, reusable blocks/brand kits, integrations, and automated tracking with minimal setup.

## P0 - Must Finish Before Production Launch

These are blockers for a paying client using the builder without support.

1. Prove the publish-to-live path with real infrastructure.
   - Confirm chat-gateway writes and App Shell reads `creative_landing_page_projects` from the same staging/prod Postgres.
   - Configure Cloudflare for SaaS staging credentials and a real client-style subdomain.
   - Exercise add domain, DNS validation, SSL active, publish, live render, analytics event, unpublish, and fallback.
   - Acceptance evidence: public HTTPS 200 on the custom hostname, visible rendered builder content, active Cloudflare hostname/SSL states in the publish UI/backend state, and fallback after unpublish.

2. Add the production lead-capture block and submission path.
   - Builder element: form block with fields, validation, thank-you state, redirect option, hidden UTM fields, and spam/rate-limit protections.
   - Public renderer: render the form safely on custom-host pages.
   - Backend: create submission endpoint and persistence/routing into CRM/contact records or approved destinations.
   - Acceptance evidence: anonymous public form submit creates a tenant-scoped lead/submission record and shows the configured success state.

3. Add SEO/social metadata and pre-publish validation.
   - Project/page fields: title, meta description, OG title, OG description, OG image, favicon, canonical URL, noindex, slug/domain selection.
   - Publish gate: block publish until required metadata, mobile preview check, form destination, and domain readiness pass.
   - Acceptance evidence: live page HTML has expected metadata, no unsafe user HTML/scripts, and the UI explains every blocking validation.

4. Finish public-render parity proof.
   - Keep source renderer parity for all element types, then add a screenshot harness comparing builder preview and public render on desktop and mobile.
   - Include hero, navbar, image/background asset keys, features, CTA, pricing, FAQ, gallery, legal, footer, custom values, responsive styles, and animations.
   - Acceptance evidence: Playwright screenshots saved for desktop/mobile with no major layout regressions, missing assets, text overlap, or blank render.

5. Prove security and tenant boundaries.
   - Authenticated CRUD: project create/read/update/delete, asset operations, publish/domain actions.
   - Public access: only published pages and allowed public assets are reachable anonymously.
   - Tenant isolation: tenant A cannot read, mutate, publish, verify, or serve tenant B records.
   - Acceptance evidence: backend tests plus authenticated browser/API proof for allowed and denied paths.

6. Make local and CI verification meaningful.
   - Fix creative direct type-check setup so `bun run --cwd apps/creative-app/src/app check-types` fails on real code issues, not tsconfig wiring.
   - Keep `bun run test:e2e:creative:publish` green for mocked frontend flow.
   - Add a real-staging e2e lane separate from the mocked Cloudflare spec.
   - Acceptance evidence: type check, focused builder tests, mocked publish e2e, backend Creative tests, and staging publish proof are all recorded in this checklist or successor checklist.

7. Clear launch gates only after proof.
   - Promote `/creative/landing-pages` out of preview only after P0 proof.
   - Flip `services/App-Shell/platform/app-registry/apps.yml` `creative.enabled` only after the v0.1 launch gate has runtime evidence.

### P0 Implementation Pass - 2026-06-11

Source status: partial P0 source closure only. Do not treat this as production launch closure because real staging/prod DNS, Cloudflare, public HTTPS, database rows, authenticated browser proof, tenant-boundary proof, and screenshot parity proof are still not attached.

Completed locally:

- Lead-capture block source path:
  - Added a first-class `form`/`Lead Form` builder element with production-safe defaults for name, email, message, destination, honeypot, success message, and redirect configuration.
  - Added builder/editor rendering and sidebar editing for form title, subtitle, submit label, success message, redirect URL, and destination.
  - Added public renderer form markup with safe React-rendered fields, hidden honeypot, success-status region, and `data-creative-lead-form` ownership marker.
  - Added `CreativeLeadFormEnhancer` so explicit public form submissions post `lander.form_submit` to the existing `/backend/tracking/pixel/events` path and show the configured success state.
  - Updated the consent-gated passive tracking pixel to skip managed creative lead forms so enabled analytics does not double-submit the same form event.
- SEO/social metadata source path:
  - Added `seoMetadata` to the creative TypeScript contract, Kotlin write/read payload models, backend raw-payload serialization, and builder project storage.
  - Added a toolbar SEO modal for title, description, slug, canonical URL, OG title/description/image, favicon, and noindex.
  - Updated public metadata generation to read `seoMetadata` from the creative project payload and emit title, description, robots, canonical, favicon, OG, and Twitter metadata.
- Pre-publish source gate:
  - Added `validateProjectForPublish(project)` to require SEO title, SEO description, URL-safe slug, a lead form block, form destination, email field, valid canonical URL when present, and no `<script>`/`javascript:` values.
  - Publish and republish now validate the saved backend project before sending the backend publish request.
  - Publish dropdown now shows the same readiness issues alongside domain state.

Still open against P0 acceptance:

- Real Cloudflare for SaaS staging/prod proof is not done: no public HTTPS 200, DNS validation, SSL active state, publish, analytics, unpublish, or fallback proof was produced in this pass.
- Lead capture now has local backend service/repository proof for tenant attribution, `crm_lander_pixel_events`, CRM contact/activity, `crm_forms_and_surveys`, and `crm_form_submissions` writes through the existing App Shell tracking endpoint. It still needs live anonymous browser submission proof with actual staging/prod database rows.
- Pre-publish mobile-preview proof is not complete; the source gate covers metadata/form/script checks but does not prove desktop/mobile visual readiness.
- Public-render parity screenshot harness is still not complete.
- Tenant-boundary proof remains incomplete beyond existing source/test coverage.
- Launch gates remain intentionally unchanged: Creative is still not promoted out of preview and the app registry gate should remain closed until runtime evidence is attached.

Verification completed in this pass:

- PASS `bun test apps/creative-app/src/app/project-storage.persistence-smoke.test.ts apps/creative-app/src/app/publish-dropdown.smoke.test.ts` as part of the grouped run below.
- PASS `bun test libraries/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx`.
- PASS `bun test apps/customer-success-app/Active/wa-aas/src/app/publishing-pages.test.tsx`.
- PASS `bun run --cwd apps/creative-app/src/app check-types`.
- PASS `bun run --cwd libraries/platform/public-ui check-types`.
- PASS `services/chat/chat-gateway/gradlew compileKotlin`.

Verification blocked or not clean:

- `bun test apps/creative-app/src/app/creative-ga-happy-path-workflows.test.ts` could not run from repo root or the creative app cwd because Bun did not resolve the workspace alias `@wa-aas/creative-contracts/api-contract` for that test file. The creative app TypeScript check did cover the edited test source.
- `bun run --cwd apps/customer-success-app/Active/wa-aas check-types` failed before source checking because its `tsconfig.json` includes missing generated `.next/types/**` files.
- Earlier broad chat-gateway test attempts failed before reaching the selected creative test because unrelated `app-shell` test compilation was stale for `outboxRelayEnabled`, `outboxRelayTopicSuffix`, and `outboxRelayConsumerPollTimeoutMs` constructor parameters. The narrower module-local `:test` command in the P1 pass below reached and passed the creative repository test.

### P0 Lead-Capture Backend Proof - 2026-06-11

Source status: local backend proof improved for the public Creative form submit path. This does not close the real-host runtime requirement, but it removes the previous "tracking pixel only" ambiguity from the source-controlled path.

Completed locally:

- Tightened anonymous Creative lander attribution in `LanderPixelTrackingRepository.resolveCreativeLanderScope` so public custom-host events are tenant-attributed only when the Creative project is published, the domain is published, and Cloudflare hostname plus SSL states are active.
- Added App Shell tracking proof that an anonymous `lander.form_submit` from a Creative custom hostname resolves organization/workspace/project scope, creates or matches a CRM lead contact, writes `crm_lander_pixel_events`, records a `crm_contact_activities` form-submitted activity, upserts `crm_forms_and_surveys`, and upserts `crm_form_submissions`.
- Updated stale App Shell workflow/finance/scheduling test fixtures for the current `TemporalConfiguration` relay fields so the focused app-shell backend test slice compiles again.

Verification completed:

- PASS `./gradlew --no-daemon --no-build-cache -Dorg.gradle.parallel=false -Dkotlin.compiler.execution.strategy=in-process -Dkotlin.incremental=false -Dksp.incremental=false :app-shell:test --tests chat.gateway.tracking.LanderPixelTrackingServiceTest` from `services/chat/chat-gateway`.

Still open against P0 acceptance:

- Live anonymous browser submission on a real published custom hostname still needs proof.
- Actual staging/prod row evidence is still required for `crm_lander_pixel_events`, CRM contact/activity, `crm_forms_and_surveys`, and `crm_form_submissions`.
- Real Cloudflare for SaaS DNS/SSL/publish/unpublish/fallback proof remains open.

## P1 - Make It Client-Friendly And Operationally Useful

These are not all hard launch blockers, but they materially affect whether clients will keep using the builder.

1. Guided first-run setup.
   - Goal, industry, audience, offer, brand kit, form destination, tracking choice, and template/site import.
   - Use the existing client-success import path as a starter flow, not only a hidden utility.

2. Clear page/project lifecycle.
   - Draft, preview, published, unpublished, changed-since-publish, failed, and archived states.
   - Version history and rollback to a previous published revision, not just republish/unpublish.
   - Conflict handling for multiple tabs/users.

3. Client review workflow.
   - Shareable preview links for unpublished work.
   - Viewer/commenter/editor/publisher roles.
   - Comment or approval status attached to page/section/element where practical.

4. Builder usability polish.
   - Stronger empty states, template preview desktop/mobile before apply, selected-element breadcrumbs, section add/duplicate/hide/lock/reorder controls, and responsive style copy/reset tools.
   - Finish keyboard and screen-reader browser proof across drawers, modals, panels, toolbar, and publish controls.

5. Per-lander analytics surface.
   - Page views, CTA clicks, form starts, form submits, conversion rate, referrer/source, UTM, device, and top element interactions.
   - Connect `creative_conversion_events` definitions to `crm_lander_pixel_events`.
   - Suppress or label preview-route analytics so pre-publish noise does not pollute reporting.

6. Safe tracking and integrations.
   - GA4, Meta Pixel, approved custom scripts, webhooks/Zapier-style destinations, CRM lead routing, and email notifications.
   - Secret-safe storage and clear warnings for third-party script risk.

7. Template and content quality.
   - Expand niche/use-case templates where the product already has marketing playbooks.
   - Add form-ready lead-gen templates, not just page layouts.
   - Audit sample media and placeholder helper copy before GA.

### P1 Implementation Pass - 2026-06-11

Source status: partial P1 source closure for the builder operations layer and backend review enforcement. Do not treat this as full P1 completion because browser proof, authenticated runtime proof, real analytics row/query proof, public review-page proof, and staging/public-host evidence are still not attached.

Completed locally:

- Added durable `launchOperations` project payload state for guided setup, lifecycle, version history, review, analytics, integrations, and template-quality metadata.
- Threaded `launchOperations` through project storage, creative TypeScript contracts, chat-gateway Kotlin write/read models, and creative repository payload serialization.
- Added a toolbar `Launch Ops` workflow that exposes first-run setup, lifecycle state, conflict policy, version capture/rollback, client preview/review fields, per-lander analytics configuration, CRM pixel event mappings, integration status, third-party script warnings, and template-quality checks.
- Added version snapshot and rollback helpers in `BuilderContext`; rollback restores the selected saved page/elements/pages/design tokens/custom values/assets and marks the lifecycle changed since publish.
- Connected analytics definitions to `crm_lander_pixel_events` mapping defaults, including `form_submit -> crm_lander_pixel_events.form_submit`, and added a preview traffic policy flag so pre-publish noise can be labelled or suppressed.
- Added selected-element breadcrumbs plus hide/show, lock/unlock, duplicate, and deselect controls in the properties panel.
- Added public preview-token review API contracts and chat-gateway routes for unpublished landing page project review access.
- Enforced viewer/commenter/editor/publisher role ceilings from `launchOperations.review.defaultRole`, with commenter-plus comment writes and publisher-only approval.
- Persisted review comments and approval status back into `launchOperations.review`, using a scoped token update bound to the selected organization/workspace/project row.
- Strengthened generated review preview tokens to prefer `crypto.randomUUID()` when available.

Still open against full P1 acceptance:

- Guided setup and Launch Ops need browser proof for create/import, edit, save, reload, and backend round-trip in a running authenticated app.
- Client review now has source-tested backend token, role, comment, and approval enforcement, but no public browser route/runtime proof is attached yet.
- Per-lander analytics is a configuration and UI surface only in this pass; real reporting queries/rows from `crm_lander_pixel_events` are not proven.
- Safe integrations are represented as status/destination metadata with custom-script warnings, but secret-safe credential storage and actual GA4/Meta/webhook/CRM/email delivery proof remain open.
- Conflict handling stores a policy and lifecycle metadata; real multi-user/tab conflict detection is not proven.
- Template quality checks are captured in the Launch Ops workflow, but desktop/mobile template preview-before-apply and sample-media audit proof remain open.
- Keyboard, screen-reader, and responsive browser proof across the new modal, toolbar, properties panel, publish controls, and drawers remains open.

Verification completed in this pass:

- PASS `bun test apps/creative-app/src/app/landing-page-builder-p1-ops.smoke.test.ts`.
- PASS `bun run --cwd apps/creative-app/src/app check-types`.
- PASS `bun test apps/creative-app/src/app/project-storage.persistence-smoke.test.ts apps/creative-app/src/app/landing-page-project-repository.smoke.test.ts apps/creative-app/src/app/landing-page-builder-p1-ops.smoke.test.ts`.
- PASS `services/chat/chat-gateway/gradlew --no-daemon :test --tests chat.gateway.creative.CreativeLandingPageProjectRepositoryTest` from `services/chat/chat-gateway` in 4m 23s.
- PASS `bun test libraries/contracts/creative/src/index.test.ts apps/creative-app/src/app/landing-page-builder-p1-ops.smoke.test.ts`.
- PASS `bun run --cwd libraries/contracts/creative check-types`.
- PASS `./gradlew --no-daemon :test --tests chat.gateway.creative.CreativeLandingPageReviewServiceTest --tests chat.gateway.creative.CreativeLandingPageProjectRepositoryTest` from `services/chat/chat-gateway` in 6m 40s.

Verification blocked or not clean:

- `bun test apps/creative-app/src/app/creative-api-contract.test.ts` remains blocked by Bun workspace alias resolution for `@wa-aas/creative-contracts/api-contract`; the edited source is still covered by the Creative app and creative-contracts type-checks above.

## P2 - Competitive Parity And Growth Features

These are valuable after the core publish and lead loop is dependable.

1. A/B and A/B/x testing.
   - Variants, traffic split, start/stop, statistical guardrails, winner selection, and one-click winner publish.

2. AI-assisted creation and optimization.
   - Generate page from brief, improve headlines/CTAs/sections, generate SEO title/meta, and suggest layout or offer improvements.

3. Personalization and dynamic content.
   - Dynamic text replacement by UTM/ad keyword, CRM-segment personalization, reusable approved sections, brand kits, and locked components.

4. Advanced interactions.
   - Hover/scroll interactions, sticky bars, alert bars, popups, countdowns, and reduced-motion-safe animation controls.

5. CMS and localization.
   - Collections/repeating lists, multilingual variants, locale-specific SEO, and translation workflow.

6. Commerce and booking blocks.
   - Checkout/payment and calendar booking blocks only after legal, finance, security, and integration ownership are defined.

7. Design-model expansion.
   - Consider freeform/Figma-like canvas only if the product explicitly wants Framer/Webflow parity. The current stack is better positioned as Webflow-lite/Carrd-plus until P0/P1 are stable.

### P2 Implementation Pass - 2026-06-11

Source status: complete for durable P2 builder, source-of-truth, and public-renderer support. Runtime GA closure still depends on the P0/P1 proof targets above.

- A/B and A/B/x testing: implemented durable experiment state, traffic normalization, guardrails, winner selection, Growth panel controls, and public renderer experiment page selection.
- AI-assisted creation and optimization: implemented brief-to-page suggestion state and Growth panel draft generation for hero, features, CTA, FAQ, and SEO suggestion fields.
- Personalization and dynamic content: implemented UTM, CRM, and ad-keyword personalization rule state, custom-value token hookup, and public renderer personalization from payload context or query string.
- Advanced interactions: implemented alert bar, popup, and countdown elements with reduced-motion-safe tracking in growth state plus editor and public render support.
- CMS and localization: implemented collection and locale-switcher elements plus locale and collection growth state.
- Commerce and booking blocks: implemented booking and checkout blocks with legal, finance, security, and integration owner guardrails in growth state.
- Design-model expansion: implemented the explicit structured-section-first design decision and keeps freeform canvas deferred until P0/P1 are stable.

Source evidence:

- `growthFeatures.ts`, `GrowthPanel.tsx`, `types.ts`, `BuilderContext.tsx`, `ComponentPanel.tsx`, and `ElementRenderer.tsx`.
- `projectStorage.ts`, `projectManager/types.ts`, creative contract records, chat-gateway Creative models, and chat-gateway Creative repositories.
- `CreativeLandingPageRenderer.tsx` for public experiment variant selection, personalization, and P2 block rendering.
- Focused tests: `landing-page-growth-features.test.ts`, `project-storage.persistence-smoke.test.ts`, `CreativeLandingPageRenderer.test.tsx`, creative contract tests, and the updated chat-gateway repository test source.

Verification completed:

- PASS `bun test apps/creative-app/src/app/landing-page-growth-features.test.ts apps/creative-app/src/app/project-storage.persistence-smoke.test.ts`.
- PASS `bun test apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx apps/app-shell-app/contracts/creative/src/index.test.ts`.
- PASS `bun run --cwd apps/creative-app/src/app check-types`.
- PASS `bun run --cwd apps/app-shell-app/platform/public-ui check-types`.
- PASS `bun run build -- --dry-run --scope profile:creative`.
- PASS `services/chat/chat-gateway/gradlew --no-daemon --no-watch-fs :test --tests chat.gateway.creative.CreativeLandingPageProjectRepositoryTest` after fixing the unrelated stale `ProjectWorkflowService` constructor call in `PostgresProjectWorkflowRepositoryTest`.
- BROADER SUITE NOT CLEAN: `bun run --cwd apps/creative-app/src/app test` and `bun run --cwd apps/app-shell-app/platform/public-ui test` still fail on unrelated existing module/path/proof issues outside this P2 pass, while the focused P2 tests above pass.

## Verification Commands And Proof Targets

Run after implementation, not as a substitute for runtime proof:

```bash
bun run --cwd apps/creative-app/src/app check-types
bun run --cwd apps/creative-app/src/app test
bun run test:e2e:creative:publish
bun run build -- --dry-run --scope profile:creative
```

Runtime proof required for closure:

- Authenticated browser video/screenshots for create, edit, save, reload, asset upload, form setup, metadata setup, add domain, verify, publish, open live, submit form, view analytics, unpublish.
- Public `curl -I` and browser proof for the custom hostname.
- Database evidence for project, publish state, domain status, asset references, form submission, and analytics rows.
- Negative-path proof for unauthorized, unpaid, wrong-tenant, unpublished, SSL-pending, and deleted-domain access.

## Do Not Close Until

- A non-technical user can create or import a landing page, configure the offer/form/SEO/domain, publish it, see it live, collect a lead, and confirm basic performance without developer help.
- Public render, assets, metadata, forms, analytics, Cloudflare status, and unpublish fallback are proven on a real hostname.
- Launch gates are flipped only after the evidence is attached to the checklist or a successor verification report.
