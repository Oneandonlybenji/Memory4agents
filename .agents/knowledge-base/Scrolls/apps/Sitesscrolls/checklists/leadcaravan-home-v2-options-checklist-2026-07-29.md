# Lead Caravan home V2 options checklist (2026-07-29)

Owner source: `sites/leadcarvan`
Public host: `leadcaravan.com`

Goal: add a standalone V2 homepage concept route for comparing alternate homepage positioning, then link it from the Lead Caravan HTML site map without replacing the canonical `/` homepage.

## Scope

- [x] Inspect the current Lead Caravan homepage, sitemap grouping, chrome rules, and available site assets before designing the V2 route.
- [x] Add a standalone `/home-v2` Astro page that keeps the current homepage untouched and uses existing Lead Caravan components, tokens, and assets.
- [x] Present a meaningfully different homepage option with real acquisition-system content, clear buyer paths, and route links into existing services, pricing, tools, and contact pages.
- [x] Add `/home-v2` to the site map page in the appropriate public grouping.
- [x] Update the site README when the new route changes the documented page inventory.
- [x] Run the focused Lead Caravan verification gates and record the result.

## Verification

- [x] `bun run --cwd sites/leadcarvan build` - 138 pages built.
- [x] `bun run --cwd sites/leadcarvan check-types` - 0 errors, 0 warnings, 11 existing hints.
- [x] `bun run --cwd sites/leadcarvan sitemap:check` - public XML sitemap up to date with 59 indexable URLs.
- [x] Built HTML proof confirms `/home-v2` exists, is `noindex, follow`, is linked from `/site-map`, and is excluded from the XML sitemap.
- [x] Local preview smoke confirms `http://localhost:4325/home-v2` and `http://localhost:4325/site-map` return HTTP 200.

## Animation and scroll experience pass

- [x] Audit the current `/home-v2` structure and existing Lead Caravan reveal/motion primitives.
- [x] Add a distinctive system-route visual layer with decorative motion that supports reduced motion.
- [x] Add scroll-responsive behavior for route progress, active waypoints, and section depth without hiding content.
- [x] Intensify hover/focus and card motion while keeping links/buttons readable and usable.
- [x] Run the focused Lead Caravan verification gates and record the result.

## Animation pass verification

- [x] `bun run --cwd sites/leadcarvan build` - 138 pages built, including `/home-v2.html`.
- [x] `bun run --cwd sites/leadcarvan check-types` - 0 errors, 0 warnings, 11 existing hints.
- [x] `bun run --cwd sites/leadcarvan sitemap:check` - XML sitemap up to date with 59 indexable URLs.
- [x] Built HTML proof confirms the V2 page includes the scroll meter, signal field, route nav, active stop hooks, motion-ready script, reduced-motion branch, `noindex, follow`, `/site-map` link, and XML sitemap exclusion.
- [x] Local Astro preview smoke confirms `http://127.0.0.1:4321/home-v2` and `http://127.0.0.1:4321/site-map` return HTTP 200.
- [x] Headless Chromium smoke confirms `/home-v2` renders the motion shell, exposes four route stops, retains `noindex, follow`, activates a route stop after scrolling, and updates the scroll-progress CSS variable.
- [x] `git diff --check` passed for the V2 page, checklist, and generated Lead Caravan site artifacts.

## Live deployment verification

- [x] Confirmed `leadcaravan.com` ingress routes the apex catch-all through `leadcaravan-fallback:3012`, which serves `sites/leadcarvan/dist`.
- [x] Confirmed the running fallback container is mounted from the active live checkout and the relevant built artifact hashes match this checkout for `home-v2.html`, `site-map.html`, `sitemap.xml`, and `_astro/home-v2.xArq7LV5.css`.
- [x] Public HTTPS checks returned HTTP 200 for `https://leadcaravan.com/home-v2`, `https://leadcaravan.com/site-map`, and `https://leadcaravan.com/sitemap.xml`.
- [x] Live body assertions confirm `/home-v2` has the V2 title, `noindex, follow`, scroll meter, signal field, route nav, motion-ready script, reduced-motion branch, and that the public site map links `/home-v2` while the XML sitemap excludes it.
- [x] Repeated public samples confirm `/home-v2` is byte-stable across the live edge and every sampled `/site-map` response contains `/home-v2`; site-map hash differences were isolated to Cloudflare email-obfuscation markup near the footer email.
- [x] Public Headless Chromium smoke confirms `https://leadcaravan.com/home-v2` renders the motion shell, exposes four route stops, activates a route stop after scrolling, and updates the scroll-progress CSS variable.

## Below-fold styling pass

- [x] Audit the current below-fold `/home-v2` sections and motion hooks.
- [x] Add a stronger section-chrome system to every below-fold band without changing the canonical homepage.
- [x] Give Options, System, Paths, Offer, and CTA their own visual treatment while preserving clear reading order and links.
- [x] Add below-fold scroll and hover motion with reduced-motion still states.
- [x] Rebuild, run focused checks, and verify the public route after artifacts refresh.

## Below-fold styling verification

- [x] `bun run --cwd sites/leadcarvan build` - 139 pages built, including `/home-v2.html`; sitemap generation reported 60 indexable URLs.
- [x] `bun run --cwd sites/leadcarvan check-types` - 0 errors, 0 warnings, 12 existing hints.
- [x] `bun run --cwd sites/leadcarvan sitemap:check` - XML sitemap up to date with 60 indexable URLs.
- [x] Built artifact assertions confirm `/home-v2.html` plus `/_astro/home-v2.UKCUoG-L.css` include section chrome, system strip, offer sequence, CTA signal, below-fold keyframes, reduced-motion rules, and `noindex, follow`.
- [x] Local preview HTTP checks returned 200 for `http://127.0.0.1:4321/home-v2` and `http://127.0.0.1:4321/site-map` after rerunning preview outside the sandbox.
- [x] Local Headless Chromium checks passed for desktop and mobile: five below-fold section chrome blocks, six system nodes, four offer steps, three CTA signal lanes, no horizontal overflow, and live scroll-state updates.
- [x] Local reduced-motion Chromium check confirms animated CTA signal hides, panel progress settles to `1`, active stop remains set, and mobile has no horizontal overflow.
- [x] Confirmed the active fallback container serves `sites/leadcarvan/dist` from the live-mounted checkout and that `home-v2.html`, `site-map.html`, `sitemap.xml`, and `/_astro/home-v2.UKCUoG-L.css` match the fresh build hashes.
- [x] Public HTTPS checks returned HTTP 200 for `https://leadcaravan.com/home-v2`, `https://leadcaravan.com/site-map`, `https://leadcaravan.com/sitemap.xml`, and `https://leadcaravan.com/_astro/home-v2.UKCUoG-L.css`.
- [x] Public body assertions confirm `/home-v2` has the new below-fold hooks, `/site-map` links `/home-v2`, and the XML sitemap excludes `/home-v2`.
- [x] Public Headless Chromium check confirms the live page has five below-fold section chrome blocks, no horizontal overflow, `noindex, follow`, and active scroll-state updates.
