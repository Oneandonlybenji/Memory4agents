---
status: active
source-report: .agents/reports/platform-and-devops/from-moved-docs/launch/cloudflare/pages/MIGRATION_RUNBOOK.md
source-basename: MIGRATION_RUNBOOK.md
category: platform-and-devops
lane: scrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8,9
queued-from: .agents/Scrolls/checklists-queue/MIGRATION_RUNBOOK_QUEUE_CHECKLIST.md
burn-phase: 3
burn-phase-label: Mid book
burn-phase-set: 2026-07-23
---


# MIGRATION_RUNBOOK — execution checklist

Source report: `MIGRATION_RUNBOOK.md` (`.agents/reports/platform-and-devops/from-moved-docs/launch/cloudflare/pages/MIGRATION_RUNBOOK.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Brand Sites — Tunnel → Cloudflare Pages Migration Runbook — sections: Pre-flight requirements; Site 1: oneandonlybenji.com; Site 2: bookwithbenji.com; Site 3: leadcaravan.com (critical — has API dependency); Entries to remove after each site is verified on Pages; Migration order recommendation; Verification summary checklist.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists:** none found by name overlap — likely net-new work.
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/platform-and-devops/from-moved-docs/launch/cloudflare/pages/MIGRATION_RUNBOOK.md` and confirm which findings are still true in the current repo
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Carry-over open items from the report

- [ ] You have a Cloudflare API token with:
- [ ] Wrangler CLI is authenticated: `npx wrangler whoami`
- [ ] The tunnel connector is healthy: `docker compose -f launch/compose.yaml ps cloudflared`
- [ ] DNS for all domains is currently proxied through Cloudflare (orange-cloud)
- [ ] Pages project created and deployed
- [ ] Custom domains attached (`oneandonlybenji.com`, `www.oneandonlybenji.com`)
- [ ] `check-launch.mjs` passes on the live domain
- [ ] Social preview image loads (`/assets/social-preview.jpg`)
- [ ] `oneandonlybenji.com` tenant entry removed and `wa-aas.yml` regenerated
- [ ] Pages project created and deployed (Astro build clean)
- [ ] Custom domains attached (`bookwithbenji.com`, `www.bookwithbenji.com`)
- [ ] Booking CTA navigates to the real booking provider URL
- [ ] `bookwithbenji.com` tenant entry removed and `wa-aas.yml` regenerated
- [ ] Gateway publicly reachable before deploy
- [ ] `GATEWAY_ORIGIN` secret set
- [ ] `_worker.js` present in deploy directory
- [ ] Pages project created and deployed
- [ ] Custom domains attached (`leadcaravan.com`, `www.leadcaravan.com`)
- [ ] Apex → www redirect configured
- [ ] Inquiry form submission verified end-to-end
- [ ] Honeypot rejection verified
- [ ] Dedicated tunnel `be9ca09b` retired
- [ ] Dedicated leadcarvan recovery artifacts removed only after live Pages proof

### Phase 3 — Pre-flight requirements

- [ ] Assess & close: **Pages: Edit** on the target account
- [ ] Assess & close: **DNS: Edit** on the relevant zone

### Phase 4 — Site 1: oneandonlybenji.com

- [ ] Assess & close: **[GATED] Create the Pages project.**
- [ ] Assess & close: **[GATED] Deploy the site.**
- [ ] Assess & close: **[GATED] Attach custom domains.**
- [ ] Assess & close: Add `oneandonlybenji.com`
- [ ] Assess & close: Add `www.oneandonlybenji.com`
- [ ] Assess & close: **Smoke-test the Pages deployment** (preview URL before DNS cut-over).
- [ ] Assess & close: Open the `*.pages.dev` preview URL shown after deploy.
- [ ] Assess & close: Check: homepage loads, `/contact/`, `/projects/`, `/point-of-view/`, social image.

### Phase 5 — Site 2: bookwithbenji.com

- [ ] Assess & close: **Build the site locally to verify it builds clean.**
- [ ] Assess & close: **[GATED] Create the Pages project.**
- [ ] Assess & close: **[GATED] Deploy the built output.**
- [ ] Assess & close: Root directory: `apps/customer-success-app/Active/bookwithbenji`
- [ ] Assess & close: Build command: `bun run build`
- [ ] Assess & close: Output directory: `dist`
- [ ] Assess & close: **[GATED] Attach custom domains.**
- [ ] Assess & close: **Smoke-test the preview deployment.**

### Phase 6 — Site 3: leadcaravan.com (critical — has API dependency)

- [ ] Assess & close: **Verify the app-shell gateway is publicly reachable.**
- [ ] Assess & close: **[GATED] Set the `GATEWAY_ORIGIN` secret.**
- [ ] Assess & close: **[GATED] Create the Pages project.**
- [ ] Assess & close: **Prepare the deploy directory.**
- [ ] Assess & close: **[GATED] Deploy the site.**
- [ ] Assess & close: **[GATED] Attach custom domains.**
- [ ] Assess & close: **Smoke-test on the preview URL.**
- [ ] Assess & close: Open the `*.pages.dev` preview URL.

### Phase 7 — Entries to remove after each site is verified on Pages

- [ ] Assess & close: Remove the `oneandonlybenji.com` entry from `apps/app-shell-app/src/config/tenants.ts`.
- [ ] Assess & close: Run `bun run cf:tunnel:generate`.
- [ ] Assess & close: Verify `oneandonlybenji.com` and `www.oneandonlybenji.com` are absent from
- [ ] Assess & close: Remove the `bookwithbenji.com` entry from `apps/app-shell-app/src/config/tenants.ts`.
- [ ] Assess & close: Run `bun run cf:tunnel:generate`.
- [ ] Assess & close: Verify `bookwithbenji.com` and `www.bookwithbenji.com` are absent from
- [ ] Assess & close: Stop and remove the `leadcarvan-cloudflared` container.
- [ ] Assess & close: Archive or delete `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`.

### Phase 8 — Migration order recommendation

- [ ] Assess & close: **oneandonlybenji.com** — simplest (pure static, no API calls).
- [ ] Assess & close: **bookwithbenji.com** — simple (Astro build, no API calls).
- [ ] Assess & close: **leadcaravan.com** — last (API proxy dependency; requires gateway to be publicly reachable; dedicated tunnel to retire).

### Phase 9 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/platform-and-devops/from-moved-docs/launch/cloudflare/pages/MIGRATION_RUNBOOK.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
