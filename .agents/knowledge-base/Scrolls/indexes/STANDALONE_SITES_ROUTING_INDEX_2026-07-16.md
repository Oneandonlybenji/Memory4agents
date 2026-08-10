# Standalone Sites Routing Index

Date: 2026-07-16

Execution checklist: [`standalone-sites-routing-index-2026-07-16.md`](../../../Scrolls/checklists/standalone-sites-routing-index-2026-07-16.md)

Related broad audit: [`ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md`](../../../reports/frontend-and-design/ALL_APPS_TOOLS_SITES_ROUTE_ASSET_INDEX_2026-07-15.md)

Machine-readable route index: `.agents/reports/data-exports/standalone-sites-routing-index-2026-07-16.csv`

## Scope and proof lanes

This focused index covers every package under `sites/*`: the seven deployable standalone sites plus `_starter-template`. It reconciles source routes, fresh build output, internal static links/assets, the site registry, tenant registry, compose services, tunnel/edge declarations, and sampled public HTTP behavior.

Build success does not prove DNS, edge ownership, browser rendering, backend handlers, forms, auth, or payment execution. Those lanes remain separately labeled.

## Executive findings

- The seven deployable sites all build from the current checkout. The six Astro builds emitted **215 concrete HTML routes**; WA-AAS built the static root and dynamic catch-all while retaining **36 source-owned public page routes**.
- The starter scaffold is source-only and intentionally excluded from deployable-site build gates; its registry/dependency contract is validated separately.
- The built-HTML crawl found **0 unresolved local route/asset references** across 0 site(s). See the broken-target section for exact paths.
- Public route samples are healthy for Lead Caravan and Your Solar Info. Book With Benji and OneAndOnlyBenji serve page routes but return HTML for their current hero PNG URLs.
- `wa-aas.com` is not routed to its declared public platform owner: every sampled route redirects to the corresponding Lead Caravan route.
- Your HVAC Info remains intentionally non-live and DNS-unresolved. Keystroke Lock remains externally served by Wix; repo-specific nested routes return 404.
- The route audit wrapper is not solid: `bun run dev:domain:origins` still crashes because `parseDockerPortPairs` is no longer exported.
- Registry/config drift remains: the domain ownership map records `wa-aas.com` as contested by App Shell and the `wa-aas` site; Book/One are labeled `cloudflare-pages` in the site registry while the current site README says tunnel tenants; and Lead Caravan source builds to `leadcaravan-marketing` while the registered live origin is `leadcaravan-fallback`.

## Site routing summary

| Site | Routes indexed | Build | Static link crawl | Registry / origin | Public proof | Overall |
| --- | ---: | --- | --- | --- | --- | --- |
| `_starter-template` | 19 | `template-source-only`<br>Intentionally excluded from deployable-site builds; validate the scaffold contract with `bun run sites:starter:validate`. | no unresolved local targets | template only<br>— | `not-applicable` | `not-applicable` |
| `bookwithbenji` | 3 | `pass`<br>Astro built 3 pages. | no unresolved local targets | degraded; bookwithbenji<br>`bookwithbenji` | `pages-healthy-asset-misrouted` | `red` |
| `keystroke-lock` | 9 | `pass-snapshot-fallback`<br>Astro built 6 pages; live site-content request timed out and the committed snapshot was used. | no unresolved local targets | external; keystroke-lock<br>`keystroke-lock` | `external-wix-not-repo-routes` | `yellow` |
| `leadcarvan` | 144 | `pass`<br>Astro built 117 pages. | no unresolved local targets | live; leadcaravan-fallback<br>`leadcaravan-marketing` | `sampled-routes-healthy` | `green` |
| `oneandonlybenji` | 8 | `pass`<br>Astro built 8 pages. | no unresolved local targets | degraded; oneandonlybenji<br>`oneandonlybenji` | `pages-healthy-asset-misrouted` | `red` |
| `wa-aas` | 36 | `pass`<br>Next built static `/` plus dynamic public catch-all. | no unresolved local targets | degraded; front-end<br>`front-end` | `wrong-owner-redirects-to-leadcaravan` | `red` |
| `yourhvacinfo` | 12 | `pass`<br>Astro built 12 pages plus robots and sitemap handlers. | no unresolved local targets | non-live; yourhvacinfo<br>`yourhvacinfo` | `dns-unresolved` | `yellow-intentional` |
| `yoursolarinfo` | 39 | `pass`<br>Astro built 39 pages plus robots and sitemap handlers. | no unresolved local targets | live; yoursolarinfo<br>`yoursolarinfo` | `sampled-routes-healthy` | `green` |

## Registry, tenant, compose, and edge reconciliation

| Site | Domains | Tenant/core status | Registered service | Source-serving service | Edge | Config findings |
| --- | --- | --- | --- | --- | --- | --- |
| `bookwithbenji` | bookwithbenji.com<br>www.bookwithbenji.com | tenant attached | `bookwithbenji` | `bookwithbenji` | `cloudflare-pages` | registry says Cloudflare Pages; sites README says tunnel tenant<br>file-format output on stock nginx lacks an explicit $uri.html rule |
| `keystroke-lock` | keystrokelock.com<br>www.keystrokelock.com | external | `keystroke-lock` | `keystroke-lock` | `external-wix` | external Wix ownership is intentional until cutover |
| `leadcarvan` | leadcaravan.com<br>www.leadcaravan.com | core-host special case | `leadcaravan-fallback` | `leadcaravan-marketing` | `dedicated-cloudflare-tunnel` | live registry uses fallback :3012; source compose service is marketing :3014<br>file-format clean URLs require fallback/custom try_files behavior |
| `oneandonlybenji` | oneandonlybenji.com<br>www.oneandonlybenji.com | tenant attached | `oneandonlybenji` | `oneandonlybenji` | `cloudflare-pages` | registry says Cloudflare Pages; sites README says tunnel tenant |
| `wa-aas` | wa-aas.com<br>www.wa-aas.com | core-host special case | `front-end` | `front-end` | `wa-aas-cloudflare-tunnel` | domain ownership map conflicts between App Shell and site entry |
| `yourhvacinfo` | yourhvacinfo.com<br>www.yourhvacinfo.com | not attached | `yourhvacinfo` | `yourhvacinfo` | `unattached` | registered as non-live/unattached; absent from generated platform tunnel |
| `yoursolarinfo` | yoursolarinfo.com<br>www.yoursolarinfo.com | tenant attached | `yoursolarinfo` | `yoursolarinfo` | `compose-nginx` | aligned |

## Public route samples

| Site | Requested URL | Status | Final URL | Content type | Assessment |
| --- | --- | ---: | --- | --- | --- |
| `bookwithbenji` | `https://bookwithbenji.com/` | 200 | `https://bookwithbenji.com/` | `text/html; charset=utf-8` | route responded |
| `bookwithbenji` | `https://bookwithbenji.com/booking/` | 200 | `https://bookwithbenji.com/booking` | `text/html; charset=utf-8` | route responded |
| `bookwithbenji` | `https://bookwithbenji.com/assets/booking-hero-v2.png` | 200 | `https://bookwithbenji.com/assets/booking-hero-v2.png` | `text/html; charset=utf-8` | asset misrouted as HTML |
| `keystroke-lock` | `https://keystrokelock.com/` | 200 | `https://www.keystrokelock.com/` | `text/html; charset=UTF-8` | route responded |
| `keystroke-lock` | `https://keystrokelock.com/download/` | 404 | `https://www.keystrokelock.com/download` | `text/html; charset=UTF-8` | route missing on public owner |
| `keystroke-lock` | `https://keystrokelock.com/privacy/` | 404 | `https://www.keystrokelock.com/privacy` | `text/html; charset=UTF-8` | route missing on public owner |
| `leadcarvan` | `https://leadcaravan.com/` | 200 | `https://leadcaravan.com/` | `text/html; charset=utf-8` | route responded |
| `leadcarvan` | `https://leadcaravan.com/contact` | 200 | `https://leadcaravan.com/contact` | `text/html; charset=utf-8` | route responded |
| `leadcarvan` | `https://leadcaravan.com/templates/solar` | 200 | `https://leadcaravan.com/templates/solar` | `text/html; charset=utf-8` | route responded |
| `leadcarvan` | `https://leadcaravan.com/login` | 200 | `https://leadcaravan.com/login` | `text/html; charset=utf-8` | route responded |
| `oneandonlybenji` | `https://oneandonlybenji.com/` | 200 | `https://oneandonlybenji.com/` | `text/html; charset=utf-8` | route responded |
| `oneandonlybenji` | `https://oneandonlybenji.com/projects/` | 200 | `https://oneandonlybenji.com/projects/` | `text/html; charset=utf-8` | route responded |
| `oneandonlybenji` | `https://oneandonlybenji.com/assets/brand-hero-v2.png` | 200 | `https://oneandonlybenji.com/assets/brand-hero-v2.png` | `text/html; charset=utf-8` | asset misrouted as HTML |
| `wa-aas` | `https://wa-aas.com/` | 200 | `https://leadcaravan.com/` | `text/html; charset=utf-8` | cross-domain redirect |
| `wa-aas` | `https://wa-aas.com/login` | 200 | `https://leadcaravan.com/login` | `text/html; charset=utf-8` | cross-domain redirect |
| `wa-aas` | `https://wa-aas.com/features` | 200 | `https://leadcaravan.com/features` | `text/html; charset=utf-8` | cross-domain redirect |
| `wa-aas` | `https://wa-aas.com/crm` | 200 | `https://leadcaravan.com/login?returnTo=%2Fcrm&proxyAlert=no_session` | `text/html; charset=utf-8` | cross-domain redirect |
| `yourhvacinfo` | `https://yourhvacinfo.com/` | 000 | `https://yourhvacinfo.com/` | — | DNS unresolved |
| `yourhvacinfo` | `https://yourhvacinfo.com/hvac/` | 000 | `https://yourhvacinfo.com/hvac/` | — | DNS unresolved |
| `yourhvacinfo` | `https://yourhvacinfo.com/sitemap.xml` | 000 | `https://yourhvacinfo.com/sitemap.xml` | — | DNS unresolved |
| `yoursolarinfo` | `https://yoursolarinfo.com/` | 200 | `https://yoursolarinfo.com/` | `text/html` | route responded |
| `yoursolarinfo` | `https://yoursolarinfo.com/solar/` | 200 | `https://yoursolarinfo.com/solar/` | `text/html` | route responded |
| `yoursolarinfo` | `https://yoursolarinfo.com/partners/solar-installers/apply/` | 200 | `https://yoursolarinfo.com/partners/solar-installers/apply/` | `text/html` | route responded |
| `yoursolarinfo` | `https://yoursolarinfo.com/sitemap.xml` | 200 | `https://yoursolarinfo.com/sitemap.xml` | `text/xml` | route responded |

## Broken built-page targets

No unresolved local built-page targets were found.

## Complete route index

| Site | Route | Kind | Source | Build output | Link status | Public status |
| --- | --- | --- | --- | --- | --- | --- |
| `_starter-template` | `/` | `source-page` | `sites/_starter-template/src/pages/index.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/404` | `source-page` | `sites/_starter-template/src/pages/404.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/animations` | `source-page` | `sites/_starter-template/src/pages/animations.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/booking` | `source-page` | `sites/_starter-template/src/pages/booking.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/booking/confirmed` | `source-page` | `sites/_starter-template/src/pages/booking/confirmed.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/careers` | `source-page` | `sites/_starter-template/src/pages/careers.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/careers/apply` | `source-page` | `sites/_starter-template/src/pages/careers/apply.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/checkout` | `source-page` | `sites/_starter-template/src/pages/checkout.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/contact` | `source-page` | `sites/_starter-template/src/pages/contact.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/contact/thanks` | `source-page` | `sites/_starter-template/src/pages/contact/thanks.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/cookies` | `source-page` | `sites/_starter-template/src/pages/cookies.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/estimate` | `source-page` | `sites/_starter-template/src/pages/estimate.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/faq` | `source-page` | `sites/_starter-template/src/pages/faq.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/hero-sections` | `source-page` | `sites/_starter-template/src/pages/hero-sections.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/privacy` | `source-page` | `sites/_starter-template/src/pages/privacy.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/quiz` | `source-page` | `sites/_starter-template/src/pages/quiz.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/terms` | `source-page` | `sites/_starter-template/src/pages/terms.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/webinar` | `source-page` | `sites/_starter-template/src/pages/webinar.astro` | — | `template-source-only` | `not-applicable` |
| `_starter-template` | `/webinar/confirmed` | `source-page` | `sites/_starter-template/src/pages/webinar/confirmed.astro` | — | `template-source-only` | `not-applicable` |
| `bookwithbenji` | `/` | `built-static-page` | `sites/bookwithbenji/src/pages/index.astro` | `sites/bookwithbenji/dist/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `bookwithbenji` | `/booking` | `built-static-page` | `sites/bookwithbenji/src/pages/booking.astro` | `sites/bookwithbenji/dist/booking.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `bookwithbenji` | `/booking/confirmed` | `built-static-page` | `sites/bookwithbenji/src/pages/booking/confirmed.astro` | `sites/bookwithbenji/dist/booking/confirmed.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `keystroke-lock` | `/` | `built-static-page` | `sites/keystroke-lock/src/pages/index.astro` | `sites/keystroke-lock/dist/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/404` | `built-static-page` | `sites/keystroke-lock/src/pages/404.astro` | `sites/keystroke-lock/dist/404.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/checkout` | `built-static-page` | `sites/keystroke-lock/src/pages/checkout.astro` | `sites/keystroke-lock/dist/checkout/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/download` | `built-static-page` | `sites/keystroke-lock/src/pages/download.astro` | `sites/keystroke-lock/dist/download/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/plans/annual` | `built-generated-page` | `sites/keystroke-lock/src/pages/plans/[id].astro` | `sites/keystroke-lock/dist/plans/annual/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/plans/family` | `built-generated-page` | `sites/keystroke-lock/src/pages/plans/[id].astro` | `sites/keystroke-lock/dist/plans/family/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/plans/personal` | `built-generated-page` | `sites/keystroke-lock/src/pages/plans/[id].astro` | `sites/keystroke-lock/dist/plans/personal/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/privacy` | `built-static-page` | `sites/keystroke-lock/src/pages/privacy.astro` | `sites/keystroke-lock/dist/privacy/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `keystroke-lock` | `/terms` | `built-static-page` | `sites/keystroke-lock/src/pages/terms.astro` | `sites/keystroke-lock/dist/terms/index.html` | `built-links-resolve` | `external-wix-not-repo-routes` |
| `leadcarvan` | `/` | `built-static-page` | `sites/leadcarvan/src/pages/index.astro` | `sites/leadcarvan/dist/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/404` | `built-static-page` | `sites/leadcarvan/src/pages/404.astro` | `sites/leadcarvan/dist/404.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/about` | `built-static-page` | `sites/leadcarvan/src/pages/about.astro` | `sites/leadcarvan/dist/about.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/accountants` | `built-static-page` | `sites/leadcarvan/src/pages/accountants.astro` | `sites/leadcarvan/dist/accountants.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/animations` | `built-static-page` | `sites/leadcarvan/src/pages/animations.astro` | `sites/leadcarvan/dist/animations.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/api` | `built-static-page` | `sites/leadcarvan/src/pages/api.astro` | `sites/leadcarvan/dist/api.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/auth/callback` | `built-static-page` | `sites/leadcarvan/src/pages/auth/callback.astro` | `sites/leadcarvan/dist/auth/callback.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/backgrounds` | `built-static-page` | `sites/leadcarvan/src/pages/backgrounds.astro` | `sites/leadcarvan/dist/backgrounds.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/booking` | `built-static-page` | `sites/leadcarvan/src/pages/booking.astro` | `sites/leadcarvan/dist/booking.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/booking/confirmed` | `built-static-page` | `sites/leadcarvan/src/pages/booking/confirmed.astro` | `sites/leadcarvan/dist/booking/confirmed.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/calendars` | `built-static-page` | `sites/leadcarvan/src/pages/calendars.astro` | `sites/leadcarvan/dist/calendars.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers` | `built-static-page` | `sites/leadcarvan/src/pages/careers.astro` | `sites/leadcarvan/dist/careers.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/apply` | `built-static-page` | `sites/leadcarvan/src/pages/careers/apply.astro` | `sites/leadcarvan/dist/careers/apply.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles` | `built-static-page` | `sites/leadcarvan/src/pages/careers/roles.astro` | `sites/leadcarvan/dist/careers/roles.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles/acquisition-operator` | `built-generated-page` | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/acquisition-operator.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles/frontend-engineer-sites` | `built-generated-page` | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/frontend-engineer-sites.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles/funnel-analyst` | `built-generated-page` | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/funnel-analyst.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles/lifecycle-marketer` | `built-generated-page` | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/lifecycle-marketer.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/careers/roles/operations-coordinator` | `built-generated-page` | `sites/leadcarvan/src/pages/careers/roles/[slug].astro` | `sites/leadcarvan/dist/careers/roles/operations-coordinator.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/carousels` | `built-static-page` | `sites/leadcarvan/src/pages/carousels.astro` | `sites/leadcarvan/dist/carousels.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/cart` | `built-static-page` | `sites/leadcarvan/src/pages/cart.astro` | `sites/leadcarvan/dist/cart.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/case-studies` | `built-static-page` | `sites/leadcarvan/src/pages/case-studies.astro` | `sites/leadcarvan/dist/case-studies.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/changelog` | `built-static-page` | `sites/leadcarvan/src/pages/changelog.astro` | `sites/leadcarvan/dist/changelog.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/charts` | `built-static-page` | `sites/leadcarvan/src/pages/charts.astro` | `sites/leadcarvan/dist/charts.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/chat-widgets` | `built-static-page` | `sites/leadcarvan/src/pages/chat-widgets.astro` | `sites/leadcarvan/dist/chat-widgets.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout` | `built-static-page` | `sites/leadcarvan/src/pages/checkout.astro` | `sites/leadcarvan/dist/checkout.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout_test` | `built-static-page` | `sites/leadcarvan/src/pages/checkout_test.astro` | `sites/leadcarvan/dist/checkout_test.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout-custom` | `built-static-page` | `sites/leadcarvan/src/pages/checkout-custom.astro` | `sites/leadcarvan/dist/checkout-custom.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout-deposit` | `built-static-page` | `sites/leadcarvan/src/pages/checkout-deposit.astro` | `sites/leadcarvan/dist/checkout-deposit.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout-launch-kit` | `built-static-page` | `sites/leadcarvan/src/pages/checkout-launch-kit.astro` | `sites/leadcarvan/dist/checkout-launch-kit.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout-packages` | `built-static-page` | `sites/leadcarvan/src/pages/checkout-packages.astro` | `sites/leadcarvan/dist/checkout-packages.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/checkout/success` | `built-static-page` | `sites/leadcarvan/src/pages/checkout/success.astro` | `sites/leadcarvan/dist/checkout/success.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/community` | `built-static-page` | `sites/leadcarvan/src/pages/community.astro` | `sites/leadcarvan/dist/community.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/confirm-email` | `built-static-page` | `sites/leadcarvan/src/pages/confirm-email.astro` | `sites/leadcarvan/dist/confirm-email.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/contact` | `built-static-page` | `sites/leadcarvan/src/pages/contact.astro` | `sites/leadcarvan/dist/contact.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/cookies` | `built-static-page` | `sites/leadcarvan/src/pages/cookies.astro` | `sites/leadcarvan/dist/cookies.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/create-account` | `built-static-page` | `sites/leadcarvan/src/pages/create-account.astro` | `sites/leadcarvan/dist/create-account.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/custom-hostname` | `built-static-page` | `sites/leadcarvan/src/pages/custom-hostname.astro` | `sites/leadcarvan/dist/custom-hostname.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/design-lab` | `built-static-page` | `sites/leadcarvan/src/pages/design-lab.astro` | `sites/leadcarvan/dist/design-lab.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/docs` | `built-static-page` | `sites/leadcarvan/src/pages/docs.astro` | `sites/leadcarvan/dist/docs.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/estimate/cost-per-lead` | `built-static-page` | `sites/leadcarvan/src/pages/estimate/cost-per-lead.astro` | `sites/leadcarvan/dist/estimate/cost-per-lead.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/estimate/quote` | `built-static-page` | `sites/leadcarvan/src/pages/estimate/quote.astro` | `sites/leadcarvan/dist/estimate/quote.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/estimate/roi` | `built-static-page` | `sites/leadcarvan/src/pages/estimate/roi.astro` | `sites/leadcarvan/dist/estimate/roi.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/faq` | `built-static-page` | `sites/leadcarvan/src/pages/faq.astro` | `sites/leadcarvan/dist/faq.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/features` | `built-static-page` | `sites/leadcarvan/src/pages/features.astro` | `sites/leadcarvan/dist/features.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/fonts` | `built-static-page` | `sites/leadcarvan/src/pages/fonts.astro` | `sites/leadcarvan/dist/fonts.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/footer-gallery` | `built-static-page` | `sites/leadcarvan/src/pages/footer-gallery.astro` | `sites/leadcarvan/dist/footer-gallery.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/forgot-password` | `built-static-page` | `sites/leadcarvan/src/pages/forgot-password.astro` | `sites/leadcarvan/dist/forgot-password.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/forms` | `built-static-page` | `sites/leadcarvan/src/pages/forms.astro` | `sites/leadcarvan/dist/forms.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides` | `built-static-page` | `sites/leadcarvan/src/pages/guides/index.astro` | `sites/leadcarvan/dist/guides.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/agency-vs-in-house` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/agency-vs-in-house.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/lead-generation-cost` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-generation-cost.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/lead-generation-glossary` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-generation-glossary.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/lead-qualification` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/lead-qualification.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/speed-to-lead` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/speed-to-lead.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/guides/what-is-lead-generation` | `built-generated-page` | `sites/leadcarvan/src/pages/guides/[slug].astro` | `sites/leadcarvan/dist/guides/what-is-lead-generation.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/header-variants` | `built-static-page` | `sites/leadcarvan/src/pages/header-variants.astro` | `sites/leadcarvan/dist/header-variants.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/help` | `built-static-page` | `sites/leadcarvan/src/pages/help.astro` | `sites/leadcarvan/dist/help.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/hero-sections` | `built-static-page` | `sites/leadcarvan/src/pages/hero-sections.astro` | `sites/leadcarvan/dist/hero-sections.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/home-v2` | `built-static-page` | `sites/leadcarvan/src/pages/home-v2.astro` | `sites/leadcarvan/dist/home-v2.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/icons` | `built-static-page` | `sites/leadcarvan/src/pages/icons.astro` | `sites/leadcarvan/dist/icons.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/image-gallery` | `built-static-page` | `sites/leadcarvan/src/pages/image-gallery.astro` | `sites/leadcarvan/dist/image-gallery.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/image-qa` | `built-static-page` | `sites/leadcarvan/src/pages/image-qa.astro` | `sites/leadcarvan/dist/image-qa.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/integrations-marketplace` | `built-static-page` | `sites/leadcarvan/src/pages/integrations-marketplace.astro` | `sites/leadcarvan/dist/integrations-marketplace.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/launch-kit` | `built-static-page` | `sites/leadcarvan/src/pages/launch-kit.astro` | `sites/leadcarvan/dist/launch-kit.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/launch-kit/access` | `built-static-page` | `sites/leadcarvan/src/pages/launch-kit/access.astro` | `sites/leadcarvan/dist/launch-kit/access.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/lead-gen/company-enrichment` | `built-static-page` | `sites/leadcarvan/src/pages/lead-gen/company-enrichment.astro` | `sites/leadcarvan/dist/lead-gen/company-enrichment.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/lead-gen/property-enrichment` | `built-static-page` | `sites/leadcarvan/src/pages/lead-gen/property-enrichment.astro` | `sites/leadcarvan/dist/lead-gen/property-enrichment.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/lead-gen/prospect-map` | `built-static-page` | `sites/leadcarvan/src/pages/lead-gen/prospect-map.astro` | `sites/leadcarvan/dist/lead-gen/prospect-map.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/login` | `built-static-page` | `sites/leadcarvan/src/pages/login.astro` | `sites/leadcarvan/dist/login.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/masking` | `built-static-page` | `sites/leadcarvan/src/pages/masking.astro` | `sites/leadcarvan/dist/masking.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches` | `built-static-page` | `sites/leadcarvan/src/pages/niches/index.astro` | `sites/leadcarvan/dist/niches.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/cabinet-maker` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/cabinet-maker.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/digital-product` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/digital-product.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/electrician` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/electrician.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/hvac` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/hvac.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/landscaping` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/landscaping.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/mergers-acquisitions` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/mergers-acquisitions.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/plumbing` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/plumbing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/real-estate` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/real-estate.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/roofing` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/roofing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/solar` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/solar.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/niches/supplement` | `built-generated-page` | `sites/leadcarvan/src/pages/niches/[slug].astro` | `sites/leadcarvan/dist/niches/supplement.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/onboarding` | `built-static-page` | `sites/leadcarvan/src/pages/onboarding.astro` | `sites/leadcarvan/dist/onboarding.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/pop-ups` | `built-static-page` | `sites/leadcarvan/src/pages/pop-ups.astro` | `sites/leadcarvan/dist/pop-ups.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/press` | `built-static-page` | `sites/leadcarvan/src/pages/press.astro` | `sites/leadcarvan/dist/press.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/pricing` | `built-static-page` | `sites/leadcarvan/src/pages/pricing.astro` | `sites/leadcarvan/dist/pricing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/privacy` | `built-static-page` | `sites/leadcarvan/src/pages/privacy.astro` | `sites/leadcarvan/dist/privacy.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/products` | `built-static-page` | `sites/leadcarvan/src/pages/products.astro` | `sites/leadcarvan/dist/products.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/quiz/niche-fit` | `built-static-page` | `sites/leadcarvan/src/pages/quiz/niche-fit.astro` | `sites/leadcarvan/dist/quiz/niche-fit.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/quiz/package-fit` | `built-static-page` | `sites/leadcarvan/src/pages/quiz/package-fit.astro` | `sites/leadcarvan/dist/quiz/package-fit.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/quiz/readiness` | `built-static-page` | `sites/leadcarvan/src/pages/quiz/readiness.astro` | `sites/leadcarvan/dist/quiz/readiness.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/reset-password` | `built-static-page` | `sites/leadcarvan/src/pages/reset-password.astro` | `sites/leadcarvan/dist/reset-password.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/section-gallery` | `built-static-page` | `sites/leadcarvan/src/pages/section-gallery.astro` | `sites/leadcarvan/dist/section-gallery.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/security` | `built-static-page` | `sites/leadcarvan/src/pages/security.astro` | `sites/leadcarvan/dist/security.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/services` | `built-static-page` | `sites/leadcarvan/src/pages/services.astro` | `sites/leadcarvan/dist/services.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/shopify/editions/winter2026` | `built-static-page` | `sites/leadcarvan/src/pages/shopify/editions/winter2026.astro` | `sites/leadcarvan/dist/shopify/editions/winter2026.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/sign-in` | `built-static-page` | `sites/leadcarvan/src/pages/sign-in.astro` | `sites/leadcarvan/dist/sign-in.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/site-map` | `built-static-page` | `sites/leadcarvan/src/pages/site-map.astro` | `sites/leadcarvan/dist/site-map.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/site-preview/example` | `built-generated-page` | `sites/leadcarvan/src/pages/site-preview/[shareToken].astro` | `sites/leadcarvan/dist/site-preview/example.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/status` | `built-static-page` | `sites/leadcarvan/src/pages/status.astro` | `sites/leadcarvan/dist/status.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/surveys` | `built-static-page` | `sites/leadcarvan/src/pages/surveys.astro` | `sites/leadcarvan/dist/surveys.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/cabinet-maker` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/cabinet-maker.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/digital-product` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/digital-product.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/electrician` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/electrician.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/hvac` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/hvac.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/landscaping` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/landscaping.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/ma-advisory` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/ma-advisory.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/plumbing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/plumbing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/real-estate` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/real-estate.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/roofing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/roofing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/solar` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/solar.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/astro/supplement` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/astro/[slug].astro` | `sites/leadcarvan/dist/templates/astro/supplement.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/cabinet-maker` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/cabinet-maker.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/digital-product` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/digital-product.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/electrician` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/electrician.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/hvac` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/hvac.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/landscaping` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/landscaping.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/mergers-acquisitions` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/mergers-acquisitions.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/plumbing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/plumbing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/real-estate` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/real-estate.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/roofing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/roofing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/solar` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/solar.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/supplement` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/[slug].astro` | `sites/leadcarvan/dist/templates/supplement.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/cabinet-maker` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/cabinet-maker.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/digital-product` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/digital-product.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/electrician` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/electrician.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/hvac` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/hvac.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/landscaping` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/landscaping.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/ma-advisory` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/ma-advisory.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/plumbing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/plumbing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/real-estate` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/real-estate.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/roofing` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/roofing.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/solar` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/solar.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/templates/vite/supplement` | `built-generated-page` | `sites/leadcarvan/src/pages/templates/vite/[slug].astro` | `sites/leadcarvan/dist/templates/vite/supplement.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/terms` | `built-static-page` | `sites/leadcarvan/src/pages/terms.astro` | `sites/leadcarvan/dist/terms.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/tools` | `built-static-page` | `sites/leadcarvan/src/pages/tools.astro` | `sites/leadcarvan/dist/tools.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/verify-email` | `built-static-page` | `sites/leadcarvan/src/pages/verify-email.astro` | `sites/leadcarvan/dist/verify-email.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/videos` | `built-static-page` | `sites/leadcarvan/src/pages/videos.astro` | `sites/leadcarvan/dist/videos.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/vsl` | `built-static-page` | `sites/leadcarvan/src/pages/vsl.astro` | `sites/leadcarvan/dist/vsl.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/vsl/thank-you` | `built-static-page` | `sites/leadcarvan/src/pages/vsl/thank-you.astro` | `sites/leadcarvan/dist/vsl/thank-you.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/webinar` | `built-static-page` | `sites/leadcarvan/src/pages/webinar.astro` | `sites/leadcarvan/dist/webinar.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/webinar/confirmed` | `built-static-page` | `sites/leadcarvan/src/pages/webinar/confirmed.astro` | `sites/leadcarvan/dist/webinar/confirmed.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `leadcarvan` | `/webinar/watch` | `built-static-page` | `sites/leadcarvan/src/pages/webinar/watch.astro` | `sites/leadcarvan/dist/webinar/watch.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `oneandonlybenji` | `/` | `built-static-page` | `sites/oneandonlybenji/src/pages/index.astro` | `sites/oneandonlybenji/dist/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/bio` | `built-static-page` | `sites/oneandonlybenji/src/pages/bio.astro` | `sites/oneandonlybenji/dist/bio/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/contact` | `built-static-page` | `sites/oneandonlybenji/src/pages/contact.astro` | `sites/oneandonlybenji/dist/contact/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/media` | `built-static-page` | `sites/oneandonlybenji/src/pages/media.astro` | `sites/oneandonlybenji/dist/media/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/point-of-view` | `built-static-page` | `sites/oneandonlybenji/src/pages/point-of-view.astro` | `sites/oneandonlybenji/dist/point-of-view/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/privacy` | `built-static-page` | `sites/oneandonlybenji/src/pages/privacy.astro` | `sites/oneandonlybenji/dist/privacy/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/projects` | `built-static-page` | `sites/oneandonlybenji/src/pages/projects.astro` | `sites/oneandonlybenji/dist/projects/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `oneandonlybenji` | `/terms` | `built-static-page` | `sites/oneandonlybenji/src/pages/terms.astro` | `sites/oneandonlybenji/dist/terms/index.html` | `built-links-resolve` | `pages-healthy-asset-misrouted` |
| `wa-aas` | `/` | `source-page` | `sites/wa-aas/src/app/(marketing)/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/about` | `source-page` | `sites/wa-aas/src/app/(company)/about/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/api` | `source-page` | `sites/wa-aas/src/app/(marketing)/api/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/auth/callback` | `source-page` | `sites/wa-aas/src/app/(auth)/auth/callback/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/careers` | `source-page` | `sites/wa-aas/src/app/(company)/careers/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/cart` | `source-page` | `sites/wa-aas/src/app/(commerce)/cart/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/changelog` | `source-page` | `sites/wa-aas/src/app/(marketing)/changelog/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/checkout` | `source-page` | `sites/wa-aas/src/app/(commerce)/checkout/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/checkout/success` | `source-page` | `sites/wa-aas/src/app/(commerce)/checkout/success/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/community` | `source-page` | `sites/wa-aas/src/app/(company)/community/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/confirm-email` | `source-page` | `sites/wa-aas/src/app/(auth)/confirm-email/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/contact` | `source-page` | `sites/wa-aas/src/app/(company)/contact/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/cookies` | `source-page` | `sites/wa-aas/src/app/(legal)/cookies/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/create-account` | `source-page` | `sites/wa-aas/src/app/(auth)/create-account/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/custom-hostname` | `source-page` | `sites/wa-aas/src/app/(publishing)/custom-hostname/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/docs` | `source-page` | `sites/wa-aas/src/app/(marketing)/docs/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/features` | `source-page` | `sites/wa-aas/src/app/(marketing)/features/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/forgot-password` | `source-page` | `sites/wa-aas/src/app/(auth)/forgot-password/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/help` | `source-page` | `sites/wa-aas/src/app/(company)/help/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/hvac` | `source-page` | `sites/wa-aas/src/app/(marketing)/hvac/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/integrations-marketplace` | `source-page` | `sites/wa-aas/src/app/(marketing)/integrations-marketplace/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/lead-caravan` | `source-page` | `sites/wa-aas/src/app/(marketing)/lead-caravan/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/login` | `source-page` | `sites/wa-aas/src/app/(auth)/login/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/press` | `source-page` | `sites/wa-aas/src/app/(company)/press/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/pricing` | `source-page` | `sites/wa-aas/src/app/(marketing)/pricing/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/privacy` | `source-page` | `sites/wa-aas/src/app/(legal)/privacy/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/reset-password` | `source-page` | `sites/wa-aas/src/app/(auth)/reset-password/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/roofing` | `source-page` | `sites/wa-aas/src/app/(marketing)/roofing/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/security` | `source-page` | `sites/wa-aas/src/app/(legal)/security/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/shopify/editions/winter2026` | `source-page` | `sites/wa-aas/src/app/(showcase)/shopify/editions/winter2026/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/sign-in` | `source-page` | `sites/wa-aas/src/app/(auth)/sign-in/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/site-preview/:shareToken` | `dynamic-source-page` | `sites/wa-aas/src/app/(publishing)/site-preview/[shareToken]/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/solar` | `source-page` | `sites/wa-aas/src/app/(marketing)/solar/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/status` | `source-page` | `sites/wa-aas/src/app/(marketing)/status/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/terms` | `source-page` | `sites/wa-aas/src/app/(legal)/terms/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `wa-aas` | `/verify-email` | `source-page` | `sites/wa-aas/src/app/(auth)/verify-email/page.tsx` | — | `dynamic-runtime-source-owned` | `wrong-owner-redirects-to-leadcaravan` |
| `yourhvacinfo` | `/` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/contact` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/contact/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/contractors` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/contractors/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/disclosure` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/disclosure/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac/ac-furnace-heat-pump-cost` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/ac-furnace-heat-pump-cost/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac/compare-hvac-quotes` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/compare-hvac-quotes/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac/hvac-financing-rebates` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/hvac-financing-rebates/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac/is-it-time-to-replace-your-hvac` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/is-it-time-to-replace-your-hvac/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/hvac/right-size-hvac-system` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/hvac/right-size-hvac-system/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/privacy` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/privacy/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yourhvacinfo` | `/terms` | `built-generated-page` | `sites/yourhvacinfo/src/pages/[...route].astro` | `sites/yourhvacinfo/dist/terms/index.html` | `built-links-resolve` | `dns-unresolved` |
| `yoursolarinfo` | `/` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/contact` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/contact/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/disclosure` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/disclosure/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/apply` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/apply/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/compliance-requirements` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/compliance-requirements/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/lead-qualification-standards` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/lead-qualification-standards/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/partner-fit-review` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/partner-fit-review/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/program` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/program/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/sample-consumer-journey-lead-handoff` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/sample-consumer-journey-lead-handoff/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/partners/solar-installers/territory-routing-response-sla` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/partners/solar-installers/territory-routing-response-sla/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/privacy` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/privacy/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/file-solar-complaints` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/file-solar-complaints/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/hidden-dealer-fees-solar-loans` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/hidden-dealer-fees-solar-loans/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/installer-went-out-of-business` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/installer-went-out-of-business/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/misled-about-solar-loan` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/misled-about-solar-loan/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/pace-solar-liens-property-tax-payments` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/pace-solar-liens-property-tax-payments/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/solar-contract-document-checklist` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/solar-contract-document-checklist/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar-debt-relief/solar-loan-payment-jump-after-tax-credit` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar-debt-relief/solar-loan-payment-jump-after-tax-credit/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/arizona` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/arizona/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/california` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/california/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/compare-solar-quotes` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/compare-solar-quotes/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/florida` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/florida/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/homeowner-solar-project-tracker` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/homeowner-solar-project-tracker/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/is-solar-worth-it-2026` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/is-solar-worth-it-2026/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/massachusetts` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/massachusetts/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/net-metering-utility-bill-credits` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/net-metering-utility-bill-credits/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/nevada` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/nevada/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/new-jersey` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/new-jersey/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/new-york` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/new-york/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/roof-solar-readiness-checklist` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/roof-solar-readiness-checklist/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/solar-financing-options` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/solar-financing-options/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/solar-panel-cost-cash-loan-lease-ppa` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/solar-panel-cost-cash-loan-lease-ppa/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/solar-savings-estimator` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/solar-savings-estimator/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/solar-scam-checklist` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/solar-scam-checklist/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/solar/texas` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/solar/texas/index.html` | `built-links-resolve` | `sampled-routes-healthy` |
| `yoursolarinfo` | `/terms` | `built-generated-page` | `sites/yoursolarinfo/src/pages/[...route].astro` | `sites/yoursolarinfo/dist/terms/index.html` | `built-links-resolve` | `sampled-routes-healthy` |

## Verification record

- Deployable builds:
  - `_starter-template`: `template-source-only` — Intentionally excluded from deployable-site builds; validate the scaffold contract with `bun run sites:starter:validate`.
  - `bookwithbenji`: `pass` — Astro built 3 pages.
  - `keystroke-lock`: `pass-snapshot-fallback` — Astro built 6 pages; live site-content request timed out and the committed snapshot was used.
  - `leadcarvan`: `pass` — Astro built 117 pages.
  - `oneandonlybenji`: `pass` — Astro built 8 pages.
  - `wa-aas`: `pass` — Next built static `/` plus dynamic public catch-all.
  - `yourhvacinfo`: `pass` — Astro built 12 pages plus robots and sitemap handlers.
  - `yoursolarinfo`: `pass` — Astro built 39 pages plus robots and sitemap handlers.
- Focused tests/checks:
  - `leadcarvan`: 24/24 focused route/auth/booking tests passed.
  - `wa-aas`: 26 assertions passed; route-contract suite blocked by missing @wa-aas/experience-sdk/react.
  - `oneandonlybenji`: site-local check script is stale: it scans the source root as built output and reports false /dist routes plus missing public/* files.
- Domain-origin wrapper: failed before probes on the missing `parseDockerPortPairs` export.
- Public HTTP: sampled with redirect-following `curl` on 2026-07-16; exact results are listed above.
- Local HTTP/browser proof: not collected; the static sites were built and crawled from `dist/`, and WA-AAS was source/build tested.

## Priority fixes

1. Restore `wa-aas.com` hostname ownership so platform/auth/product routes do not cross-brand redirect to Lead Caravan.
2. Fix the source-owned broken assets: make Book With Benji's nested confirmation-page asset URLs root-relative and restore/remove Your HVAC Info's missing `/styles.css` reference.
3. Fix Book With Benji and OneAndOnlyBenji public static-asset routing so hero PNG paths return image bytes and correct content types.
4. Repair `bun run dev:domain:origins` and add it to the site-routing acceptance lane.
5. Reconcile `sites.registry.json`, `sites/README.md`, tenant registry, and tunnel docs around Cloudflare Pages versus tunnel ownership.
6. Add an explicit clean-URL nginx configuration for file-format Astro sites, or keep them behind an owner that implements `$uri.html` resolution.
7. Repair or retire `sites/oneandonlybenji/check-site.mjs`; it currently treats its source directory as deployed output.
8. Keep `_starter-template` source-only policy and dependency declarations covered by `bun run sites:starter:validate`; require copied sites to install and lock their own dependencies before promotion.

## Sources

- `sites/README.md`
- `apps/app-shell-app/platform-ops/scripts/config/sites.registry.json`
- `apps/app-shell-app/src/config/tenants.ts`
- `apps/app-shell-app/platform-ops/scripts/config/domains.mjs`
- `launch/compose.sites.yaml`
- `launch/cloudflared/wa-aas.yml`
- `launch/cloudflared/leadcaravan-legacy.yml`
- `launch/cloudflared/README.md`
- `sites/*/astro.config.mjs`
- `sites/wa-aas/src/app`
- `sites/*/src/pages`
- `sites/*/dist`
