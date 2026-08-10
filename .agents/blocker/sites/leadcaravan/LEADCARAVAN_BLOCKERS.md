# Leadcaravan — Human Blockers (site)

Generated: 2026-08-01 (first pass, machine-extracted)
Surface: `sites/leadcaravan`
Reference doc: [app-shell human blockers](../../apps/app-shell/HUMAN_SHELL_BLOCKERS.md) — the hand-curated model for this format

Open rows from this surface's checklists that look like they need a **human**:
a decision, an external credential, provider billing, a deployed host, or manual
evidence. No agent closes these regardless of fleet size.

> **First-pass extraction — needs an owner review.** These rows were matched by
> keyword, then filtered for the known false-positive shapes. The App Shell
> audit found ~40% of *raw* keyword hits were not real blockers — but that was
> measured before filtering, and the dominant shapes it found (verification
> narrative, styling debt) are now stripped upfront. So **treat ~40% as an
> app-shell-derived upper bound, not a per-surface measurement** — the residual
> rate here is likely lower, and over-pruning would discard real blockers.
> **This doc owns no rows** — close each one in the source checklist cited
> beside it.

| | Count |
| --- | ---: |
| Needs a human / credential / provider | 15 |
| Needs a deployed or public host | 19 |
| **Total candidate blockers** | **34** |
| Checklists scanned | 47 |

## Needs a human, credential, or provider (15)

Decisions, external accounts, API keys, billing, and manual evidence.

- [ ] Close the money path: checkout UX, Authorize.Net/NMI provider proof, Square/wallet verification, and finance/tagging mirrors.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN.final.md:322`</sub>
- [ ] Run live/public/browser/provider proof before marking any row that claims deployed host, real checkout, real login, provider, or dashboard behavior.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN.final.md:354`</sub>
- [ ] Finance snapshot shows the charge tagged with the provider (verify during sandbox charge)
      <sub>`.agents/Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md:51`</sub>
- [ ] Ops follow-up (provider/live secrets still open): `LEADCARAVAN_CONVERSIONS_*` is registered in `env/registry.mjs` and the deployment manifest was regenerated on 2026-06-30. Real Meta/GA4/TikTok provider values still need to be provisioned in the configured stores and matched against `BaseLayout.astro`; until then the emitter no-ops where secrets are blank.
      <sub>`.agents/Scrolls/checklists/leadcaravan-conversion-tracking-fix-2026-06-23.md:26`</sub>
- [ ] [P1][gate] Phase 6 closes only when the customer can understand current state, recover from failure, and reach the first useful app action without hidden manual setup.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:229`</sub>
- [ ] Prove failure, degraded state, manual retry, and recovery in the database and API.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:261`</sub>
- [ ] Authenticated public-domain completion reaches the intended Launchpad and first app without stale chunks or hydration errors.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:282`</sub>
- [ ] Credential-, provider-, environment-, deployment-, or human-signoff blockers remain open with owner and exact next action.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:300`</sub>
- [ ] DNS cutover per ADR (human-gated), rollback = repoint CNAME to tunnel.
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:49`</sub>
- [ ] Verify local App Shell login, backend session, invalid-credential auth round-trip, and launchpad redirect behavior.
      <sub>`.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md:64`</sub>
- [ ] security:secrets current rerun blocked by pre-existing findings outside this lane; no Lead Caravan conversion/booking secret was added.
      <sub>`.agents/Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md:168`</sub>
- [ ] Provision real Meta/GA4/TikTok values for `LEADCARAVAN_CONVERSIONS_*` in the configured secret stores (registered in `env/registry.mjs`; emitter in `BaseLayout.astro` no-ops while blank). Mirrors the open ops row in `leadcaravan-conversion-tracking-fix-2026-06-23.md` — mark there too.
      <sub>`.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md:55`</sub>
- [ ] Add the Cloudflare Web Analytics token (replace commented `YOUR_TOKEN_HERE` snippet in `sites/leadcarvan/src/pages/index.astro`). **Stays OPEN — needs a real token from the Cloudflare dashboard; provider-gated.**
      <sub>`.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md:56`</sub>
- [ ] Human visual pass in a real browser: index/services/pricing in light + dark, Three.js hero backdrop renders (WebGL), below-fold reveals fire, reduced-motion shows static pose + instant reveals, no console errors.
      <sub>`.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md:59`</sub>
- [ ] Close remaining rows in `leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md` (12 open — agency-tab authz proof, storage row, managed-domain ownership decision, typecheck + focused tests).
      <sub>`.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md:73`</sub>

## Needs a deployed or public host (19)

Cannot be proven from local code — needs a real deployment.

- [ ] Close the public/live serving spine: origin, fallback, Linode, Cloudflare, and `leadcaravan.com`/`www` route proof.
      <sub>`.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN.final.md:320`</sub>
- [ ] (open, human) Create Clarity + GA4 properties, set env IDs, rebuild + deploy
      <sub>`.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN_CLARITY_CONSENT_TRACKING_CHECKLIST_2026-07-24.md:28`</sub>
- [ ] Bot protection, rate limiting, and origin checks have explicit configured-production proof.
      <sub>`.agents/Scrolls/checklists/leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md:184`</sub>
- [ ] [P0][runtime] Select the implementation checkout and make the App Shell, Lead Caravan fallback, backend, and tunnel mounts point to that exact checkout.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:49`</sub>
- [ ] [P0][data] Capture a non-production test inquiry/quiz submission and identify its CRM contact, form submission, and activity rows without exposing PII in the checklist.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:54`</sub>
- [ ] [P0][rollback] Define recoverable behavior for partial access creation, context claim success plus provisioning failure, and worker restart.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:143`</sub>
- [ ] [P0][test] Cover transition validity, durable resume, generic fallback, claimed provisioning, retries, concurrent requests, rollback, and authorization.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:157`</sub>
- [ ] [P0][flag] Gate rollout by blueprint version and organization/cohort flag; retain the generic path as rollback.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:238`</sub>
- [ ] [P0][rollback] Prove disabling the rollout stops new dynamic instances without corrupting or abandoning existing ones.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:240`</sub>
- [ ] Rollout flag off/on and rollback behavior are proven on the intended environment.
      <sub>`.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md:285`</sub>
- [ ] Traffic shift via `flip-active-color.sh` / `canary-rollout.sh` -
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:25`</sub>
- [ ] `caddy validate` on the node after next provision/deploy (no local
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:41`</sub>
- [ ] `terraform apply` for `cloudflare-lb.tf` so `edge.leadcaravan.com`
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:45`</sub>
- [ ] `deploy-all.test.ts` has 3 pre-existing failures: expects
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:53`</sub>
- [ ] `deploy.local.sh` claims "intentionally gitignored" but is tracked in
      <sub>`.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md:57`</sub>
- [ ] Start the full platform/backend/shell/edge/monitoring stack, all app services, and all site runtime services in dependency order.
      <sub>`.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md:58`</sub>
- [ ] Redeploy `dist/` to the serving origins and spot-check `/checkout` on each. **Row stays OPEN — deploy/runtime gate; source review cannot close it.**
      <sub>`.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md:44`</sub>
- [ ] Re-read `.agents/reports/platform-and-devops/leadcaravan-cloudflare-state-2026-06-17.md` and confirm which findings are still true in the current repo
      <sub>`.agents/Scrolls/checklists/LEADCARAVAN_CLOUDFLARE_STATE_2026_06_17_CHECKLIST_2026-07-23.md:36`</sub>
- [ ] Update `.agents/reports/platform-and-devops/leadcaravan-cloudflare-state-2026-06-17.md` so it reflects reality (or mark it retired)
      <sub>`.agents/Scrolls/checklists/LEADCARAVAN_CLOUDFLARE_STATE_2026_06_17_CHECKLIST_2026-07-23.md:48`</sub>

## Checklists scanned (47)

- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN.final.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-accountants-offer-page-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-client-onboarding-sitemap-and-reporting-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-company-enrichment-page-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-faq-sitemap-styling-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-hide-niches-sitemap-card-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-home-header-nav-copy-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-home-v2-options-checklist-2026-07-29.md`
- `.agents/mcp/figma/backlog/image-editing/checklists/leadcaravan-light-dark-image-variants-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-sitemap-company-support-second-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-sitemap-leadgen-careers-below-external-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-sitemap-misc-card-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-sitemap-styling-last-2026-07-31.md`
- `.agents/mcp/figma/backlog/image-editing/checklists/leadcaravan-source-image-upgrade-system-2026-07-31.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/leadcaravan-third-grade-reading-level-rewrite-2026-07-29.md`
- `.agents/knowledge-base/Scrolls/apps/Sitesscrolls/checklists/LEADCARAVAN_CLARITY_CONSENT_TRACKING_CHECKLIST_2026-07-24.md`
- `.agents/Scrolls/checklists/app-leadcaravan-subdomain-launchpad-checklist-2026-07-02.md`
- `.agents/Scrolls/checklists/leadcaravan-animations-gallery-upgrade-2026-07-20.md`
- `.agents/Scrolls/checklists/leadcaravan-authnet-nmi-payments-checklist-2026-07-07.md`
- `.agents/Scrolls/checklists/leadcaravan-charts-page-improvements-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-checkout-ux-improvements-2026-07-10.md`
- `.agents/Scrolls/checklists/leadcaravan-conversion-tracking-fix-2026-06-23.md`
- `.agents/Scrolls/checklists/leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md`
- `.agents/Scrolls/checklists/leadcaravan-design-reference-improvements-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-docker-cloudflare-runtime-proof-2026-07-31.md`
- `.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-audit-2026-07-22.md`
- `.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md`
- `.agents/Scrolls/checklists/leadcaravan-footer-strategy-checklist-2026-07-10.md`
- `.agents/Scrolls/checklists/leadcaravan-header-footer-improvement-roadmap-checklist-2026-07-10.md`
- `.agents/Scrolls/checklists/leadcaravan-high-traffic-messaging-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-linode-serving-checklist-2026-07-24.md`
- `.agents/Scrolls/checklists/leadcaravan-login-launchpad-diagnosis-2026-07-01.md`
- `.agents/Scrolls/checklists/leadcaravan-niche-booking-calendar-checklist-2026-06-20.md`
- `.agents/Scrolls/checklists/leadcaravan-popup-designs-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-profile-team-backend-gap-checklist-2026-06-22.md`
- `.agents/Scrolls/checklists/leadcaravan-prospect-map-gps-modal-2026-07-31.md`
- `.agents/Scrolls/checklists/leadcaravan-saas-style-frontier-audit-2026-07-31.md`
- `.agents/Scrolls/checklists/leadcaravan-site-asset-audit-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-site-asset-generation-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-site-completion-checklist-2026-07-01.md`
- `.agents/Scrolls/checklists/leadcaravan-smart-fields-2026-07-21.md`
- `.agents/Scrolls/checklists/leadcaravan-survey-experience-variation-2026-07-21.md`
- `.agents/Scrolls/checklists/LEADCARAVAN_CLOUDFLARE_STATE_2026_06_17_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LEADCARAVAN_HEADER_CATEGORY_VARIANTS_2026_07_10_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026_06_15_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/LEADCARAVAN_PRODUCT_GALLERY_INDEX_2026_07_10_REPORT_CHECKLIST_2026-07-23.md`
- `.agents/Scrolls/checklists/wa-aas-leadcaravan-domain-separation-checklist.md`

## Rules

- Close rows in the **source checklist**, not here. This is a routing view.
- Retiring a row is not completing it — mark `[RETIRED]`/`[N/A]`, never `[x]`.
- Source review does not close runtime, browser, public-host, or provider rows.
