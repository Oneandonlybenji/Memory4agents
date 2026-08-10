# Lead Caravan — Clarity heatmapping + consent activation (2026-07-24)

Goal: make the dormant tracking stack usable — a real consent banner, a two-tier
consent gate (analytics vs ads), Microsoft Clarity conversion events / session
tags / identify+upgrade, and PII masking. Steps 2–7 of the Clarity improvement
assessment (step 1 — creating the Clarity/GA4 properties and setting
`LEADCARAVAN_CLARITY_PROJECT_ID` / `LEADCARAVAN_GA4_MEASUREMENT_ID` in
`launch/.env` — is a human/dashboard task and stays open).

- [x] Two-tier consent gate in `BaseLayout.astro`: `data-consent-tier="analytics"`
      (GA4 + Clarity, loads by default under the granted `analytics_storage`) vs
      `data-consent-tier="ads"` (Meta/TikTok/Reddit/LinkedIn/Bing, explicit grant)
- [x] Live consent banner component (from the `/pop-ups` `popup-consent` specimen)
      wired to `window.__setConsent`, shown only when ad tags are configured and
      no stored choice exists
- [x] Clarity conversion events: `clarity("event", name)` for every tracked
      conversion in `public/assets/analytics.js` (skip `page_view`)
- [x] Clarity session tags: `clarity("set", …)` for `page_route` + first-touch
      UTMs from the persisted context
- [x] Clarity identify + upgrade: `clarity("identify", email)` in
      `__siteIdentify`, `clarity("upgrade", …)` on high-value conversions
- [x] PII masking: `data-clarity-mask="true"` on functional form inputs
      (DynamicForm, BookingScheduler, CheckoutShell, FooterCapture, webinar,
      login, forgot-password)
- [x] Update `browser-smoke/analytics-consent.browser.test.ts` to the two-tier
      semantics (analytics loads pre-consent, ads only after grant) and keep it green
- [x] Verify: `astro build` (or `astro check`) passes for the site
- [ ] (open, human) Create Clarity + GA4 properties, set env IDs, rebuild + deploy
- [ ] (open, human) Clarity dashboard: Balanced masking confirmed + GA4 integration on
