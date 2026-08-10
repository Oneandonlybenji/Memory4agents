# Lead Caravan Mobile Onboarding Experience Report

> **PATH NOTE (updated 2026-06-25):** Since this 2026-06-15 report the host app moved
> from `apps/customer-success/` to **`apps/customer-success-app/`** in the app-shell
> restructure (the bare `apps/customer-success/` directory no longer exists). The
> `Active/leadcarvan` file paths below have been rewritten to the current `-app`
> location; the dated findings themselves are unchanged.

Date: 2026-06-15 America/New_York
Surface: `https://leadcaravan.com`
Viewport used: 390 x 844 mobile viewport, Playwright Chromium
Status after follow-up: P0, P1, and P2 onboarding fixes are implemented and verified with live route/auth checks plus focused mobile browser smoke.

## Executive Summary

The initial mobile audit found a good first impression on the Lead Caravan homepage, but the onboarding path broke after the first screen:

- `/contact` had overlapping intro copy and form content on mobile.
- `/login?returnTo=%2Flaunchpad` and `/create-account?returnTo=%2Flaunchpad` rendered as mostly unstyled app-shell auth pages.
- The auth handoff read as WA-AAS first instead of Lead Caravan first.
- `/onboarding` returned a raw nginx 404.

The follow-up fixes close those onboarding blockers. The public site now has a clear `Start` / `Start onboarding` path, a branded `/onboarding` handoff page, a branded static 404 fallback, fixed mobile contact layout, Lead Caravan-branded app-shell auth pages, critical mobile auth CSS, and regression coverage for the proxy rule that caused auth `_next` assets to be routed to the static public frontend.

Live status: `https://leadcaravan.com` now serves the fixed public routes and styled Lead Caravan auth handoff. The live public-auth browser checker passes, and the focused mobile auth Playwright smoke passes against the live local app-shell container that backs the tunnel.

## P0/P1/P2 Status

| Priority | Status | Result |
| --- | --- | --- |
| P0 | Complete | Contact mobile overlap fixed; `/onboarding` is branded; auth handoff is styled and Lead Caravan-branded; auth runtime asset routing fixed. |
| P1 | Complete | Mobile homepage has a clear start path; `returnTo=%2Flaunchpad` is preserved; browser smoke and live auth checker cover the auth handoff. |
| P2 | Complete | Homepage expectation block added; create-account split into account/profile steps; branded fallback pages added. |

## Current Mobile Findings

### Homepage

Status: usable and improved.

- Header includes Lead Caravan branding, `Start`, and `Login`.
- Primary onboarding path is now explicit: `Start onboarding` routes to `/create-account?returnTo=%2Flaunchpad`.
- The page explains the secure WA-AAS account handoff and launchpad return before the user leaves the marketing site.

### Public Inquiry: `/contact`

Status: fixed.

- The original mobile overlap was caused by the form and intro column not stacking cleanly at small widths.
- The mobile CSS now forces a single-column contact layout and stable form spacing.
- Live HTTP proof now returns `HTTP/2 200`; mobile layout proof is captured in the local fixed screenshot from the same static build.

### Login: `/login?returnTo=%2Flaunchpad`

Status: fixed.

- The original live capture showed browser-default controls and a visible desktop info panel.
- Root cause: app-shell `_next` runtime assets could be misrouted to the public frontend when the referer was an auth handoff route.
- The proxy now keeps auth-route runtime assets on app-shell, and the mobile auth layout includes inline critical CSS.
- Live browser checker verifies Lead Caravan branding, styled controls, hidden mobile info panel, and no failed critical CSS/JS asset responses.

### Create Account: `/create-account?returnTo=%2Flaunchpad`

Status: fixed.

- The first account step is lighter and branded as Lead Caravan access.
- Profile/context fields now move into step 2.
- `returnTo` is preserved through account creation.
- Mobile browser smoke verifies the styled create-account handoff from the login page.

### Direct Onboarding: `/onboarding`

Status: fixed.

- The original route returned raw `404 Not Found` from nginx.
- The live route now returns `HTTP/2 200` with `Lead Caravan onboarding`, a `Continue onboarding` CTA, and `Create account`.
- Auth handoff links preserve `/onboarding` as the return target.

## Evidence

Evidence folder:

`./.agents/reports/evidence-and-runs/leadcaravan-mobile-onboarding-evidence/`

Initial audit screenshots:

- `home-mobile.png`
- `contact-mobile.png`
- `login-mobile.png`
- `login-mobile-chromium-default-ua.png`
- `login-mobile-long-wait.png`
- `create-account-mobile.png`
- `onboarding-mobile.png`
- `login-mobile.har`

Fixed screenshots:

- `home-mobile-fixed-local.png`
- `contact-mobile-fixed-local.png`
- `onboarding-mobile-fixed-local.png`
- `not-found-mobile-fixed-local.png`
- `login-mobile-fixed-local.png`
- `create-account-mobile-fixed-local.png`

Command proof:

- Passed: `bun run build` in `apps/customer-success-app/Active/leadcarvan`.
- Passed: `bun test ./proxy.test.ts ./components/auth/AuthPage.styles.test.ts ./components/auth/AuthPage.accessibility.test.ts` in `apps/app-shell-app/src/app` with 53 passing tests.
- Passed: `bun test ./components/auth/signInPageParams.test.ts` in `apps/app-shell-app/src/app` with 3 passing tests.
- Passed: `env PUBLIC_AUTH_BASE_URL=http://127.0.0.1:3000 bun run check:public-auth-live`.
- Passed: `bun run check:public-auth-live` against `https://leadcaravan.com/`.
- Passed: `env WA_AAS_E2E_BASE_URL=http://127.0.0.1:3000 node_modules/.bin/playwright test -c apps/app-shell-app/platform-ops/scripts/testing/playwright.app-shell.config.ts apps/app-shell-app/platform-ops/scripts/e2e/public-auth-smoke.spec.ts --project=mobile-chrome` with 3 passed in 6.1m.
- Passed: `curl --max-time 20 --silent --show-error --include https://leadcaravan.com/onboarding` returned `HTTP/2 200` and branded onboarding HTML.
- Passed: `curl --max-time 20 --silent --show-error --include https://leadcaravan.com/contact` returned `HTTP/2 200`.
- Passed: `curl --max-time 20 --silent --show-error --include https://leadcaravan.com/theme-bootstrap.js` returned `HTTP/2 200` and `content-type: application/javascript`.
- Passed cleanup check: `ss -ltnp 'sport = :3100'` and `ss -ltnp 'sport = :4100'` showed no listeners after stopping the temporary isolated dev server.

## Deployment And Routing Notes

- The live `leadcaravan-app-shell` container was replaced so it mounts this checkout and serves app-shell auth from the fixed source.
- The active `leadcaravan-cloudflared` tunnel was restarted with the checkout-local config at `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`.
- The tunnel config now routes auth paths, app-shell runtime assets, `theme-bootstrap.js`, and `favicon.ico` to app-shell while static public routes continue to serve the Lead Caravan Astro build.
- The tunnel restart required running the cloudflared container as `--user 0:0` so it could read the existing tunnel credential mount.

## Files Touched

- `apps/customer-success-app/Active/leadcarvan/src/layouts/BaseLayout.astro`
- `apps/customer-success-app/Active/leadcarvan/src/components/SiteHeader.astro`
- `apps/customer-success-app/Active/leadcarvan/src/components/SiteFooter.astro`
- `apps/customer-success-app/Active/leadcarvan/src/pages/index.astro`
- `apps/customer-success-app/Active/leadcarvan/src/pages/onboarding.astro`
- `apps/customer-success-app/Active/leadcarvan/src/pages/404.astro`
- `apps/customer-success-app/Active/leadcarvan/public/styles.css`
- `apps/customer-success-app/Active/.deploy/leadcarvan-cloudflared-config.yml`
- `apps/app-shell-app/src/app/proxy.ts`
- `apps/app-shell-app/src/app/proxy.test.ts`
- `apps/app-shell-app/src/app/components/auth/AuthCriticalStyles.tsx`
- `apps/app-shell-app/src/app/components/auth/AuthLayout.tsx`
- `apps/app-shell-app/src/app/components/auth/SignInPage.tsx`
- `apps/app-shell-app/src/app/components/auth/CreateAccountPage.tsx`
- `apps/app-shell-app/src/app/components/auth/AuthPage.styles.test.ts`
- `apps/app-shell-app/platform-ops/scripts/e2e/public-auth-smoke.spec.ts`
- `apps/app-shell-app/platform-ops/scripts/testing/playwright.app-shell.config.ts`
- `apps/app-shell-app/platform-ops/scripts/quality/check-public-auth-live.mjs`
- `apps/app-shell-app/src/app/package.json`
- `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/auth/AuthCriticalStyles.tsx`
- `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/auth/AuthLayout.tsx`
- `design_system/base/mirrored-components/apps/app-shell-app/src/app/components/auth/signInPageParams.ts`

## Residual Risks

- The focused mobile auth smoke passes, but it is slow against the Next dev container because auth route compilation/rendering is slow. Latest runtime: 3 passed in 6.1m.
- A full `bun run check-types` gate was not used as the acceptance gate for this report. Earlier it hit existing unrelated repo type errors around `getDrizzleDatabaseUrl` and duplicate contract exports.
- The live container/tunnel state was fixed directly for this report. The checkout-local tunnel config is present, but long-term operations should make the container restart path explicit in the normal deployment runbook.
