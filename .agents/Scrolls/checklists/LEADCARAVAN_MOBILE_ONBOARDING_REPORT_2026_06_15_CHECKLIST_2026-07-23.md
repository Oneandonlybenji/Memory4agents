---
status: active
source-report: .agents/reports/app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md
source-basename: LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md
category: app-customer-success
lane: CustomerSuccessscrolls
created: 2026-07-23
generator: report-queue-checklists.mjs
activated: 2026-07-23
phases-activated: 1,2,3,4,5,6,7,8
queued-from: .agents/Scrolls/checklists-queue/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026_06_15_QUEUE_CHECKLIST.md
burn-phase: 2
burn-phase-label: Core value
burn-phase-set: 2026-07-23
---


# LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026_06_15 — execution checklist

Source report: `LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md` (`.agents/reports/app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md`)

> **ACTIVE** since 2026-07-23 — activated from the queue lane.
> All phases activated.

## Strategy

- **What the report covers:** Lead Caravan Mobile Onboarding Experience Report — sections: Executive Summary; P0/P1/P2 Status; Current Mobile Findings; Evidence; Deployment And Routing Notes; Files Touched; Residual Risks.
- **Why it is queued:** the report is ⚪ in the Report-Doc Index — no checklist cites it, so its findings have no execution track.
- **Related existing checklists (dedupe against these before executing):**
  - `.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-implementation-checklist-2026-07-22.md` — 18/151 done (12%), name-overlap score 2
  - `.agents/Scrolls/checklists/leadcaravan-create-account-onboarding-cleanup-checklist-2026-06-19.md` — 36/54 done (67%), name-overlap score 2
  - `.agents/Scrolls/checklists/leadcaravan-dynamic-onboarding-audit-2026-07-22.md` — 6/11 done (55%), name-overlap score 2
- **Approach:** triage the report against today's repo first (Phase 1); execute only the still-true findings; close by updating the report and refreshing the indexes so the report leaves ⚪.

## Checklist

### Phase 1 — Triage & scope

- [ ] Re-read `.agents/reports/app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md` and confirm which findings are still true in the current repo
- [ ] Diff scope against the related checklists above; strike anything they already track
- [ ] Decide scope: execute / partially execute / retire the report (record the decision here)

### Phase 2 — Executive Summary

- [ ] Assess & close: `/contact` had overlapping intro copy and form content on mobile.
- [ ] Assess & close: `/login?returnTo=%2Flaunchpad` and `/create-account?returnTo=%2Flaunchpad` rendered as mostly unstyled app-shell auth pages.
- [ ] Assess & close: The auth handoff read as WA-AAS first instead of Lead Caravan first.
- [ ] Assess & close: `/onboarding` returned a raw nginx 404.

### Phase 3 — Current Mobile Findings

- [ ] Assess & close: Header includes Lead Caravan branding, `Start`, and `Login`.
- [ ] Assess & close: Primary onboarding path is now explicit: `Start onboarding` routes to `/create-account?returnTo=%2Flaunchpad`.
- [ ] Assess & close: The page explains the secure WA-AAS account handoff and launchpad return before the user leaves the marketing site.
- [ ] Assess & close: The original mobile overlap was caused by the form and intro column not stacking cleanly at small widths.
- [ ] Assess & close: The mobile CSS now forces a single-column contact layout and stable form spacing.
- [ ] Assess & close: Live HTTP proof now returns `HTTP/2 200`; mobile layout proof is captured in the local fixed screenshot from the same static build.
- [ ] Assess & close: The original live capture showed browser-default controls and a visible desktop info panel.
- [ ] Assess & close: Root cause: app-shell `_next` runtime assets could be misrouted to the public frontend when the referer was an auth handoff route.

### Phase 4 — Evidence

- [ ] Assess & close: `home-mobile.png`
- [ ] Assess & close: `contact-mobile.png`
- [ ] Assess & close: `login-mobile.png`
- [ ] Assess & close: `login-mobile-chromium-default-ua.png`
- [ ] Assess & close: `login-mobile-long-wait.png`
- [ ] Assess & close: `create-account-mobile.png`
- [ ] Assess & close: `onboarding-mobile.png`
- [ ] Assess & close: `login-mobile.har`

### Phase 5 — Deployment And Routing Notes

- [ ] Assess & close: The live `leadcaravan-app-shell` container was replaced so it mounts this checkout and serves app-shell auth from the fixed source.
- [ ] Assess & close: The active `leadcaravan-cloudflared` tunnel was restarted with the checkout-local config at `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`.
- [ ] Assess & close: The tunnel config now routes auth paths, app-shell runtime assets, `theme-bootstrap.js`, and `favicon.ico` to app-shell while static public routes continue to serve the Lead Caravan Astro build.
- [ ] Assess & close: The tunnel restart required running the cloudflared container as `--user 0:0` so it could read the existing tunnel credential mount.

### Phase 6 — Files Touched

- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/layouts/BaseLayout.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/components/SiteHeader.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/components/SiteFooter.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/pages/index.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/pages/onboarding.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/src/pages/404.astro`
- [ ] Assess & close: `apps/customer-success-app/Active/leadcarvan/public/styles.css`
- [ ] Assess & close: `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`

### Phase 7 — Residual Risks

- [ ] Assess & close: The focused mobile auth smoke passes, but it is slow against the Next dev container because auth route compilation/rendering is slow. Latest runtime: 3 passed in 6.1m.
- [ ] Assess & close: A full `bun run check-types` gate was not used as the acceptance gate for this report. Earlier it hit existing unrelated repo type errors around `getDrizzleDatabaseUrl` and duplicate contract exports.
- [ ] Assess & close: The live container/tunnel state was fixed directly for this report. The checkout-local tunnel config is present, but long-term operations should make the container restart path explicit in the normal deployment runbook.

### Phase 8 — Wrap-up

- [ ] Verify the executed changes with the smallest relevant checks
- [ ] Update `.agents/reports/app-customer-success/LEADCARAVAN_MOBILE_ONBOARDING_REPORT_2026-06-15.md` so it reflects reality (or mark it retired)
- [ ] Run `bun run report:master-chief` and confirm this report is no longer ⚪
