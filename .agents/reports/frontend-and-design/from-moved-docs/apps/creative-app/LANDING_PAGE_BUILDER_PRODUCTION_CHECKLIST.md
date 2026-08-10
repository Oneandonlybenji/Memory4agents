# Landing Page Builder Production Checklist

Status legend:
- `[done]` Implemented in source in the current worktree.
- `[verify]` Implemented enough to exercise, but still needs runtime/staging proof.
- `[todo]` Meaningful implementation or test work remains before production-ready is credible.

Last updated from current worktree inspection on 2026-06-15.

## Current Read

- The builder is past prototype stage: project persistence, runtime templates, asset records, editor state, publish state, Cloudflare-backed domain provisioning, and a public custom-host render path are now in source.
- The remaining launch risk is not basic editor functionality. It is public-render parity, real domain/runtime proof, stronger automated coverage, live lead-capture database proof, and browser/runtime proof for the client launch workflow.
- P1 client-review enforcement now exists in source: public preview-token routes resolve unpublished projects, enforce viewer/commenter/editor/publisher role ceilings, allow commenter-plus comments, require publisher approval, and persist comments/approval state back into `launchOperations.review`.
- P0 lead-capture backend proof now exists for the App Shell tracking path: anonymous Creative custom-host form submits are source-tested through tenant attribution, CRM contact/activity, `crm_lander_pixel_events`, `crm_forms_and_surveys`, and `crm_form_submissions`; public-form spam/rate protection is source-tested for honeypot, bot, and repeated visitor blocking; public-form thank-you, redirect, validation, and failure recovery are Chromium-smoke-tested. Live custom-host submission and staging/prod row proof remain open.
- Public-render source parity is stronger than the 2026-06-11 read: the App Shell renderer now has SSR coverage for the current builder element set, custom values, responsive CSS, asset record keys/background asset record keys, private asset filtering, design tokens, experiment variant selection, personalization, and P2 growth blocks. Local editor/public screenshot parity now covers every supported public renderer element family across desktop/tablet/mobile; custom-host staging proof remains open.
- Treat `[verify]` items as launch blockers until proven in browser/staging, not as polish.

## P1 Client Operations Layer

- `[done]` Project payloads now carry durable launch operations metadata for guided setup, lifecycle, version history, review, analytics, integrations, and template-quality checks.
- `[done]` Builder storage, creative contracts, chat-gateway write/read models, and repository payload serialization include `launchOperations`.
- `[done]` The toolbar exposes a Launch Ops workflow for setup, lifecycle, version capture/rollback, preview/review metadata, analytics mappings, integration status, and template QA.
- `[done]` Selected-element breadcrumbs plus hide/show, lock/unlock, duplicate, and deselect controls are present in the properties panel.
- `[verify]` Launch Ops create/import, save, reload, and backend round-trip need authenticated browser proof.
- `[verify]` Version rollback is implemented in builder state, but needs browser proof across published/changed-since-publish flows.
- `[verify]` Analytics mappings connect definitions to `crm_lander_pixel_events`, but real per-lander reporting rows and queries remain unproven.
- `[verify]` Client-review preview-token backend routes now enforce viewer/commenter/editor/publisher role ceilings plus comment and approval authorization; needs public browser/runtime proof.
- `[todo]` Prove keyboard, screen-reader, responsive, and modal/drawer behavior for the new operations workflow in browser.

## Builder Core

- `[done]` Builder projects persist to backend `creative_landing_page_projects` records.
- `[done]` Deep-link loading via `?project=` and route-driven preview via `?preview=1` are implemented.
- `[done]` Blank project creation produces a real page/current-page record.
- `[done]` Initial restore, project load, project list, and save paths have retry/error UI.
- `[done]` Autosave and dirty-state tracking cover page changes, viewport/zoom edits, undo/redo, responsive-style edits, and page switching.
- `[done]` Existing-project load, new-project creation, template application, page transitions, and preview transitions clear leaked transient editor state.
- `[verify]` Builder overlay accessibility now has source and partial Chromium proof for focus traps, dialog semantics, SEO modal focus wrapping/Escape close, and live-region announcements for asset and publish actions. Full desktop/mobile keyboard-only traversal and screen-reader verification remain open.
- `[todo]` Run full browser-level accessibility verification across desktop/mobile flows, including keyboard-only traversal and screen-reader announcements.
- `[todo]` Run a real browser pass for text editing, selection, layers, drag/drop, undo/redo, page switching, and mobile drawer behavior.

## Templates And Design Tokens

- `[done]` Builder templates are runtime-backed instead of relying on the old local mega-catalog.
- `[done]` Template modal has degraded-runtime, empty-state, refresh, and retry behavior.
- `[done]` Design-token cloning avoids shared nested references for blank pages, duplicated pages, new projects, and token preset/reset flows.
- `[verify]` Runtime template loading and token editing need proof with real backend template data.
- `[todo]` Confirm public-rendered pages receive enough token styling to match editor preview, not just default public CSS.

## Projects And Inventory

- `[done]` `/creative/landing-pages` reads backend project inventory instead of mock management state.
- `[done]` Inventory create/duplicate/edit/view actions route to concrete builder project records.
- `[done]` Inventory-side project creation writes the same normalized project shape as the builder.
- `[done]` Project import sanitizes ids/timestamps/publish state and does not carry stale live metadata.
- `[done]` Project import/delete/load/save error handling preserves backend errors.
- `[verify]` Deep-link and inventory routing behavior is source-backed but still needs authenticated browser proof.
- `[todo]` Add integration coverage for tenant-isolated project list/read/write/delete across organizations/workspaces.

## Assets

- `[done]` Asset uploads and remote assets are validated for protocol, type, size, and dimensions.
- `[done]` Builder-managed assets persist Creative asset record keys alongside URLs.
- `[done]` Editor preview/export paths resolve asset URLs through Creative record keys when available.
- `[done]` Asset previews have retry/fallback UI, and referenced assets cannot be deleted from the library while still in use.
- `[verify]` Published/live asset delivery is not proven end-to-end.
- `[done]` Public creative renderer resolves `assetRecordKey`/`creativeAssetRecordKey`/`recordKey` and `backgroundAssetRecordKey`, and filters private backend asset download URLs from public HTML.
- `[todo]` Prove unauthenticated public asset access rules against the real render target.

## Publish / Domains

- `[done]` Publish state, domain management, republish, and unpublish are backend-backed.
- `[done]` Add-domain provisions a Cloudflare for SaaS custom hostname when Cloudflare is configured.
- `[done]` Verify/publish refresh Cloudflare hostname and SSL status instead of blindly marking verified.
- `[done]` Domain records persist Cloudflare custom hostname id, DNS target, ownership verification, SSL validation records, statuses, timestamps, and errors.
- `[done]` Delete-domain removes the Cloudflare custom hostname when configured.
- `[done]` Publish dropdown shows Cloudflare target, ownership/SSL validation records, active/pending/error states, last checked time, and errors.
- `[done]` Public custom-host lookup requires project published, domain published, Cloudflare hostname active, and SSL active.
- `[verify]` Cloudflare-backed add/verify/publish/unpublish still needs staging proof with actual DNS.
- `[done]` Backend unit tests cover Cloudflare custom hostname create/refresh/delete mapping, ownership metadata, validation record mapping, missing hostname ids, and foreign organization/project rejection.
- `[done]` Backend publish-gating tests cover active hostname/SSL acceptance plus pending/error/missing/foreign domain rejection before live-state writes.
- `[done]` Generic project create/update preserves server-owned publish state and cannot forge live custom-host state from client-supplied `publishState` payloads.
- `[done]` Public lookup tests cover creative project success, unpublished fallback, inactive-domain fallback, SSL-pending fallback, deleted-domain fallback, no-match fallback, and legacy custom-domain organization/workspace joins.
- `[done]` Unpublish semantics are source-locked as "remove live mapping, keep attached Cloudflare hostname"; the focused backend test asserts no Cloudflare delete and moves published domains back to verified.
- `[todo]` Add optional preview-token/share route for unpublished creative-builder share previews if product requires pre-publish client review links.

## Public Rendering

- `[done]` Custom-host public rendering can return creative-builder project payloads through the existing published-preview DTO.
- `[done]` `PublicSitePreviewPage` switches `templateId: "creative-landing-page-builder"` to a creative payload renderer while leaving CRM previews on the old renderer.
- `[verify]` The current public creative renderer is a launchable proof path, not full editor parity.
- `[verify]` Public renderer source branches and SSR tests cover the current element set, including `legal`, gallery, navbar, collection, locale switcher, booking, checkout, popup, alert bar, countdown, form, CTA, testimonial, pricing, stats, team, logocloud, spacer, divider, and container. Local browser parity now covers every supported public renderer element family; custom-host staging still needs wider visual proof.
- `[done]` Public renderer source/tests now cover navbar links saved as strings, gallery images saved as strings or asset records, button/CTA href aliases, section defaults, and nested children. Representative browser parity now covers shared prop shapes across every supported public renderer element family, including form action/name wiring, CTA/pricing href preservation, locale hrefs, and structural element geometry.
- `[done]` Public renderer emits responsive CSS and compact fallback padding for breakpoints, with desktop/tablet/mobile screenshot proof for representative editor/public payloads.
- `[verify]` Public renderer applies custom value replacement and personalization context. Staging/public-host proof remains open.
- `[verify]` Public renderer preserves background images, gradients, object-fit, key layout styles, nested children, and design-token CSS variables in SSR proof. Local visual screenshot parity now covers every supported public renderer element family; custom-host/staging visual proof remains open.
- `[done]` Public renderer tests render representative builder payloads with hero, navbar, features, image, CTA, FAQ, footer, legal, custom values, responsive styles, asset record references, private asset filtering, and P2 growth blocks.
- `[done]` Public renderer Chromium smoke renders a published builder payload with custom-value text, CTA link, asset-record image and background resolution, design-token color, mobile responsive padding, and text styles.
- `[done]` Local editor/public screenshot parity smoke captures and compares every supported public renderer element family on desktop, tablet, and mobile: heading, text, button, image, spacer, divider, alert bar, popup, countdown, booking, checkout, collection, locale switcher, container, navbar, hero, features, form, CTA, testimonial, pricing, FAQ, stats, team, gallery, logocloud, footer, and legal.
- `[done]` Public managed lead forms now include client-side honeypot suppression and explicit honeypot metadata, while the backend traffic guard blocks honeypot, bot, and repeated visitor submissions before persistence.
- `[done]` Public lead-form thank-you and redirect handling is browser-smoke tested in Chromium for inline success, configured redirect, validation errors, and network failure recovery.
- `[verify]` Extend screenshot parity from the local full-element smoke to custom-host staging pages.

## Export

- `[done]` HTML/React/JSON export resolves builder-managed assets through the shared asset resolver.
- `[done]` Export recurses through nested builder children instead of dropping container content.
- `[done]` Export sanitizes page titles, component names, filenames, heading tags, HTML style attributes, and user text/alt content.
- `[done]` Generated HTML and React exports now have Chromium runtime proof; React output is bundled as the generated JSX module and mounted in a real React consumer before assertions.
- `[done]` Export browser smoke opens generated HTML and generated React output in Chromium and verifies representative heading text, paragraph text, and asset-record-key image output.

## Demo / Placeholder Content

- `[done]` Major production-facing demo copy and fake-brand placeholders were removed from default builder content.
- `[done]` Obvious browser-native `confirm()`/`alert()` usage in core builder flows has been replaced with in-product UI.
- `[verify]` Lower-priority sample media/search surfaces still need a manual product-readiness pass.
- `[todo]` Review image search placeholder sources in `PropertiesPanel` and decide whether they stay, become asset-library backed, or are removed before GA.

## Automated Verification

- `[done]` Focused contract smoke tests exist for builder route ownership, project persistence, publish dropdown wiring, exports, responsive styles, templates, assets, and inventory.
- `[done]` Recent verification passed for backend Kotlin compile/test slices, public UI type check/test, front-end type check, creative contracts type check, and selected creative contract/API tests.
- `[done]` P1 operations verification passed: `bun test apps/creative-app/src/app/landing-page-builder-p1-ops.smoke.test.ts`, grouped creative persistence smoke tests, `bun run --cwd apps/creative-app/src/app check-types`, and `services/chat/chat-gateway/gradlew --no-daemon :test --tests chat.gateway.creative.CreativeLandingPageProjectRepositoryTest`.
- `[done]` P1 review enforcement verification passed: `bun test libraries/contracts/creative/src/index.test.ts apps/creative-app/src/app/landing-page-builder-p1-ops.smoke.test.ts`, `bun run --cwd apps/creative-app/src/app check-types`, `bun run --cwd libraries/contracts/creative check-types`, and `./gradlew --no-daemon :test --tests chat.gateway.creative.CreativeLandingPageReviewServiceTest --tests chat.gateway.creative.CreativeLandingPageProjectRepositoryTest` from `services/chat/chat-gateway`.
- `[done]` P0 lead-capture backend proof passed: `./gradlew --no-daemon --no-build-cache -Dorg.gradle.parallel=false -Dkotlin.compiler.execution.strategy=in-process -Dkotlin.incremental=false -Dksp.incremental=false :app-shell:test --tests chat.gateway.tracking.LanderPixelTrackingServiceTest` from `services/chat/chat-gateway`.
- `[done]` Public renderer source proof is covered by `bun test apps/app-shell-app/platform/public-ui/src/CreativeLandingPageRenderer.test.tsx`.
- `[done]` Public renderer browser proof passed on 2026-06-15: `bun test apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLandingPageRenderer.browser.test.tsx` (`1 pass`, `0 fail`, `11 expect() calls`, `21.27s`) and `bun run --cwd apps/app-shell-app/platform/public-ui check-types`. It renders a published Creative builder payload in Chromium and verifies custom-value text, CTA link, asset-record image/background resolution, design-token color, mobile responsive padding, and text styling.
- `[done]` Editor/public screenshot parity proof passed on 2026-06-15: `bun test apps/creative-app/browser-smoke/BuilderPublicParity.browser.test.tsx` (`3 pass`, `0 fail`, `999 expect() calls`, `52.34s`), `bun run --cwd apps/creative-app/src/app check-types`, and `bun run --cwd apps/app-shell-app/platform/public-ui check-types`. Screenshot artifacts were written to `libraries/test-results/creative-landing-page-builder/parity/{desktop,tablet,mobile}/{editor-preview,public-render}.png`; the test compares editor preview and public render text, CTA, image, gallery image, simple element order, same-width preview frames, responsive heading padding, full element-family presence/geometry, and representative visible output for every supported public renderer element family across desktop/tablet/mobile. Public-render assertions cover `/book`, `/start`, `/nav`, `#alert-proof`, `#popup-proof`, `#booking-proof`, `#checkout-proof`, `/es`, `/cta-proof`, `#scale`, and lead-form `action="/backend/tracking/pixel/events"` plus the `email` field name.
- `[done]` Cloudflare/domain source proof passed on 2026-06-15: `./gradlew --no-daemon --no-watch-fs :test --tests chat.gateway.creative.CreativeCloudflareForSaasServiceTest` from `services/chat/chat-gateway` (`BUILD SUCCESSFUL in 7m 53s`, 12 tests in the target class).
- `[done]` Project publish-state forgery guard proof passed on 2026-06-15: `./gradlew --no-daemon --no-watch-fs :test --tests chat.gateway.creative.CreativeWriteRepositoryTest` from `services/chat/chat-gateway` (`BUILD SUCCESSFUL in 8m 59s`).
- `[done]` Public custom-host lookup source proof passed on 2026-06-15: `bun services/App-Shell/app-shell/scripts/test.mjs --tests "chat.gateway.frontend.FrontEndPreviewRepositoryTest"` (`BUILD SUCCESSFUL in 3m 36s`).
- `[done]` Public lead-form spam/rate protection source proof passed on 2026-06-15: `bun run --cwd apps/app-shell-app/platform/public-ui check-types` and `./gradlew --no-daemon --no-watch-fs :app-shell:test --tests chat.gateway.tracking.LanderPixelTrafficGuardTest --tests chat.gateway.tracking.LanderPixelTrackingServiceTest` from `services/chat/chat-gateway` (`BUILD SUCCESSFUL in 5m 47s`).
- `[done]` Public lead-form browser behavior proof passed on 2026-06-15: `bun test apps/app-shell-app/platform/public-ui/browser-smoke/CreativeLeadFormEnhancer.browser.test.tsx` (`4 pass`, `0 fail`, `24 expect() calls`, `20.85s`) and `bun run --cwd apps/app-shell-app/platform/public-ui check-types`.
- `[done]` Builder context/UI runtime smokes passed on 2026-06-15 in focused browser runs: `bun test apps/creative-app/browser-smoke/BuilderContext.browser.test.tsx` (`1 pass`, `0 fail`, `52 expect() calls`, `27.12s`) and `bun test apps/creative-app/browser-smoke/BuilderPaletteDrag.browser.test.tsx` (`1 pass`, `0 fail`, `2 expect() calls`, `24.97s`). They mount the real `BuilderProvider`, `Canvas` under the page's HTML5 `DndProvider`, `ComponentPanel`, `BreakpointControls`, `ProjectSeoModal`, `AssetLibraryModal`, `PublishDropdown`, and `ScreenReaderAnnouncer` in Chromium and prove add/update heading, undo, redo, responsive mobile style edits, responsive breakpoint/copy/reset controls, asset insertion, asset modal open/add-remote-URL/search/select behavior, polite live-region announcements for remote asset and publish actions, SEO modal field/checkbox/Escape-close/focus-wrap behavior, save/reload through project storage, publish controls open/add-domain/verify/publish/unpublish-confirmation/export-close behavior through deterministic publish-state storage, real canvas drag-handle reorder from heading/text to text/heading through React DnD, real component-panel Hero drag-add into the canvas, and preview-mode clearing of selected/hovered/inline-edit state; this also fixed the provider restore bug where a regenerated `initialPageId` reset blank state after builder actions.
- `[verify]` Mocked Creative publish Playwright coverage is partially repaired but not passed. On 2026-06-15, `apps/app-shell-app/platform-ops/scripts/e2e/creative-publish.spec.ts` was updated so its seeded project satisfies current publish readiness rules with SEO metadata and a tracking lead form containing an `email` field. The same pass removed the stale `@xyflow/react/dist/style.css` import from `apps/creative-app/src/style/app.css` and made `apps/app-shell-app/platform-ops/scripts/dev/dev-artifacts.mjs` skip missing wildcard workspace directories, which cleared earlier local startup blockers. Verification remains open: `apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts` first reached the browser and failed before the fixture repair because publish readiness blocked with missing SEO/form requirements; after the fixture repair, `env NODE_OPTIONS=--max-old-space-size=6144 apps/app-shell-app/src/app/node_modules/.bin/playwright test -c scripts/testing/playwright.creative-publish.config.ts` timed out waiting `240000ms` for the Playwright `config.webServer` after generated `.next` cache cleanup and again on a warmed-cache rerun.
- `[done]` Creative accessibility source proof passed on 2026-06-15: `bun test apps/creative-app/src/app/builder-accessibility.smoke.test.ts apps/creative-app/src/app/creative-accessibility-labels.smoke.test.ts apps/creative-app/src/app/creative-global-accessibility-css.test.ts` (`13 pass`, `0 fail`, `85 expect() calls`, `13.39s`).
- `[done]` Export HTML and React browser runtime proof passed on 2026-06-15: `bun test apps/creative-app/browser-smoke/BuilderExportRuntime.browser.test.tsx` (`1 pass`, `0 fail`, `20 expect() calls`, `16.29s`). It mounts the real `EnhancedExportModal`, reads the generated HTML export, opens that HTML in Chromium, switches the modal to React export, bundles the generated JSX as an imported component in a real React consumer, opens that consumer in Chromium, and verifies representative heading text, paragraph text, and asset-record-key image output in both render paths.
- `[verify]` Many builder tests are still source-string smoke tests; they guard drift but do not prove runtime behavior. Undo/redo, preview transition, responsive controls, asset modal/state, SEO modal/state, publish modal state, canvas drag-reorder, component-panel drag-add, and provider save/reload coverage now have Chromium runtime proof, but authenticated builder flows still need runtime assertions. Live Cloudflare/DNS staging proof remains open in the publish/domain rows.
- `[todo]` Replace/supplement source-string tests with runtime component/integration tests for critical builder flows.
- `[done]` Creative app direct type-check passed in the current worktree: `bun run --cwd apps/creative-app/src/app check-types`.
- `[verify]` Direct `bun test apps/creative-app/src/app/creative-api-contract.test.ts` remains blocked by Bun workspace alias resolution for `@wa-aas/creative-contracts/api-contract`; the edited contract source is covered by `bun run --cwd apps/creative-app/src/app check-types` and `bun run --cwd libraries/contracts/creative check-types`.
- `[todo]` Fix repo-level creative type-check blockers from dependent packages (`static-server`, `app-shell`) or isolate creative checks from unrelated failures.
- `[todo]` Finish the mocked Playwright flow: create project, edit, save, reload, add asset, add domain with mocked Cloudflare, verify, publish, open custom hostname, unpublish, fallback. Current blocker is Creative dev-server readiness timing out before tests start after the publishable fixture repair.

## Staging / Runtime Proof

- `[todo]` Run authenticated browser proof for project create/edit/save/load/delete.
- `[todo]` Run browser proof for template selection and design-token editing with real runtime template data.
- `[todo]` Run browser proof for asset upload/add/select/delete constraints.
- `[todo]` Run browser proof for publish/unpublish/republish and live open flows.
- `[todo]` Run Cloudflare staging proof with a real subdomain: add domain, create validation records, verify active/SSL active, publish, render, unpublish, confirm fallback.
- `[todo]` Run auth and tenant-isolation verification for project reads/writes and publish/domain actions.
- `[todo]` Run public unauthenticated access verification for published pages and assets.

## Practical Next Steps

1. Extend public-render screenshot parity from the local full-element smoke to custom-host staging pages.
2. Fix Creative Playwright dev-server readiness for `playwright.creative-publish.config.ts`, finish the mocked Cloudflare publish flow, then repeat in staging with real DNS.
3. Keep the creative app direct type-check in the local/CI verification path now that it passes in this worktree.
4. Do a browser visual/accessibility pass across desktop and mobile builder flows.

## Exit Criteria

- A user can create, edit, save, reopen, preview, publish, republish, and unpublish a landing page in a real browser without hidden recovery steps.
- A published landing page renders from the creative-builder payload on its custom hostname, loads public assets correctly, and matches editor preview closely enough for production.
- Cloudflare domain provisioning, verification, SSL status, publish gating, delete/unpublish behavior, and fallback behavior are covered by tests and proven in staging.
- Auth and tenant boundaries are proven for project reads/writes and publish/domain actions.
- Critical launch flows no longer rely primarily on source-string assertions.
