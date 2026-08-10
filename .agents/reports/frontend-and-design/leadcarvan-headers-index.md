# Lead Caravan — Header Index

Index of every header on the Lead Caravan site (`sites/leadcarvan`).
Generated 2026-06-26; component contract updated 2026-07-25 for the P11 grouped-menu pass. Source of truth: the files cited below.

## 2026-07-26 Triage Update

This report is retained as a historical 2026-06-26 page inventory and as
current header-contract context; it is no longer an exhaustive current page
map. The active source-owned contract now lives in
`sites/leadcarvan/src/components/SiteHeader.astro`,
`sites/leadcarvan/src/lib/chrome.ts`,
`sites/leadcarvan/src/lib/chrome.test.ts`,
`sites/leadcarvan/src/components/PublicRoutePage.astro`, and
`sites/leadcarvan/src/components/CheckoutShell.astro`. The current generated
sitemap source is `sites/leadcarvan/src/data/sitemap-page-index.generated.ts`;
`bun -e "import { sitemapPageIndex } from './sites/leadcarvan/src/data/sitemap-page-index.generated.ts'; console.log(Object.keys(sitemapPageIndex).length);"`
reported 137 entries on 2026-07-26.

Use the sections below for the documented header variants, wrapper paths, and
historical consolidation rationale. Rebuild or re-count the generated sitemap
and run `bun test sites/leadcarvan/src/lib/chrome.test.ts` before treating any
page-count claim as current.

**Summary (historical page inventory from 2026-06-26):** 1 header component · 3 variants · **63 pages, every page renders
exactly one header** → **30 `full` · 22 `focused` · 11 `minimal`**. Pages reach
the header three ways: directly (`<SiteHeader>`), via `PublicRoutePage`, or via
`CheckoutShell`. Earlier the site had ~9 hand-copied inline `<header>` blocks;
those were consolidated. The only remaining inline `<header>` is the chat-widget
chrome (not a site header). Design rationale lives in
[`leadcarvan-header-footer-strategy.md`](./leadcarvan-header-footer-strategy.md).

---

## 1. The header component

`src/components/SiteHeader.astro` — sticky primary nav. Renders logo +
`ThemeToggle` always; the rest is variant-driven. `SoundToggle` is present in
the topbar on wider viewports and moves into the opened mobile menu on phones.

| Variant | Used for | Renders | Login button |
| --- | --- | --- | --- |
| `full` (default) | Evaluation / marketing | Logo + grouped full nav (6 top-level entries), desktop disclosures, mobile grouped menu, sound, theme, login | yes |
| `focused` | Conversion / campaign landers | Logo + ONE contextual link (`cta` prop) + theme + login | yes |
| `minimal` | Auth / account (inside identity flow) | Logo + theme only — no nav, no login | no |

**Props:** `variant`, `cta` ({href,label}, focused only), `login` (bool, default
on except minimal), `secondary` ({href,label,class}). Note `secondary`
**replaces the trailing login button** — it's the trailing-action override, used
by checkout surfaces to swap in e.g. "Need help?".

**`full` nav links:** six top-level entries in buyer order: Services · Niches ·
Products · Pricing · Case studies · Contact. Services/Niches/Products expose
click-activated grouped disclosure panels on desktop and stacked grouped
sections in the mobile menu (`NAV_LINKS`, `SiteHeader.astro`). Login href →
`https://app.leadcaravan.com/login?returnTo=%2Flaunchpad`.

**Markup / hooks:** renders `<header class="site-header" id="top" data-elevate>`
— `#top` is the back-to-top anchor; `data-elevate` drives the on-scroll shadow.

**Responsive:** the link row (`.site-nav-links`) collapses below 60rem, where
the grouped mobile disclosure takes over. At phone widths the full header keeps
brand + menu + theme in the topbar and moves sound/Login/action buttons inside
the opened panel.

**A11y:** `<nav aria-label="Primary">`; real links stay real links, desktop and
mobile panels use native `<details>/<summary>` disclosures, `public/app.js`
syncs `aria-expanded` and closes on Esc/click-outside/focus-leave, and the
site intentionally avoids ARIA `menu`/`menubar` roles for normal navigation.
Active links get `aria-current="page"` and active disclosure groups get the
same accent route dash. Because the site builds with `build.format: "file"`,
SiteHeader normalizes `Astro.url.pathname` (`/pricing.html` → `/pricing`) so
active-state matches.

---

## 2. Page → header mapping (historical 63-page snapshot, `src/pages`)

Each section lists how the page reaches the header: **[direct]** = `<SiteHeader>`,
**[PublicRoutePage]**, **[CheckoutShell]**.

### `full` (30 pages)

Direct `<SiteHeader />` (16):
| Page | File | | Page | File |
| --- | --- | --- | --- | --- |
| Home | `index.astro` | | Niches index | `niches/index.astro` |
| About | `about.astro` | | Niche detail † | `niches/[slug].astro` |
| Services | `services.astro` | | Integrated factoring | `projects/integrated-factoring.astro` |
| Products | `products.astro` | | Site map | `site-map.astro` |
| Pricing | `pricing.astro` | | Privacy | `privacy.astro` |
| Tools | `tools.astro` | | Terms | `terms.astro` |
| Case studies | `case-studies.astro` | | Cookies | `cookies.astro` |
| Contact | `contact.astro` | | 404 | `404.astro` |

Via `PublicRoutePage` (default `headerVariant="full"`, 14):
`api.astro` · `careers.astro` · `changelog.astro` · `community.astro` ·
`help.astro` · `docs.astro` · `features.astro` · `press.astro` ·
`integrations-marketplace.astro` · `security.astro` · `status.astro` ·
`checkout/success.astro` · `templates/[slug].astro` † · `site-preview/[shareToken].astro` †

### `focused` (22 pages)

Direct, **no `cta`** (9):
`booking.astro` · `vsl.astro` · `webinar.astro` · `estimate/cost-per-lead.astro` ·
`estimate/quote.astro` · `estimate/roi.astro` · `quiz/niche-fit.astro` ·
`quiz/package-fit.astro` · `quiz/readiness.astro`

Direct, **with `cta`** (8):
| Page | File | cta |
| --- | --- | --- |
| Checkout | `checkout.astro` | `/checkout` · "Make a payment" |
| Checkout (test) | `checkout_test.astro` | `/checkout` · "Make a payment" |
| Launch kit | `launch-kit.astro` | `/launch-kit` · "Launch Kit" |
| Launch kit access | `launch-kit/access.astro` | `/launch-kit` · "Launch Kit" |
| Booking confirmed | `booking/confirmed.astro` | `/booking` · "Book a call" |
| VSL thank-you | `vsl/thank-you.astro` | `/vsl` · "Watch" |
| Webinar confirmed | `webinar/confirmed.astro` | `/webinar` · "Training" |
| Webinar watch | `webinar/watch.astro` | `/webinar` · "Training" |

Via `CheckoutShell` (always `focused`; cta + `secondary` props-driven, 4):
| Page | File | Notes |
| --- | --- | --- |
| Checkout — deposit | `checkout-deposit.astro` | shell defaults: cta `/checkout`·"Make a payment", secondary "Login" |
| Checkout — packages | `checkout-packages.astro` | shell defaults |
| Checkout — custom | `checkout-custom.astro` | shell defaults |
| Checkout — launch kit | `checkout-launch-kit.astro` | overrides: cta "Back to Launch Kit", secondary "Need help?" |

Via `PublicRoutePage` (`headerVariant="focused"`, 1):
`shopify/editions/winter2026.astro`

### `minimal` (11 pages)

Direct `variant="minimal"` (4):
`login.astro` · `create-account.astro` · `forgot-password.astro` · `onboarding.astro`

Via `PublicRoutePage` (`headerVariant="minimal"`, 7):
`cart.astro` · `confirm-email.astro` · `custom-hostname.astro` ·
`reset-password.astro` · `verify-email.astro` · `sign-in.astro` · `auth/callback.astro`

† Dynamic route — renders one header per generated page (one variant for all).

---

## 3. Wrapper components that render the header

| Component | File | Header config |
| --- | --- | --- |
| Public route page | `src/components/PublicRoutePage.astro` | `variant={headerVariant}` (default `full`) + `cta={headerCta}`; used by 22 pages |
| Checkout shell | `src/components/CheckoutShell.astro` | always `focused` + cta + `secondary` (defaults: cta `/checkout`·"Make a payment", secondary `/login…`·"Login"); used by 4 pages |
| Chat widget | `src/components/ChatWidget.astro` | Own inline `<header>` — widget chrome, **not** a site header |

---

## 4. Template / niche-starter headers (not the live site)

The niche starter sites under `sites/leadcarvan/templates/<Template>/src/app/components`
are standalone React/shadcn projects with their own headers — separate from the
Astro site above. Cataloged here for completeness.

Dedicated header components:
| Template | Header file |
| --- | --- |
| Solar | `Header.tsx` |
| Plumbing | `Header.tsx` |
| Real Estate | `Navbar.tsx` |
| M&A | `Navbar.tsx` |
| Electrician | `Navbar.tsx` |
| Landscaping | `Navbar.tsx` |

Templates **without** a dedicated `Header`/`Navbar` (header is inline in their
page/layout): Cabinet Maker · Digital Product · HVAC · Roofing · Supplement.
Project – Integrated Factoring is a multi-step funnel app (booking/quiz flow)
with **no header** at all. Every template also ships the shadcn
`ui/navigation-menu.tsx` primitive.

---

## Maintenance

The page mapping must be traced **through the wrappers** — a plain
`grep "<SiteHeader"` misses the 26 wrapper-mediated pages. Regenerate with:

```bash
cd sites/leadcarvan
# Direct users + their variant/cta:
grep -rn "<SiteHeader" src/pages
# Wrapper-mediated pages (header comes via the wrapper):
grep -rln "PublicRoutePage" src/pages   # default full; check each for headerVariant=
grep -rln "CheckoutShell"   src/pages   # always focused
# Overrides among PublicRoutePage pages:
grep -rn "headerVariant\|headerCta" src/pages
# Coverage check — should print nothing (every page must have a header):
for f in $(find src/pages -name '*.astro'); do \
  grep -q "SiteHeader\|PublicRoutePage\|CheckoutShell" "$f" || echo "NO HEADER: $f"; done
```

Update the current source contract whenever a page's variant/cta changes, a
page adopts/drops a wrapper, or `NAV_LINKS` changes. Keep this historical
inventory explicit unless a full source-backed regeneration replaces it.
