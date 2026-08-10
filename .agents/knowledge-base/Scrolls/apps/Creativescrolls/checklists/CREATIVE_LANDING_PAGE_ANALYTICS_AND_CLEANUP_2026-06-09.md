# Creative — Published-Lander Analytics Wiring + Cleanup (2026-06-09)

Tracks two source-tractable items from the Creative production end-to-end review:
landing-page conversion/analytics tracking on published pages, and cleanup debt.
Infrastructure/payments items from the broader review are **owner-action-blocked**
(Cloudflare/DNS/Postgres provisioning, payment-provider selection) and are out of
scope for this change — they cannot be satisfied from source.

## Context: what already existed

A complete first-party lander pixel pipeline already exists and is used by the
platform marketing pages (`wa-aas-home`, `wa-aas-pricing`):

- Client pixel `apps/app-shell-app/platform/public-ui/src/LanderTrackingPixel.tsx`
  → `POST /backend/tracking/pixel/events`.
- Ingest + storage in App-Shell: `LanderPixelTrackingController/Service/Repository`
  → `crm_lander_pixel_events` (+ CRM contact stitching, 180-day retention).
- Performance rollup `GET /backend/tracking/pixel/performance` →
  `apps/creative-app/src/app/pages/PixelSetupPage.tsx`.

The gap: **published creative landers never mounted the pixel**, and even if they
had, a custom-domain lander carries no session and no org/workspace query params,
so events could not be attributed to the owning tenant.

## Code-complete in this change

### Analytics wiring (separate concern from the cleanup commit)
- [x] **Mount the pixel on published creative landers.** New consent-gated wrapper
  `apps/app-shell-app/platform/public-ui/src/CreativeLanderAnalytics.tsx` (mirrors
  `HomePageV2ClientEnhancements`: pixel mounts only after analytics consent, and
  re-mounts on consent acceptance so the page_view fires). Wired into the creative
  branch of `PublicSitePreviewPage.tsx` — the same component the live custom-hostname
  route (`apps/customer-success/Active/wa-aas/src/app/(publishing)/custom-hostname/page.tsx`)
  renders.
- [x] **Server-side tenant attribution (no org ids leaked into public HTML).** The
  pixel sends only a non-sensitive grouping id (`landerId` = project recordKey /
  shareToken). `LanderPixelTrackingService.record()` now resolves org/workspace from
  the **custom hostname** (1:1 with a published lander) via
  `LanderPixelTrackingRepository.resolveCreativeLanderScope(hostname)`, which queries
  `creative_landing_page_projects` using the same published-domain guards as
  `FrontEndPreviewRepository.findPublishedCreativeLandingPageByCustomHostname`.
  Resolution is **fail-open** — any error leaves the event unattributed rather than
  dropping it (mirrors the existing storage fail-open behavior).
- [x] **Proxy routing confirmed (code-level).** On a custom hostname the pixel POSTs
  to relative `/backend/tracking/pixel/events`. `apps/app-shell-app/src/app/proxy.ts`
  checks `isBackendPath()` (→ rewrite to the internal API) **before** the
  custom-hostname catch-all that rewrites everything else to the lander HTML, so the
  pixel request reaches App-Shell rather than being swallowed by the page render.
- [x] **Per-element CTA attribution without renderer changes.** The public renderer
  already stamps `data-creative-element-id` on element wrappers; the pixel click
  handler now reads it (`creative_element_id` + `tracking_id` fallback). No edits to
  the 1462-line `CreativeLandingPageRenderer.tsx`.
- [x] **Ingest gates verified (the gates that run before `service.record()`).**
  `LanderPixelEventRequestValidator.validateBody` makes `organizationId` optional and
  `validateTransport` checks only Content-Type + body size (no Origin/CSRF/same-site
  gate), so anonymous, cross-origin, custom-domain events are accepted.
  `LanderPixelTrafficGuard` rate-limits by visitor/session/ip and blocks bot UAs —
  no org requirement. **Gap found and fixed:** the validator enforces
  `ID_PATTERN`/`SLUG_PATTERN` on `landerId`/`landerSlug`; a project recordKey or human
  name ("Spring Launch") would have 400'd the whole event. `resolveCreativeLanderIdentity`
  now sanitizes both to pattern-safe tokens (`PublicSitePreviewPage.tsx`), with tests.
- [x] **Consent banner does not leak into in-app UI.** The edited `@wa-aas/public-ui`
  `PublicSitePreviewPage` is consumed only by the public `(publishing)` routes
  (`custom-hostname`, `site-preview/[shareToken]` — both unauthenticated, no session).
  The same-named `apps/app-shell-app/src/app/components/front-end/PublicSitePreviewPage.tsx`
  is a different component and was not touched.
- [x] **Tests (green where runnable in this environment):**
  - `LanderPixelTrackingServiceTest` — added 3 cases for `landerHostnameFromUrl`
    (host parse, port-strip + lowercase, null on absent/unparseable). URI edge-case
    behavior verified empirically against the JDK.
  - `CreativeLandingPageRenderer.test.tsx` — added `resolveCreativeLanderIdentity`
    cases (recordKey → shareToken → default) and a creative-preview mount test
    asserting the tracking hook is present in public HTML. **45/45 pass.**

### Cleanup debt
- [x] **Removed `apps/creative-app/creative_pages/` (47 orphaned files)** — zero
  importers, only a `tsconfig` exclude entry (also removed). Confirmed safe before
  deletion (no package.json, no alias, no webpack reference).

## NOT done — owner-action-blocked / out of scope

- [ ] **Live end-to-end verification is not possible from source.** App ships
  `creative.enabled: false`; no live Postgres, no Cloudflare custom hostnames, no
  TLS. The publish → serve → track loop cannot be exercised here. Verify after infra
  provisioning: publish a lander, open it on a real custom domain, accept consent,
  confirm a `lander.page_view` row in `crm_lander_pixel_events` scoped to the owning
  org, and confirm it surfaces in `PixelSetupPage`.
  - Watch-for during live verify: `crm_lander_pixel_events.organization_id` is
    **nullable**, so a hostname-resolution miss (DB hiccup, or hostname not yet
    matched to a published project) inserts an *unattributed* event rather than
    dropping it — consistent with the fail-open design, but such events won't appear
    in the org-scoped rollup.
- [ ] **Suppress analytics on the `site-preview/[shareToken]` route (follow-up).**
  That public preview route shares `PublicSitePreviewPage`, so creative previews now
  mount the pixel too. Its hostname is the app domain (not a custom domain), so events
  resolve to no org and stay unattributed — low harm, but ideally a pre-publish preview
  should not emit visitor events. Gate via a prop if preview-event noise matters.
- [ ] **Full Kotlin backend build/test not run here** (~16 min cold; shares Gradle/KSP
  state with chat-gateway; this branch has unrelated mid-restructure breakage).
  Changes were reviewed against neighboring patterns; run `:app-shell` build/test in
  CI/owner env to confirm compilation + the new JUnit cases.
- [ ] **Consent UI on creative landers.** The pixel is consent-gated (analytics off by
  default). `CreativeLanderAnalytics` mounts `LanderCookieConsentBanner`, but confirm
  the consent UX is acceptable for creative-built landers (or add a per-lander consent
  policy) before relying on tracking volume.
- [ ] **Conversion *definitions* still disconnected from runtime events.**
  `creative_conversion_events` (authored "what counts as a conversion") is not joined
  to `crm_lander_pixel_events`. A future change should evaluate pixel events against
  conversion definitions for true per-lander conversion reporting.
- [ ] **Per-project analytics surface.** `PixelSetupPage` is an org/workspace rollup;
  events now carry `landerId`, so a per-lander view can be added against the existing
  data without backend changes.
- [ ] **Pixel parity (desktop/mobile screenshot proof).** Editor `ElementRenderer` and
  public `CreativeLandingPageRenderer` remain two implementations; parity proof needs
  a screenshot harness (CI/owner env). Not attempted here; unifying the renderers is a
  separate high-risk refactor that analytics does not require.

## Cleanup follow-ups (noted, not done — need care)
- `apps/creative-app/XX.&4. Creative Manager Plugin - Figma/` and
  `XX.&5. Creative Management - Plugin - Video/` are the bulk of the audit's duplicate
  groups, but each has its own `@wa-aas/...` package.json. Verify root `package.json`
  workspaces + `turbo.json` membership before deleting; left intact here.
- `creative_components/` shadcn-primitive dedup against the shared design system is a
  refactor (still a live build dependency), not a deletion.
